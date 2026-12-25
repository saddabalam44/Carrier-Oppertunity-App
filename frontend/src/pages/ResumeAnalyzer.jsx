import React, { useState } from 'react';
import axios from 'axios';
import { Upload, FileText, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import './Dashboard.css';

const ResumeAnalyzer = () => {
  const [resumeText, setResumeText] = useState('');
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const analyzeResume = async () => {
    if (!resumeText.trim() && !file) {
      return alert('Please paste your resume text or upload a file.');
    }

    setLoading(true);
    const formData = new FormData();
    if (file) {
      formData.append('resume', file);
    } else {
      formData.append('resumeText', resumeText);
    }

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/ai/resume-analysis', formData, {
        headers: { 
          'x-auth-token': token,
          'Content-Type': 'multipart/form-data'
        }
      });
      setAnalysis(res.data);
    } catch (err) {
      console.error(err);
      alert('Analysis failed. Please check your Gemini API key and backend server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="main-content-panel" style={{ overflowY: 'auto' }}>
      <div className="dashboard-container" style={{ padding: '0px', width: '100%', maxWidth: '1200px', margin: '0 auto', background: 'transparent', boxShadow: 'none', border: 'none' }}>
        <h1 style={{ marginBottom: '10px', fontSize: '2rem', fontWeight: '800', color: '#0f172a' }}>Smart Resume Analyzer</h1>
        <p style={{ color: '#64748b', marginBottom: '35px', fontSize: '1rem' }}>Optimize your resume for ATS and get personalized career suitability feedback.</p>

        <div className="grid-container" style={{display: 'grid', gridTemplateColumns: analysis ? '1.1fr 1.2fr' : '1fr', gap: '30px', marginTop: '10px', textAlign: 'left'}}>
          
          {/* Input Section */}
          <div className="glass" style={{padding: '30px', background: 'white', borderRadius: '20px', border: '1px solid rgba(0, 0, 0, 0.05)'}}>
            <h3 style={{marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px', color: '#0f172a', fontWeight: '700'}}>
              <FileText size={20} color="#5f63f2" /> Input Resume
            </h3>
            
            <div style={{marginBottom: '20px'}}>
              <label style={{display: 'block', marginBottom: '10px', fontSize: '0.9rem', color: '#475569', fontWeight: '600'}}>Option 1: Upload PDF/Doc</label>
              <div style={{
                border: '2px dashed rgba(95, 99, 242, 0.25)', 
                padding: '25px 20px', 
                borderRadius: '15px', 
                textAlign: 'center',
                background: file ? 'rgba(95, 99, 242, 0.05)' : 'rgba(248, 250, 252, 0.5)',
                transition: 'all 0.2s ease',
                cursor: 'pointer'
              }}>
                <input type="file" onChange={handleFileChange} style={{display: 'none'}} id="resume-upload" accept=".pdf,.doc,.docx,.txt" />
                <label htmlFor="resume-upload" style={{cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px'}}>
                  <Upload size={30} color={file ? '#5f63f2' : '#94a3b8'} />
                  <span style={{fontSize: '0.85rem', color: file ? '#5f63f2' : '#64748b', fontWeight: file ? '600' : '400'}}>{file ? file.name : 'Click to upload resume file'}</span>
                </label>
              </div>
            </div>

            <div style={{textAlign: 'center', margin: '20px 0', color: '#94a3b8', fontSize: '0.8rem', fontWeight: '600'}}>— OR —</div>

            <div style={{marginBottom: '25px'}}>
              <label style={{display: 'block', marginBottom: '10px', fontSize: '0.9rem', color: '#475569', fontWeight: '600'}}>Option 2: Paste Content</label>
              <textarea 
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste resume content here..."
                disabled={!!file}
                className="glass-input"
                style={{ minHeight: '200px', resize: 'vertical' }}
              />
            </div>

            <button 
              onClick={analyzeResume} 
              className="card-btn" 
              disabled={loading}
              style={{width: '100%', background: '#5f63f2'}}
            >
              {loading ? 'Analyzing resume text...' : 'Analyze My Resume'}
            </button>
          </div>

          {/* Result Section */}
          {analysis && (
            <div className="glass" style={{padding: '30px', background: 'white', borderRadius: '20px', border: '1px solid rgba(0, 0, 0, 0.05)', animation: 'fadeIn 0.5s ease'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '30px'}}>
                <div>
                  <h3 style={{marginBottom: '8px', color: '#0f172a', fontWeight: '700'}}>Resume Suitability Report</h3>
                  <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: '8px', 
                    padding: '6px 14px', borderRadius: '20px', 
                    background: analysis.isAtsFriendly ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                    border: `1px solid ${analysis.isAtsFriendly ? '#10b981' : '#ef4444'}`,
                    fontSize: '0.8rem', fontWeight: 'bold', color: analysis.isAtsFriendly ? '#10b981' : '#ef4444'
                  }}>
                    {analysis.isAtsFriendly ? <CheckCircle size={14} /> : <XCircle size={14} />}
                    {analysis.isAtsFriendly ? 'ATS FRIENDLY' : 'NOT ATS FRIENDLY'}
                  </div>
                </div>
                <div style={{textAlign: 'right'}}>
                  <span style={{fontSize: '2.8rem', fontWeight: '800', color: '#5f63f2'}}>{analysis.atsScore}%</span>
                  <p style={{fontSize: '0.75rem', color: '#94a3b8', margin: 0, fontWeight: '600'}}>Match Score</p>
                </div>
              </div>

              <div style={{background: '#f8fafc', padding: '18px', borderRadius: '12px', marginBottom: '25px', borderLeft: `4px solid ${analysis.isAtsFriendly ? '#10b981' : '#ef4444'}`}}>
                <p style={{fontSize: '0.88rem', lineHeight: '1.6', color: '#334155', margin: 0}}><AlertCircle size={15} style={{verticalAlign: 'middle', marginRight: '6px', color: analysis.isAtsFriendly ? '#10b981' : '#ef4444'}} /> {analysis.atsFeedback}</p>
              </div>

              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '25px'}}>
                <div>
                  <h4 style={{marginBottom: '12px', fontSize: '0.92rem', color: '#ef4444', fontWeight: '700'}}>Missing Skills</h4>
                  <div style={{display: 'flex', flexWrap: 'wrap', gap: '6px'}}>
                    {analysis.missingSkills.map((s, i) => <span key={i} style={{fontSize: '0.75rem', background: 'rgba(239, 68, 68, 0.06)', color: '#ef4444', padding: '4px 10px', borderRadius: '10px', border: '1px solid rgba(239, 68, 68, 0.12)', fontWeight: '600'}}>{s}</span>)}
                  </div>
                </div>
                <div>
                  <h4 style={{marginBottom: '12px', fontSize: '0.92rem', color: '#10b981', fontWeight: '700'}}>Improvements</h4>
                  <ul style={{fontSize: '0.8rem', paddingLeft: '15px', color: '#475569', lineHeight: '1.6'}}>
                    {analysis.improvements.map((imp, i) => <li key={i} style={{marginBottom: '6px'}}>{imp}</li>)}
                  </ul>
                </div>
              </div>

              <div style={{marginTop: '25px', borderTop: '1px solid #f1f5f9', paddingTop: '20px'}}>
                <h4 style={{color: '#5f63f2', marginBottom: '10px', fontSize: '0.95rem', fontWeight: '700'}}>Career Suitability Guidance</h4>
                <p style={{fontSize: '0.88rem', color: '#475569', lineHeight: '1.6', margin: 0}}>{analysis.suitability}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default ResumeAnalyzer;
