require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); 

const parseGeminiJSON = (text) => {
  try {
    const cleanText = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanText);
  } catch (err) {
    console.error("Failed to parse Gemini JSON. Raw text was:", text);
    throw new Error("Invalid response format from AI. Please try again.");
  }
};

async function test() {
  const dummyResume = `
  John Doe
  Software Engineer
  Experience:
  - 5 years at Google working on search algorithms.
  - Built a large scale distributed system using Node.js and MongoDB.
  - Managed a team of 10 engineers.
  Skills: JavaScript, Node.js, React, MongoDB, Python, C++, AWS, Docker, Kubernetes.
  Education:
  - BS in Computer Science from MIT.
  ` + " ".repeat(1000) + "Some more random text to simulate a longer resume. " + " ".repeat(1000);
  
  const prompt = `
    Analyze the following resume text for ATS compatibility and career suitability.
    Resume Text: ${dummyResume}
    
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
  try {
    const result = await model.generateContent(prompt);
    console.log("Raw Response:", result.response.text());
    const json = parseGeminiJSON(result.response.text());
    console.log("Parsed JSON:", json);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

test();
