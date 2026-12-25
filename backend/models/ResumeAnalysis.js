const mongoose = require('mongoose');

const ResumeAnalysisSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fileName: { type: String, required: true },
  extractedText: { type: String },
  analysis: {
    atsScore: Number,
    missingSkills: [String],
    strengths: [String],
    weaknesses: [String],
    improvements: [String],
    suitability: String
  }
}, { timestamps: true });

module.exports = mongoose.model('ResumeAnalysis', ResumeAnalysisSchema);
