import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import './CareerDetail.css';

const careerData = {
  medical: {
    title: "🧬 Medical/Biology (PCB) Stream",
    desc: "The Biology stream is ideal for students interested in life sciences, medicine, and healthcare. It opens up career paths in medical, research, pharma, biotechnology, and many more.",
    options: ["Doctor (MBBS, BDS, Ayurveda)", "Veterinarian (B.VSc)", "Pharmacist (B.Pharm)", "Microbiologist", "Forensic Scientist", "Psychologist"],
    exams: ["NEET-UG", "AIIMS & JIPMER (via NEET)", "CUET", "ICAR AIEEA"],
    colleges: {
      "Maharashtra": ["Grant Medical College, Mumbai", "B.J. Government Medical College, Pune"],
      "Delhi": ["AIIMS Delhi", "Maulana Azad Medical College"],
      "Karnataka": ["Bangalore Medical College", "St. John’s Medical College"]
    }
  },
  engineering: {
    title: "⚙️ Engineering (PCM) Stream",
    desc: "Engineering is about problem-solving and innovation. It covers diverse fields from Software to Civil engineering.",
    options: ["Software Engineer", "Civil Engineer", "Mechanical Engineer", "Data Scientist", "Aerospace Engineer"],
    exams: ["JEE Main", "JEE Advanced", "BITSAT", "VITEEE"],
    colleges: {
      "Delhi": ["IIT Delhi", "DTU"],
      "Maharashtra": ["IIT Bombay", "COEP Pune"],
      "Karnataka": ["NIT Surathkal", "RV College of Engineering"]
    }
  },
  ca: {
    title: "📊 Chartered Accountant (CA)",
    desc: "CA is one of the most prestigious professions in the commerce stream, focusing on auditing, taxation, and financial management.",
    options: ["Auditor", "Tax Consultant", "Investment Banker", "Financial Analyst"],
    exams: ["CA Foundation", "CA Intermediate", "CA Final"],
    colleges: {
      "Mumbai": ["ICAI Mumbai Chapter", "HR College"],
      "Delhi": ["SRCC", "Lady Shri Ram College"]
    }
  },
  research: {
    title: "🔬 Scientist / Researcher",
    desc: "Research careers allow you to explore the mysteries of science and innovate new technologies.",
    options: ["Physical Scientist", "Chemical Researcher", "Biological Scientist"],
    exams: ["CUET", "NEST", "IISER Aptitude Test"],
    colleges: {
      "Pune": ["IISER Pune"],
      "Bangalore": ["IISc Bangalore"]
    }
  },
  lawyer: {
    title: "⚖️ Lawyer (Arts/Humanities)",
    desc: "The legal profession is about justice, logic, and deep understanding of the law.",
    options: ["Corporate Lawyer", "Criminal Lawyer", "Legal Advisor"],
    exams: ["CLAT", "AILET", "LSAT"],
    colleges: {
      "Bangalore": ["NLSIU"],
      "Hyderabad": ["NALSAR"]
    }
  },
  "data-scientist": {
    title: "🤖 Data Scientist / AI Expert",
    desc: "Data Science is the art of extracting insights from data. It combines math, statistics, and computer science.",
    options: ["Machine Learning Engineer", "Data Analyst", "AI Researcher"],
    exams: ["GATE", "IIT-JAM", "CUET PG"],
    colleges: {
      "Mumbai": ["IIT Bombay"],
      "Hyderabad": ["IIT Hyderabad"]
    }
  },
  "investment-banker": {
    title: "💰 Investment Banker",
    desc: "Investment bankers are financial advisors to corporations and governments. They help in raising capital and mergers.",
    options: ["Portfolio Manager", "Risk Analyst", "Equity Researcher"],
    exams: ["CFA", "MBA Entrance (CAT)", "CA"],
    colleges: {
      "Ahmedabad": ["IIM Ahmedabad"],
      "Mumbai": ["JBIMS"]
    }
  },
  "digital-marketer": {
    title: "📱 Digital Marketer",
    desc: "Digital marketing involves promoting products or brands via electronic media, mainly the internet.",
    options: ["SEO Specialist", "Content Strategist", "Social Media Manager"],
    exams: ["Google Ads Certification", "HubSpot Certification"],
    colleges: {
      "Online": ["Simplilearn", "UpGrad"],
      "Mumbai": ["IIDE"]
    }
  }
  // More can be added here
};

const CareerDetail = () => {
  const { id } = useParams();
  const career = careerData[id] || careerData.medical;
  const [selectedState, setSelectedState] = useState("");

  return (
    <div className="career-detail-page">
      <div className="career-detail-container glass">
        <h1>{career.title}</h1>
        <p className="career-desc">{career.desc}</p>

        <div className="detail-section">
          <h2>🎯 Top Career Options</h2>
          <ul>
            {career.options.map((opt, i) => <li key={i}>{opt}</li>)}
          </ul>
        </div>

        <div className="detail-section">
          <h2>📝 Major Entrance Exams</h2>
          <ul>
            {career.exams.map((exam, i) => <li key={i}><strong>{exam}</strong></li>)}
          </ul>
        </div>

        <div className="detail-section">
          <h2>🏫 Find Top Colleges</h2>
          <select 
            className="dropdown" 
            value={selectedState} 
            onChange={(e) => setSelectedState(e.target.value)}
          >
            <option value="">Select a Location</option>
            {Object.keys(career.colleges).map(state => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
          
          {selectedState && (
            <div className="college-list">
              <ul>
                {career.colleges[selectedState].map((college, i) => <li key={i}>{college}</li>)}
              </ul>
            </div>
          )}
        </div>

        <div className="career-actions">
          <Link to="/dashboard" className="detail-btn">Back to Dashboard</Link>
          <Link to={`/quiz/${id === 'ca' ? 'commerce' : 'science'}`} className="detail-btn secondary">Take Stream Quiz</Link>
        </div>
      </div>
    </div>
  );
};

export default CareerDetail;
