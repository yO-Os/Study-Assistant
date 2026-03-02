const Topics= require("../models/topic.cjs")
const Progress=require("../models/progress.cjs")
const StudySession=require("../models/studySession.cjs") 

exports.getTable=async(req,res)=>{
    try{
        const table=await Topics.aggregate([{
            $match:{userName:req.params.userName}
        },
        {
            $lookup:{
                from:"progresses",
                let: { topic_id: "$_id" },
                pipeline: [
                { $match: { $expr: { $eq: ["$topicId",{$toString: "$$topic_id" }] } } }
    ],
                as:"contentProgress"
            }
        },{
            $project:{
                _id:0,
                title:1,
                numberOfCards:1,
                stats:{
                    $reduce:{
                        input:"$contentProgress",
                        initialValue:{mastered:0,needsPractice:0},
                        in:{
                            $let:{
                                vars:{
                                    rate:{
                                        $cond:[
                                            {$gt:["$$this.attempts",0]},
                                            {$multiply:[{$divide:["$$this.correct","$$this.attempts"]},100]},
                                            0
                                        ]
                                    }
                                },
                                in:{
                                    mastered:{
                                        $add:[
                                            "$$value.mastered",
                                            {$cond:[{$gt:["$$rate",60]},1,0]}
                                        ]
                                    },
                                    needsPractice:{
                                        $add:[
                                            "$$value.needsPractice",
                                            {$cond:[{$lt:["$$rate",60]},1,0]}
                                        ]
                                    }
                                }
                            }
                        }
                    }
                }
            }
        },{
            $project:{
                title:1,
                numberOfCards:1,
                mastered:"$stats.mastered",
                needsPractice:"$stats.needsPractice"
            }
        }])
       
        res.status(200).json(table)
    }catch(err){
        res.status(404).json(err);
    }
    
}
exports.getAnalystics=async(req,res)=>{
    try{
        const analystics1=await Topics.aggregate([
            {$match:{userName:req.params.userName}},

            {

                $lookup: {
    from: "progresses",
    let: { topicIdValue: "$_id" }, 
    pipeline: [
        {
            $match: {
                $expr: {
                    $or: [
                        // Try matching as ObjectId
                        { $eq: ["$topicId", "$$topicIdValue"] },
                        // Try matching as String
                        { $eq: ["$topicId", { $toString: "$$topicIdValue" }] }
                    ]
                }
            }
        }
    ],
    as: "contentProgress"
}
            },{

                $project:{

                    _id:0,

                    title:1,
                    attempts:1,

                    numberOfCards:1,

                    totalMastered: {
                        $reduce: {
                          input: "$contentProgress",
                          initialValue: 0,
                          in: {
                            $add: ["$$value", {
                              $cond: [
                                { $gt: [{ $multiply: [{ $divide: ["$$this.correct", { $cond: [{ $gt: ["$$this.attempts", 0] }, "$$this.attempts", 1] }] }, 100] }, 60] },1,0
                            ]
                            }]
                            }
                        }
                    },
                    totalNeedsPractice: {
                        $reduce: {
                          input: "$contentProgress",
                          initialValue: 0,
                          in: {
                            $add: ["$$value", {
                              $cond: [
                                { $lt: [{ $multiply: [{ $divide: ["$$this.correct", { $cond: [{ $gt: ["$$this.attempts", 0] }, "$$this.attempts", 1] }] }, 100] }, 61] },1,0
                            ]
                            }]
                            }
                        }
                    }

                }

            },{

            $sort:{

                attempts:1

            }

        }
])
console.log("DEBUG:", JSON.stringify(analystics1[0]?.contentProgress, null, 2));
    const analystics2= await Topics.aggregate([
        {$match:{userName:req.params.userName}},
            {
                $lookup:{
                    from:"progresses",
                    let: { topicId: { $toString: "$_id" } }, 
                    pipeline: [
                        { $match: { $expr: { $eq: ["$topicId", "$$topicId"] } } }
                    ],
                    as:"contentProgress"
                }
            },{
                $project:{
                    _id:0,
                    title:1,
                    numberOfCards:1,
                    mastered: {
                        $reduce: {
                          input: "$contentProgress",
                          initialValue: 0,
                          in: {
                            $add: ["$$value", {
                              $cond: [
                                { $gt: [{ $multiply: [{ $divide: ["$$this.correct", { $cond: [{ $gt: ["$$this.attempts", 0] }, "$$this.attempts", 1] }] }, 100] }, 60] },1,0
                            ]
                            }]
                            }
                        }
                    }
                }
            },{
            $addFields:{
                masteredToAttemptsRatio:{$multiply:[{$divide:["$mastered",{
                    $cond:[
                        {
                            $gt:["$numberOfCards",0]
                        },"$numberOfCards",1
                    ]
                }
                ]},100]
                }
            }
        }
        ,{
            $sort:{
                masteredToAttemptsRatio:1
            }
        },{
            $project:{
                title:1
            }
        }
    ])
    const mastered=analystics1.reduce((sum,item)=>sum+item.totalMastered,0)||0
    const needsPractice=analystics1.reduce((sum,item)=>sum+item.totalNeedsPractice,0)||0
    const result=[analystics1[0],analystics1[analystics1.length - 1],analystics2[0],analystics2[analystics2.length - 1],mastered,needsPractice]
    res.status(200).json(result);
    }catch(err){
        res.status(500).json(err);
    }
 }