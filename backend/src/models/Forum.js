const mongoose = require('mongoose');

const ReplySchema = new mongoose.Schema({
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'StudentModel', required: true },
    authorName: { type: String, required: true },
    content: { type: String, required: true },
    upvotes: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

const ThreadSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'StudentModel', required: true },
    authorName: { type: String, required: true },
    tags: [String],
    upvotes: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
    replies: [ReplySchema]
}, { timestamps: true });

module.exports = {
    Thread: mongoose.model('Thread', ThreadSchema)
};
