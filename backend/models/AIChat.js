const mongoose = require('mongoose');

const AIChatSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  message: { type: String, required: true },
  response: { type: String, required: true },
  context: { type: String } // Optional: e.g., "Career Switch", "Resume Feedback"
}, { timestamps: true });

module.exports = mongoose.model('AIChat', AIChatSchema);
