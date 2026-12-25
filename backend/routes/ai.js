const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const geminiService = require('../services/geminiService');
const TransitionRoadmap = require('../models/TransitionRoadmap');
const AIChat = require('../models/AIChat');
const ResumeAnalysis = require('../models/ResumeAnalysis');
const multer = require('multer');
const { PDFParse } = require('pdf-parse');

// Multer setup for memory storage
const upload = multer({ storage: multer.memoryStorage() });

// @route   POST api/ai/career-guidance
// @desc    Generate personalized roadmap for career switch
router.post('/career-guidance', auth, async (req, res) => {
  try {
    const { currentField, targetCareer, skills, experience } = req.body;
    const roadmapData = await geminiService.generateRoadmap(currentField, targetCareer, skills, experience);
    
    try {
      const newRoadmap = new TransitionRoadmap({
        userId: req.user.id,
        currentProfession: currentField,
        targetCareer,
        skills: roadmapData.requiredSkills,
        experienceLevel: experience,
        duration: roadmapData.learningTimeline,
        roadmapData: roadmapData
      });
      await newRoadmap.save();
    } catch (dbErr) { console.error('DB Save Error:', dbErr.message); }

    res.json(roadmapData);
  } catch (err) {
    console.error('AI Guidance Error:', err.message);
    res.status(500).json({ msg: 'AI service error', error: err.message });
  }
});

// @route   POST api/ai/chat
router.post('/chat', auth, async (req, res) => {
  try {
    const { message, history } = req.body;
    const aiResponse = await geminiService.getChatResponse(message, history);
    try {
      const newChat = new AIChat({ userId: req.user.id, message, response: aiResponse });
      await newChat.save();
    } catch (dbErr) { console.error('DB Save Error:', dbErr.message); }
    res.json({ response: aiResponse });
  } catch (err) {
    res.status(500).json({ msg: 'AI service error', error: err.message });
  }
});

// @route   POST api/ai/resume-analysis
// @desc    Analyze resume (Text or File)
router.post('/resume-analysis', [auth, upload.single('resume')], async (req, res) => {
  try {
    let resumeText = req.body.resumeText;
    let fileName = 'Manual Entry';

    if (req.file) {
      fileName = req.file.originalname;
      if (req.file.mimetype === 'application/pdf' || req.file.originalname.toLowerCase().endsWith('.pdf')) {
        try {
          const parser = new PDFParse({ data: req.file.buffer });
          const parsed = await parser.getText();
          await parser.destroy();
          resumeText = parsed.text;
        } catch (pdfErr) {
          console.error('PDF parse error:', pdfErr.message);
          return res.status(400).json({ msg: 'Could not read PDF. Try pasting text instead.' });
        }
      } else if (req.file.originalname.toLowerCase().endsWith('.docx') || req.file.originalname.toLowerCase().endsWith('.doc')) {
        try {
          const mammoth = require('mammoth');
          const result = await mammoth.extractRawText({ buffer: req.file.buffer });
          resumeText = result.value;
        } catch (docxErr) {
          console.error('Docx parsing error:', docxErr);
          resumeText = req.file.buffer.toString('utf-8');
        }
      } else {
        resumeText = req.file.buffer.toString('utf-8');
      }
    }

    if (!resumeText) {
      return res.status(400).json({ msg: 'No resume content found.' });
    }

    const analysis = await geminiService.analyzeResume(resumeText);
    
    try {
      const newAnalysis = new ResumeAnalysis({
        userId: req.user.id,
        fileName,
        extractedText: resumeText.substring(0, 5000), // Cap size for DB
        analysis
      });
      await newAnalysis.save();
    } catch (dbErr) { console.error('DB Save Error:', dbErr.message); }

    res.json(analysis);
  } catch (err) {
    console.error('AI Resume Error:', err.message);
    res.status(500).json({ msg: 'AI service error', error: err.message });
  }
});

module.exports = router;
