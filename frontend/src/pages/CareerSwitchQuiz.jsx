import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import './Dashboard.css';

const CareerSwitchQuiz = () => {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const { targetField } = location.state || { targetField: 'Technology' };

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.post('http://localhost:5000/api/assessment/generate', 
          { field: targetField }, 
          { headers: { 'x-auth-token': token }}
        );
        setQuestions(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        alert('Failed to load quiz. Please try again.');
        navigate('/career-switch');
      }
    };
    fetchQuestions();
  }, [targetField, navigate]);

  const handleAnswer = (option) => {
    const newAnswers = [...answers, { 
      question: questions[currentIndex].question, 
      selected: option, 
      correct: questions[currentIndex].correctAnswer 
    }];
    setAnswers(newAnswers);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      submitQuiz(newAnswers);
    }
  };

  const submitQuiz = async (finalAnswers) => {
    setLoading(true);
    const score = finalAnswers.reduce((acc, curr) => curr.selected === curr.correct ? acc + (100 / questions.length) : acc, 0);
    const weakAreas = finalAnswers.filter(a => a.selected !== a.correct).map(a => a.question);

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/assessment/submit', {
        targetField,
        score,
        weakAreas
      }, { headers: { 'x-auth-token': token }});
      
      navigate('/assessment-result', { state: { result: res.data }});
    } catch (err) {
      console.error(err);
      alert('Failed to submit assessment.');
    }
  };

  if (loading) return <div className="dashboard-page"><div className="dashboard-container"><h1>Initializing AI Assessment...</h1></div></div>;

  return (
    <div className="dashboard-page">
      <div className="overlay"></div>
      <div className="dashboard-container">
        <div className="glass" style={{maxWidth: '800px', margin: '40px auto', padding: '40px', textAlign: 'left'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '30px', opacity: 0.6}}>
            <span>Target: {targetField}</span>
            <span>Question {currentIndex + 1} of {questions.length}</span>
          </div>

          <h2 style={{marginBottom: '30px', lineHeight: '1.4'}}>{questions[currentIndex].question}</h2>

          <div style={{display: 'flex', flexDirection: 'column', gap: '15px'}}>
            {questions[currentIndex].options.map((option, i) => (
              <button 
                key={i} 
                onClick={() => handleAnswer(option)}
                className="glass"
                style={{
                  padding: '20px', 
                  textAlign: 'left', 
                  border: '1px solid rgba(255,255,255,0.1)', 
                  cursor: 'pointer',
                  transition: '0.3s',
                  color: 'white'
                }}
                onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'}
                onMouseLeave={(e) => e.target.style.background = 'transparent'}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerSwitchQuiz;
