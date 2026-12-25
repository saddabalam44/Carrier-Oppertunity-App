// Combined Aptitude Quiz — 27 questions across Science, Commerce, Arts
// Each question is tagged with a 'stream' so we can compare scores at the end.

export const aptitudeQuiz = {
  title: "🎯 Career Aptitude Quiz",
  subtitle: "Answer all questions honestly. We'll find your best-fit stream!",
  questions: [
    // ── SCIENCE ──────────────────────────────────────────────────────────
    { id: 1,  stream: "Science",  text: "Do you enjoy solving mathematical or logical problems?" },
    { id: 2,  stream: "Science",  text: "Are you curious about how nature, physics, or the universe works?" },
    { id: 3,  stream: "Science",  text: "Do you enjoy conducting experiments or lab-based activities?" },
    { id: 4,  stream: "Science",  text: "Are you interested in medicine, engineering, or technology?" },
    { id: 5,  stream: "Science",  text: "Do you like learning about chemistry, biology, or physics concepts?" },
    { id: 6,  stream: "Science",  text: "Would you enjoy working as a doctor, engineer, or scientist?" },
    { id: 7,  stream: "Science",  text: "Do you find coding or building software interesting?" },
    { id: 8,  stream: "Science",  text: "Do you enjoy analyzing data, graphs, or research papers?" },
    { id: 9,  stream: "Science",  text: "Are you naturally good at understanding technical concepts?" },

    // ── COMMERCE ─────────────────────────────────────────────────────────
    { id: 10, stream: "Commerce", text: "Do you enjoy working with numbers, spreadsheets, or financial data?" },
    { id: 11, stream: "Commerce", text: "Are you interested in how businesses operate or generate profit?" },
    { id: 12, stream: "Commerce", text: "Do you enjoy planning budgets, investments, or managing money?" },
    { id: 13, stream: "Commerce", text: "Would you like to work in banking, finance, or accounting?" },
    { id: 14, stream: "Commerce", text: "Are you interested in starting your own business or startup?" },
    { id: 15, stream: "Commerce", text: "Do you enjoy understanding market trends, stocks, or economics?" },
    { id: 16, stream: "Commerce", text: "Do you find sales, marketing, or trade interesting?" },
    { id: 17, stream: "Commerce", text: "Are you good at negotiating, planning, or managing resources?" },
    { id: 18, stream: "Commerce", text: "Do you enjoy reading about business news or company strategies?" },

    // ── ARTS ─────────────────────────────────────────────────────────────
    { id: 19, stream: "Arts",     text: "Do you enjoy reading books, literature, history, or philosophy?" },
    { id: 20, stream: "Arts",     text: "Are you interested in expressing yourself through writing or speaking?" },
    { id: 21, stream: "Arts",     text: "Do you enjoy analyzing social, cultural, or political issues?" },
    { id: 22, stream: "Arts",     text: "Do you find creativity more appealing than logic-based problem solving?" },
    { id: 23, stream: "Arts",     text: "Are you interested in law, journalism, psychology, or sociology?" },
    { id: 24, stream: "Arts",     text: "Do you enjoy painting, music, design, or performing arts?" },
    { id: 25, stream: "Arts",     text: "Would you like a career in teaching, counseling, or social work?" },
    { id: 26, stream: "Arts",     text: "Are you drawn to debates, public speaking, or activism?" },
    { id: 27, stream: "Arts",     text: "Do you enjoy storytelling, filmmaking, or content creation?" },
  ],

  // Per-stream recommendation texts
  streamResults: {
    Science: {
      emoji: "🔬",
      color: "#5f63f2",
      bg: "rgba(95,99,242,0.08)",
      border: "#5f63f2",
      title: "Science Stream",
      desc: "You have a strong analytical and technical mindset. Consider careers in Engineering, Medicine, Data Science, or Research.",
      path: "/science",
    },
    Commerce: {
      emoji: "💼",
      color: "#00b4d8",
      bg: "rgba(0,180,216,0.08)",
      border: "#00b4d8",
      title: "Commerce Stream",
      desc: "You excel at numbers, strategy, and business thinking. Consider careers in Finance, Banking, CA, MBA, or Entrepreneurship.",
      path: "/commerce",
    },
    Arts: {
      emoji: "🎨",
      color: "#ff758f",
      bg: "rgba(255,117,143,0.08)",
      border: "#ff758f",
      title: "Arts & Humanities Stream",
      desc: "You have a creative and empathetic mindset. Consider careers in Law, Journalism, Psychology, Design, or Teaching.",
      path: "/arts",
    },
  },
};

// Keep legacy quizData for backward compat if needed
export const quizData = {
  science:  { title: "🧪 Science Stream Quiz",  questions: [], results: { excellent: "", moderate: "", low: "" } },
  commerce: { title: "💼 Commerce Stream Quiz", questions: [], results: { excellent: "", moderate: "", low: "" } },
  arts:     { title: "🎨 Arts Stream Quiz",      questions: [], results: { excellent: "", moderate: "", low: "" } },
};
