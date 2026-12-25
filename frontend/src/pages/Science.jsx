import React from 'react';
import StreamDetail from './StreamDetail';
import scienceBg from '../assets/sciencebg.jpeg';

const Science = () => {
  const careers = [
    {
      name: "Medical/Biology",
      desc: "Become a medical professional and save lives through clinical practice.",
      tags: "🧬 Biology | 🔬 NEET",
      link: "/career/medical"
    },
    {
      name: "Engineer (B.Tech)",
      desc: "Design, build, and innovate in fields like software, civil, mechanical, and more.",
      tags: "📐 PCM | ⚙️ JEE",
      link: "/career/engineering"
    },
    {
      name: "Scientist / Researcher",
      desc: "Pursue research in Physics, Chemistry, Biology, and contribute to scientific discovery.",
      tags: "🔬 Lab Work | 📊 Research",
      link: "/career/research"
    },
    {
      name: "Pharmacist",
      desc: "Work in hospitals, labs, or pharma companies helping with medication and safety.",
      tags: "💊 Chemistry | 🏥 Healthcare",
      link: "/career/pharma"
    },
    {
      name: "Data Scientist / AI Expert",
      desc: "Use mathematical models and AI to solve complex data problems for big companies.",
      tags: "🤖 Tech | 🐍 Python",
      link: "/career/data-scientist"
    },
    {
      name: "Astrophysicist",
      desc: "Explore the mysteries of space, stars, and galaxies using advanced physics.",
      tags: "🌌 Space | 🔭 Physics",
      link: "/career/astrophysicist"
    }
  ];

  return (
    <StreamDetail 
      title="Science Stream Careers" 
      subtitle="Explore top career options in the Science field after 10th and 12th." 
      careers={careers} 
      bgImage={scienceBg} 
    />
  );
};

export default Science;
