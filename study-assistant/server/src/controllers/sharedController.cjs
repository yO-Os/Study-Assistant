const SharedTopic = require("../models/shreTopic.cjs");
const Topic = require("../models/topic.cjs");
const FlashCard = require("../models/FlashCard.cjs");
const MCQ = require("../models/MCQ.cjs");

exports.shareTopic = async (req, res) => {
    const { topicId, senderName, recipientName } = req.body;

    try {
        // 1. Find the original topic
        const originalTopic = await Topic.findById(topicId);
        if (!originalTopic) return res.status(404).json({ error: "Topic not found" });

        // 2. Create a DUPLICATE topic for the recipient
        const newTopic = new Topic({
            title: originalTopic.title,
            description: originalTopic.description,
            userName: recipientName, // Assign it to the friend
            isDuplicate: true,       // Optional: flag to know it was a gift
            sharedBy: senderName     // Optional: track who sent it
        });

        const savedTopic = await newTopic.save();

        // 3. Duplicate Flashcards
        const originalCards = await FlashCard.find({ topicId: topicId });
        if (originalCards.length > 0) {
            const newCards = originalCards.map(card => ({
                question: card.question,
                answer: card.answer,
                topicId: savedTopic._id // Link to the NEW topic ID
            }));
            await FlashCard.insertMany(newCards);
        }

        // 4. Duplicate MCQs
        const originalMCQs = await MCQ.find({ topicId: topicId });
        if (originalMCQs.length > 0) {
            const newMCQs = originalMCQs.map(mcq => ({
                question: mcq.question,
                options: mcq.options,
                answer: mcq.answer,
                topicId: savedTopic._id // Link to the NEW topic ID
            }));
            await MCQ.insertMany(newMCQs);
        }

        res.status(200).json({ message: `Topic duplicated and sent to ${recipientName}!` });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to duplicate topic: " + err.message });
    }
};
exports.getSharedWithMe = async (req, res) => {
    const { userName } = req.params;

    try {
        // Find all shared records for this user and "populate" the actual topic data
        const sharedRecords = await SharedTopic.find({ recipientName: userName })
            .populate("topicId");

        // Format the response to return the topic objects directly
        const topics = sharedRecords.map(record => ({
            ...record.topicId._doc,
            sharedBy: record.senderName,
            sharedDate: record.sharedAt
        }));

        res.status(200).json(topics);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};