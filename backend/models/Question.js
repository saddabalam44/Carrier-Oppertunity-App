const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  field: { type: String, required: true },
  difficulty: { type: String, enum: ['Beginner', 'Moderate', 'Intermediate', 'Advanced'], required: true },
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Question', QuestionSchema);
