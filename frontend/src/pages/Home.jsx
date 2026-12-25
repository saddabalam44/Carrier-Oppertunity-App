import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import careerVideo from '../assets/careervideo.mp4';

const Home = () => {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const quotes = [
    "Explore careers that excite you.",
    "Every great career starts with a single step.",
    "Knowledge is your superpower.",
    "Education is the passport to the future."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-container">
      <video autoPlay muted loop id="bg-video">
        <source src={careerVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="content">
        <h1 className="fade-in">CAREER JINI</h1>
        <p className="tagline fade-in delay-1">Explore. Decide. Succeed.</p>
        <p id="quote" className="fade-in delay-1">"{quotes[quoteIndex]}"</p>

        <Link to="/dashboard" className="btn fade-in delay-4">🎯 Welcome</Link>
      </div>

      <footer className="home-footer fade-in delay-5">
        <p>&copy; 2025 Career Jini | Made with ❤️ for students after 10th</p>
      </footer>
    </div>
  );
};

export default Home;
