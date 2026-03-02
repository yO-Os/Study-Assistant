const Topic=require("../models/topic.cjs");
const FlashCard=require("../models/FlashCard.cjs")
const MCQ=require("../models/MCQ.cjs")
const generateContent=require("./generate.cjs")
const progress=require("../models/progress.cjs")
exports.addTopic=async (req,res)=>{
    
    try{
        const topic=await Topic.create(req.body)
        res.status(201).json();
    }catch(err){
        res.status(400).json({error:err.message})
    }
    
}
exports.getAllTopics=async (req,res)=>{
    try{
        const topics=await Topic.find({userName:req.params.userName})
        res.status(200).json(topics);
    }catch(err){
        res.status(500).json(err);
    }
}
exports.deleteTopic=async(req,res)=>{
    try{
        await Topic.findByIdAndDelete(req.params.id)
        await FlashCard.deleteMany({topicId:req.params.id})
        await progress.deleteOne({topicId:req.params.id})
        res.status(200).json("deleted successfuly");
    }catch(err){
        res.status(500).json(err);
    }
}
exports.editTopic=async(req,res)=>{
    try{
        const {topicId,titleEdit,descriptionEdit}=req.body;
         const updated=await Topic.findByIdAndUpdate(topicId,{title:titleEdit,description:descriptionEdit},{new:true,runValidators:true})
        if(!updated){
            res.status(404).json("Topic Not Found")
        }
        res.status(200).json("Updated successfuly")
    }catch(err){
        res.status(500).json(err)
    }
}
exports.openTopic=async(req,res)=>{
    try{
        if(req.params.open){
            await Topic.findByIdAndUpdate(req.params.id,{$inc:{attempts:1}},{new:true,runValidators:true})
        }
        const flashCard=await FlashCard.aggregate([{$match:{topicId:req.params.id}},
            {
                $lookup:{
                    from:"progresses",
                    localField:"_id",
                    foreignField:"contentId",
                    as:"contentProgress"
                }
            }
        ])
        const mcq=await MCQ.aggregate([{$match:{topicId:req.params.id}},
            {
                $lookup:{
                    from:"progresses",
                    localField:"_id",
                    foreignField:"contentId",
                    as:"contentProgress"
                }
            }
        ])
        res.status(200).json({flashCard:flashCard,mcq:mcq})
        
    }catch(err){
        res.status(500).json(err)
    }
}
exports.addCards=async(req,res)=>{
    try{
        const {topicId,question,answer}=req.body
        const flashCard=await FlashCard.create({topicId,question,answer});
        await progress.create({
            topicId:topicId,
            contentId:flashCard.id
        }
            
        )
        await Topic.findByIdAndUpdate(topicId,
            { $inc: { numberOfCards: 1 } }, 
            { new: true, runValidators: true })
        res.status(200).json();

    }catch(err){
        res.status(400).json(err.message);
    }
}
exports.generate = async (req, res) => {
    try {
        const { topicId } = req.body;
        if (!req.file) return res.status(400).json({ error: "No file uploaded" });

        const pdfBase64 = req.file.buffer.toString('base64');
        const result = await generateContent.generateStudyMaterial(pdfBase64);

        // Ensure topicId is a string when saving to match your Progress schema
const topicIdString = topicId.toString(); 

        
        if (result.flashcards && result.flashcards.length > 0) {
            const flashcardData = result.flashcards.map(card => ({
                question: card.question,
                answer: card.answer,
                topicId: topicIdString // Link it to the topic
            }));
            await FlashCard.insertMany(flashcardData);
            await Topic.findByIdAndUpdate(topicId,
            { $inc: { numberOfCards: flashcardData.length } }, 
            { new: true, runValidators: true })
        }

        // 2. Save MCQs
        if (result.mcqs && result.mcqs.length > 0) {
            const mcqData = result.mcqs.map(q => ({
                question: q.question,
                options: q.options,
                answer: q.correctAnswer,
                topicId: topicIdString
            }));
            await MCQ.insertMany(mcqData);
        }

        // Return success so the frontend can refresh
        res.json({ 
            success: true, 
            message: `Generated ${result.flashcards.length} cards and ${result.mcqs.length} MCQs` 
        });

    } catch (err) {
        console.error("Database Save Error:", err);
        res.status(500).json({ error: err.message });
    }
};
exports.deleteCards=async(req,res)=>{
    try{
        await FlashCard.deleteOne({_id:req.params.cardId})
        await progress.deleteOne({contentId:req.params.cardId})
        await Topic.findByIdAndUpdate(req.params.topicId,{$inc:{numberOfCards:-1}},
        {new:true,runValidators:true}
        )
        res.status(200).json();

    }
    catch(err){
        res.status(500).json(err);
    }
}
exports.deleteMCQ=async(req,res)=>{
    try{
        await MCQ.deleteOne({_id:req.params.MCQId})
        await progress.deleteOne({contentId:req.params.MCQId})
        await Topic.findByIdAndUpdate(req.params.topicId,{$dec:{numberOfCards:1}},
            {new:true,runValidators:true}
        )
        res.status(200).json();

    }
    catch(err){
        res.status(500).json(err);
    }
}
exports.editCard=async(req,res)=>{
    try{
        const {cardId,answer,question}=req.body;
        await FlashCard.findByIdAndUpdate(cardId,{question:question,answer:answer},{new:true,runValidators:true})
        res.status(200).json("Updated successfuly")
    }catch(err){
        res.status(500).json(err)
    }
}
exports.handleContent=async(req,res)=>{
    try{
        const { contentId, isEasy } = req.params;
        
        const easyBool = isEasy === "true";

        const update = {
            $inc: { 
                attempts: 1,
                correct: easyBool ? 1 : 0 
            }
        };

        const result = await progress.findOneAndUpdate(
            { contentId: contentId },
            update,
            { new: true, runValidators: true }
        );
    res.status(200).json();
    }catch(err){
        res.status(500).json(err);
    }
}