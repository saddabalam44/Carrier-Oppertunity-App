const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const geminiService = require('../services/geminiService');
const Assessment = require('../models/Assessment');

// @route   POST api/assessment/generate
// @desc    Generate dynamic quiz questions using AI
router.post('/generate', auth, async (req, res) => {
  try {
    const { field, difficulty } = req.body;
    const questions = await geminiService.generateQuizQuestions(field, difficulty || 'Beginner');
    res.json(questions);
  } catch (err) {
    console.error('Quiz Generation Error:', err.message);
    res.status(500).json({ msg: 'AI service error', error: err.message });
  }
});

// @route   POST api/assessment/submit
// @desc    Submit assessment and get AI skill gap analysis
router.post('/submit', auth, async (req, res) => {
  try {
    const { targetField, score, weakAreas } = req.body;
    
    const skillGap = await geminiService.analyzeSkillGap(targetField, score, weakAreas);
    
    let level = 'Beginner';
    if (score > 85) level = 'Advanced';
    else if (score > 60) level = 'Intermediate';
    else if (score > 30) level = 'Moderate';

    const assessmentData = {
      userId: req.user.id,
      targetField,
      score,
      level,
      recommendations: skillGap.learningOrder,
      weakAreas
    };

    try {
      const newAssessment = new Assessment(assessmentData);
      await newAssessment.save();
    } catch (dbErr) {
      console.error('DB Save Error (Assessment):', dbErr.message);
    }

    res.json({ assessment: assessmentData, skillGap });
  } catch (err) {
    console.error('Assessment Submit Error:', err.message);
    res.status(500).json({ msg: 'AI service error', error: err.message });
  }
});

// @route   GET api/assessment/history
// @desc    Get user's assessment history
router.get('/history', auth, async (req, res) => {
  try {
    const assessments = await Assessment.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(assessments);
  } catch (err) {
    // If DB is down, return empty history instead of 500
    res.json([]);
  }
});

module.exports = router;
