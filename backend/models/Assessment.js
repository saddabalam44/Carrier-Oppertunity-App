const mongoose = require('mongoose');

const assessmentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    targetField: {
        type: String,
        required: true
    },
    score: {
        type: Number,
        required: true
    },
    level: {
        type: String,
        enum: ['Beginner', 'Moderate', 'Intermediate', 'Advanced'],
        default: 'Beginner'
    },
    recommendations: [String],
    weakAreas: [String],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Assessment', assessmentSchema);
