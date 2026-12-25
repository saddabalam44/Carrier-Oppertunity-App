import React, { useState } from 'react';
import axios from 'axios';
import './Dashboard.css'; 

const fields = [
  "Software Engineering",
  "Data Science",
  "Mechanical Engineering",
  "Civil Engineering",
  "Electrical Engineering",
  "Commerce / Finance",
  "Marketing / Sales",
  "UI/UX Design",
  "Digital Marketing",
  "Healthcare",
  "Teaching",
  "Human Resources",
  "Others"
];

const CareerSwitch = () => {
  const [formData, setFormData] = useState({
    currentField: 'Software Engineering',
    targetCareer: 'Data Science',
    skills: '',
    experience: 'Entry Level',
    learningTime: 'Full Time'
  });
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(false);

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/ai/career-guidance', formData, {
        headers: { 'x-auth-token': token }
      });
      setRoadmap(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to generate roadmap. Please check your Gemini API key or connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="main-content-panel" style={{ overflowY: 'auto' }}>
      <div className="dashboard-container" style={{ padding: '0px', width: '100%', maxWidth: '1200px', margin: '0 auto', background: 'transparent', boxShadow: 'none', border: 'none' }}>
        <h1 style={{ marginBottom: '10px', fontSize: '2rem', fontWeight: '800', color: '#0f172a' }}>Career Switch Engine</h1>
        <p style={{ color: '#64748b', marginBottom: '35px', fontSize: '1rem' }}>Transition from your current field to your dream career with a personalized transition roadmap.</p>

        {!roadmap ? (
          <div className="suggest-career" style={{maxWidth: '800px', margin: '10px 0'}}>
            <form onSubmit={onSubmit} className="auth-form" style={{display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left', background: 'white', padding: '35px', borderRadius: '20px', border: '1px solid rgba(0, 0, 0, 0.05)', boxShadow: '0 4px 15px rgba(0,0,0,0.01)'}}>
              <div style={{display: 'flex', gap: '20px'}}>
                <div className="input-group" style={{flex: 1}}>
                  <label style={{color: '#475569', marginBottom: '8px', display: 'block', fontWeight: '600', fontSize: '0.9rem'}}>Current Field</label>
                  <select name="currentField" value={formData.currentField} onChange={onChange} className="glass-input">
                    {fields.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                <div className="input-group" style={{flex: 1}}>
                  <label style={{color: '#475569', marginBottom: '8px', display: 'block', fontWeight: '600', fontSize: '0.9rem'}}>Target Career</label>
                  <select name="targetCareer" value={formData.targetCareer} onChange={onChange} className="glass-input">
                    {fields.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
              </div>

              <div className="input-group">
                <label style={{color: '#475569', marginBottom: '8px', display: 'block', fontWeight: '600', fontSize: '0.9rem'}}>Your Existing Skills</label>
                <textarea name="skills" placeholder="e.g. Basic Coding, Management, Excel" onChange={onChange} required className="glass-input" style={{minHeight: '100px', resize: 'vertical'}} />
              </div>

              <div style={{display: 'flex', gap: '20px'}}>
                <div className="input-group" style={{flex: 1}}>
                  <label style={{color: '#475569', marginBottom: '8px', display: 'block', fontWeight: '600', fontSize: '0.9rem'}}>Experience Level</label>
                  <select name="experience" value={formData.experience} onChange={onChange} className="glass-input">
                    <option value="Entry Level">Entry Level</option>
                    <option value="Mid Level">Mid Level</option>
                    <option value="Senior Level">Senior Level</option>
                  </select>
                </div>
                <div className="input-group" style={{flex: 1}}>
                  <label style={{color: '#475569', marginBottom: '8px', display: 'block', fontWeight: '600', fontSize: '0.9rem'}}>Learning Commitment</label>
                  <select name="learningTime" value={formData.learningTime} onChange={onChange} className="glass-input">
                    <option value="Part Time">Part Time (10-20 hrs/wk)</option>
                    <option value="Full Time">Full Time (40+ hrs/wk)</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="card-btn" disabled={loading} style={{width: '100%', background: '#5f63f2', border: 'none', cursor: 'pointer', padding: '14px', borderRadius: '12px', fontWeight: '700'}}>
                {loading ? 'Analyzing career path...' : 'Generate Transition Roadmap'}
              </button>
            </form>
          </div>
        ) : (
          <div className="roadmap-display" style={{textAlign: 'left', marginTop: '10px'}}>
            <div className="glass" style={{padding: '30px', marginBottom: '30px', background: 'white', borderRadius: '20px', border: '1px solid rgba(0, 0, 0, 0.05)'}}>
              <h2 style={{color: '#5f63f2', fontWeight: '800'}}>Transition Path: {formData.currentField} → {formData.targetCareer}</h2>
              <div style={{display: 'flex', gap: '30px', marginTop: '15px'}}>
                <p style={{color: '#475569', margin: 0}}>Difficulty: <span style={{fontWeight: 'bold', color: '#5f63f2'}}>{roadmap.difficultyLevel}</span></p>
                <p style={{color: '#475569', margin: 0}}>Timeframe: <span style={{fontWeight: 'bold', color: '#5f63f2'}}>{roadmap.learningTimeline}</span></p>
              </div>
            </div>

            <div className="stream-cards" style={{justifyContent: 'flex-start', display: 'block'}}>
              {roadmap.roadmap && roadmap.roadmap.map((step, index) => (
                <div className="card" key={index} style={{width: '100%', marginBottom: '20px', background: 'white', border: '1px solid rgba(0, 0, 0, 0.05)', textAlign: 'left', borderRadius: '18px', padding: '25px', boxShadow: '0 4px 10px rgba(0,0,0,0.01)'}}>
                  <h3 style={{color: '#5f63f2', fontWeight: '800', margin: '0 0 10px'}}>Step {step.step}: {step.title}</h3>
                  <p style={{color: '#334155', margin: '0 0 15px', fontSize: '0.92rem', lineHeight: '1.6'}}>{step.description}</p>
                  <span style={{fontSize: '0.8em', color: '#0ea5e9', fontWeight: '700', background: 'rgba(14, 165, 233, 0.06)', padding: '5px 12px', borderRadius: '20px', border: '1px solid rgba(14, 165, 233, 0.12)'}}>Duration: {step.duration}</span>
                </div>
              ))}
            </div>

            <div className="grid-container" style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '30px'}}>
              <div className="glass" style={{padding: '25px', background: 'white', borderRadius: '20px', border: '1px solid rgba(0, 0, 0, 0.05)'}}>
                <h3 style={{marginBottom: '15px', color: '#5f63f2', fontWeight: '800'}}>Target Technologies</h3>
                <div style={{display: 'flex', flexWrap: 'wrap', gap: '10px'}}>
                  {roadmap.technologies && roadmap.technologies.map((tech, i) => <span key={i} style={{background: 'rgba(95, 99, 242, 0.06)', color: '#5f63f2', border: '1px solid rgba(95, 99, 242, 0.12)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.82rem', fontWeight: '700'}}>{tech}</span>)}
                </div>
              </div>
              <div className="glass" style={{padding: '25px', background: 'white', borderRadius: '20px', border: '1px solid rgba(0, 0, 0, 0.05)'}}>
                <h3 style={{marginBottom: '15px', color: '#5f63f2', fontWeight: '800'}}>Recommended Certs</h3>
                <ul style={{paddingLeft: '20px', fontSize: '0.88rem', color: '#475569', lineHeight: '1.6', margin: 0}}>
                  {roadmap.recommendedCertifications && roadmap.recommendedCertifications.map((cert, i) => <li key={i} style={{marginBottom: '6px'}}>{cert}</li>)}
                </ul>
              </div>
            </div>

            <button onClick={() => setRoadmap(null)} className="card-btn" style={{marginTop: '40px', background: '#f1f5f9', color: '#475569', border: '1px solid #cbd5e1', padding: '12px 25px', borderRadius: '12px'}}>Modify Transition Plan</button>
          </div>
        )}
      </div>
    </main>
  );
};

export default CareerSwitch;
