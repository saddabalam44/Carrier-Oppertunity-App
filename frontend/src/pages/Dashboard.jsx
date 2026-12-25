import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { 
  Folder, Search, Layers, BookOpen, Sparkles,
  Upload, MoreHorizontal, 
  Compass, GraduationCap
} from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [history, setHistory] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/assessment/history', {
          headers: { 'x-auth-token': token }
        });
        setHistory(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchHistory();
  }, []);



  // Filter history based on search query
  const filteredHistory = history.filter(item => 
    item.targetField.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* MAIN PANEL CONTENT */}
      <main className="main-content-panel">
        
        {/* Top Search & Greeting Bar */}
        <div className="top-search-bar">
          <Search size={20} color="#94a3b8" />
          <input 
            type="text" 
            placeholder="Search target fields, switch history or streams..." 
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Core Stream Categories */}
        <section className="section-title">Explore Core Categories</section>
        <div className="categories-grid">
          
          <Link to="/science" className="category-card cat-blue">
            <div className="card-icon-wrapper">
              <GraduationCap size={20} color="white" />
            </div>
            <div>
              <h4>Science Stream</h4>
              <p>PCM, Medicine, Coding</p>
            </div>
          </Link>

          <Link to="/commerce" className="category-card cat-teal">
            <div className="card-icon-wrapper">
              <Layers size={20} color="white" />
            </div>
            <div>
              <h4>Commerce Stream</h4>
              <p>Finance, Banking, Business</p>
            </div>
          </Link>

          <Link to="/arts" className="category-card cat-pink">
            <div className="card-icon-wrapper">
              <Compass size={20} color="white" />
            </div>
            <div>
              <h4>Arts & Design</h4>
              <p>Law, Humanities, Media</p>
            </div>
          </Link>

          <Link to="/quiz/science" className="category-card cat-blue-light">
            <div className="card-icon-wrapper">
              <BookOpen size={20} color="white" />
            </div>
            <div>
              <h4>Aptitude Quiz</h4>
              <p>Evaluate Core Skills</p>
            </div>
          </Link>

        </div>


        {/* Bottom Row Grid: Recent Assessments & Quick Resume Analyzer side-by-side */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '35px', alignItems: 'stretch' }}>
          
          {/* Left Column: Recent Assessments */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <section className="section-title">Recent Transitions & Reports</section>
            <div className="recent-list" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {filteredHistory.length > 0 ? (
                filteredHistory.slice(0, 3).map((item, i) => (
                  <div className="list-item" key={i} style={{ display: 'grid', gridTemplateColumns: '38px 1fr auto auto 20px', gap: '15px', padding: '12px 18px', borderRadius: '14px' }}>
                    <div className="item-icon-wrapper" style={{ width: '32px', height: '32px' }}>
                      <GraduationCap size={16} />
                    </div>
                    <div>
                      <p className="item-name" style={{ fontSize: '0.88rem' }}>Target: {item.targetField}</p>
                    </div>
                    <p className="item-size" style={{ fontSize: '0.82rem' }}>Score: {item.score}%</p>
                    <Link 
                      to="/assessment-result" 
                      state={{
                        result: {
                          assessment: item, 
                          skillGap: {
                            gapPercentage: 100 - item.score, 
                            estimatedDuration: 'Varies', 
                            learningOrder: item.recommendations, 
                            prioritySequence: item.recommendations, 
                            missingSkills: item.weakAreas
                          }
                        }
                      }} 
                      className="action-link"
                      style={{ fontSize: '0.82rem' }}
                    >
                      Details
                    </Link>
                    <MoreHorizontal size={16} color="#94a3b8" style={{ cursor: 'pointer' }} />
                  </div>
                ))
              ) : (
                <div className="empty-history-card" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', padding: '30px 20px', gap: '12px' }}>
                  <Folder color="#cbd5e1" size={40} style={{ marginBottom: '5px' }} />
                  <p style={{ fontSize: '0.88rem', margin: '0 0 8px', textAlign: 'center', color: '#64748b' }}>No transition history yet. Run the Switch Engine or take a quiz to get started!</p>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <Link to="/career-switch" className="card-btn" style={{ fontSize: '0.82rem', padding: '9px 18px', display: 'flex', alignItems: 'center', gap: '7px', background: '#1e88e5' }}>
                      <Sparkles size={15} /> Switch Engine
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Quick Resume Analyzer Card */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <section className="section-title">Quick Resume Analyzer</section>
            <Link to="/resume-analyzer" className="horizontal-uploader" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', margin: 0, padding: '30px 25px', height: '100%', boxSizing: 'border-box' }}>
              <Upload size={38} color="#5f63f2" style={{ marginBottom: '15px', flexShrink: 0 }} />
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <p style={{ margin: '0 0 6px', fontSize: '1.05rem', fontWeight: '700', color: '#1e293b' }}>Analyze New Resume</p>
                <span style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: '1.5', display: 'block' }}>Get instant AI-driven ATS score card, detailed mismatch alerts, and tailored improvements.</span>
              </div>
              <span className="card-btn" style={{ padding: '10px 22px', borderRadius: '12px', fontSize: '0.88rem', margin: 0, width: '80%', textAlign: 'center' }}>Upload & Analyze</span>
            </Link>
          </div>

        </div>

      </main>
    </>
  );
};

export default Dashboard;
