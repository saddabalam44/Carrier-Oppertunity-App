const { GoogleGenerativeAI } = require("@google/generative-ai");

// Using the latest available model for your specific API key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); 
const jsonModel = genAI.getGenerativeModel({ 
  model: "gemini-2.5-flash",
  generationConfig: { responseMimeType: "application/json" }
});

// Helper to clean and parse JSON from Gemini
const parseGeminiJSON = (text) => {
  try {
    const cleanText = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanText);
  } catch (err) {
    console.error("Failed to parse Gemini JSON. Raw text was:", text);
    throw new Error("Invalid response format from AI. Please try again.");
  }
};

const geminiService = {
  generateRoadmap: async (currentField, targetCareer, skills, experience) => {
    try {
      const prompt = `
        As an expert career counselor, generate a detailed career transition roadmap from ${currentField} to ${targetCareer}.
        User Current Skills: ${skills}
        Experience Level: ${experience}
        
        Return ONLY a clean JSON object with this structure:
        {
          "roadmap": [
            {"step": 1, "title": "...", "description": "...", "duration": "..."},
            {"step": 2, "title": "...", "description": "...", "duration": "..."}
          ],
          "requiredSkills": ["..."],
          "recommendedCertifications": ["..."],
          "learningTimeline": "...",
          "beginnerProjects": ["..."],
          "salaryExpectations": "...",
          "interviewTips": ["..."],
          "technologies": ["..."],
          "difficultyLevel": "Beginner/Moderate/Intermediate/Advanced"
        }
      `;
      const result = await jsonModel.generateContent(prompt);
      return parseGeminiJSON(result.response.text());
    } catch (err) {
      console.error("Gemini API Error (Roadmap):", err.message);
      throw err;
    }
  },

  getChatResponse: async (message, history) => {
    try {
      const chat = model.startChat({ history: history || [] });
      const result = await chat.sendMessage(message);
      return result.response.text();
    } catch (err) {
      console.error("Gemini API Error (Chat):", err.message);
      throw err;
    }
  },

  analyzeSkillGap: async (targetField, quizScore, weakAreas) => {
    try {
      const prompt = `
        Analyze the skill gap for a user wanting to enter ${targetField}.
        Quiz Score: ${quizScore}/100
        Weak Areas identified: ${weakAreas.join(", ")}
        
        Return ONLY JSON:
        {
          "gapPercentage": number,
          "missingSkills": ["..."],
          "learningOrder": ["..."],
          "estimatedDuration": "...",
          "prioritySequence": ["..."]
        }
      `;
      const result = await jsonModel.generateContent(prompt);
      return parseGeminiJSON(result.response.text());
    } catch (err) {
      console.error("Gemini API Error (Gap):", err.message);
      throw err;
    }
  },

  analyzeResume: async (resumeText) => {
    try {
      const prompt = `
        Analyze the following resume text for ATS compatibility and career suitability.
        Resume Text: ${resumeText}
        
        Return ONLY JSON:
        {
          "atsScore": number,
          "isAtsFriendly": boolean,
          "atsFeedback": "short summary why it is or isn't friendly",
          "missingSkills": ["..."],
          "strengths": ["..."],
          "weaknesses": ["..."],
          "improvements": ["..."],
          "suitability": "..."
        }
      `;
      const result = await jsonModel.generateContent(prompt);
      return parseGeminiJSON(result.response.text());
    } catch (err) {
      console.error("Gemini API Error (Resume):", err.message);
      throw err;
    }
  },

  generateQuizQuestions: async (field, difficulty) => {
    try {
      const prompt = `
        Generate 5 multiple-choice questions for the field: ${field} at ${difficulty} level.
        Return ONLY JSON array:
        [
          {"question": "...", "options": ["...", "...", "...", "..."], "correctAnswer": "..."}
        ]
      `;
      const result = await jsonModel.generateContent(prompt);
      return parseGeminiJSON(result.response.text());
    } catch (err) {
      console.error("Gemini API Error (Quiz):", err.message);
      throw err;
    }
  }
};

module.exports = geminiService;
