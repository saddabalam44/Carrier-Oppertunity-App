import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import './Dashboard.css';

const AssessmentResult = () => {
  const location = useLocation();
  const { result } = location.state || {};

  if (!result) return <main className="main-content-panel"><div className="dashboard-container" style={{ padding: '0px' }}><h1 style={{ color: '#0f172a' }}>No results found.</h1><Link to="/career-switch" className="card-btn" style={{ background: '#5f63f2' }}>Back</Link></div></main>;

  const { assessment, skillGap } = result;

  const getScoreColor = (score) => {
    if (score > 85) return '#10b981'; // Advanced
    if (score > 60) return '#3b82f6'; // Intermediate
    if (score > 30) return '#f59e0b'; // Moderate
    return '#ef4444'; // Beginner
  };

  return (
    <main className="main-content-panel" style={{ overflowY: 'auto' }}>
      <div className="dashboard-container" style={{ padding: '0px', width: '100%', maxWidth: '1200px', margin: '0 auto', background: 'transparent', boxShadow: 'none', border: 'none' }}>
        <h1 style={{marginBottom: '10px', fontSize: '2rem', fontWeight: '800', color: '#0f172a'}}>Assessment Insights</h1>
        <p style={{ color: '#64748b', marginBottom: '35px', fontSize: '1rem' }}>Understand your current learning gap and prioritized technical timeline.</p>

        <div className="glass" style={{maxWidth: '900px', margin: '0', padding: '40px', textAlign: 'left', background: 'white', borderRadius: '20px', border: '1px solid rgba(0, 0, 0, 0.05)'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px'}}>
            <div>
              <h2 style={{color: getScoreColor(assessment.score), fontWeight: '800'}}>Level: {assessment.level}</h2>
              <p style={{color: '#64748b', margin: '5px 0 0', fontWeight: '600'}}>Target Field: {assessment.targetField}</p>
            </div>
            <div style={{textAlign: 'right'}}>
              <span style={{fontSize: '3rem', fontWeight: '800', color: getScoreColor(assessment.score)}}>{assessment.score}%</span>
              <p style={{fontSize: '0.8rem', color: '#94a3b8', margin: 0, fontWeight: '600'}}>Proficiency Score</p>
            </div>
          </div>

          <div style={{marginBottom: '40px'}}>
            <h3 style={{marginBottom: '20px', borderBottom: '1px solid rgba(0,0,0,0.08)', paddingBottom: '10px', color: '#0f172a', fontWeight: '700'}}>Skill Gap Analysis</h3>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px'}}>
              <div>
                <p style={{fontWeight: '700', marginBottom: '10px', color: '#475569', fontSize: '0.92rem'}}>Gap Percentage:</p>
                <div style={{width: '100%', height: '10px', background: '#cbd5e1', borderRadius: '5px', overflow: 'hidden'}}>
                  <div style={{width: `${skillGap.gapPercentage}%`, height: '100%', background: '#5f63f2'}}></div>
                </div>
                <p style={{fontSize: '0.85rem', marginTop: '8px', color: '#64748b'}}>{skillGap.gapPercentage}% knowledge remaining to bridge.</p>
              </div>
              <div>
                <p style={{fontWeight: '700', marginBottom: '10px', color: '#475569', fontSize: '0.92rem'}}>Estimated Transition:</p>
                <p style={{color: '#5f63f2', fontSize: '1.25rem', fontWeight: '800'}}>{skillGap.estimatedDuration}</p>
              </div>
            </div>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px'}}>
            <div>
              <h3 style={{marginBottom: '15px', fontSize: '1.1rem', color: '#0f172a', fontWeight: '700'}}>Priority Learning Sequence</h3>
              <ul style={{listStyle: 'none', padding: 0, margin: 0}}>
                {skillGap.prioritySequence.map((item, i) => (
                  <li key={i} style={{marginBottom: '12px', display: 'flex', gap: '10px', alignItems: 'center', color: '#334155', fontSize: '0.9rem'}}>
                    <span style={{width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(95, 99, 242, 0.06)', color: '#5f63f2', border: '1px solid rgba(95, 99, 242, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: '700', flexShrink: 0}}>{i+1}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 style={{marginBottom: '15px', fontSize: '1.1rem', color: '#0f172a', fontWeight: '700'}}>Missing Core Skills</h3>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: '8px'}}>
                {skillGap.missingSkills.map((skill, i) => (
                  <span key={i} style={{background: 'rgba(239, 68, 68, 0.06)', color: '#ef4444', padding: '5px 12px', borderRadius: '15px', fontSize: '0.8rem', border: '1px solid rgba(239, 68, 68, 0.12)', fontWeight: '600'}}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div style={{marginTop: '45px', textAlign: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '25px'}}>
            <Link to="/career-switch" className="card-btn" style={{background: '#5f63f2', padding: '12px 30px', borderRadius: '12px', fontWeight: '700'}}>View My Updated Roadmap</Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AssessmentResult;
