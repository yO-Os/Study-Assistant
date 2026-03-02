const mongoose = require("mongoose");

const SharedTopicSchema = new mongoose.Schema({
    topicId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Topic', 
        required: true 
    },
    senderName: { 
        type: String, // The person sharing (userName)
        required: true 
    },
    recipientName: { 
        type: String, // The person receiving (userName)
        required: true 
    },
    sharedAt: { 
        type: Date, 
        default: Date.now 
    }
});

// Prevent sharing the same topic to the same person twice
SharedTopicSchema.index({ topicId: 1, recipientName: 1 }, { unique: true });

module.exports = mongoose.model("SharedTopic", SharedTopicSchema);