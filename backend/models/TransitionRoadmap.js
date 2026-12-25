const mongoose = require('mongoose');

const transitionRoadmapSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    currentProfession: String,
    targetCareer: String,
    skills: [String],
    experienceLevel: String,
    duration: String,
    roadmapData: {
        type: Object, // Stores the AI generated roadmap JSON
        required: true
    },
    progress: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('TransitionRoadmap', transitionRoadmapSchema);
