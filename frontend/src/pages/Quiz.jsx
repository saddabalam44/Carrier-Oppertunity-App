import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { aptitudeQuiz } from '../data/quizData';
import './Quiz.css';

const Quiz = () => {
  const [answers, setAnswers] = useState({});   // { questionId: 'Yes' | 'No' }
  const [result, setResult]   = useState(null);  // null until submitted

  const total = aptitudeQuiz.questions.length;
  const answered = Object.keys(answers).length;
  const progress = (answered / total) * 100;

  const handleChange = (id, value) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Tally "Yes" answers per stream
    const scores = { Science: 0, Commerce: 0, Arts: 0 };
    const totals  = { Science: 0, Commerce: 0, Arts: 0 };

    aptitudeQuiz.questions.forEach(q => {
      totals[q.stream]++;
      if (answers[q.id] === 'Yes') scores[q.stream]++;
    });

    // Find winning stream
    const winner = Object.keys(scores).reduce((a, b) =>
      scores[a] >= scores[b] ? a : b
    );

    setResult({ scores, totals, winner });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetake = () => {
    setAnswers({});
    setResult(null);
  };

  // ── RESULT SCREEN ─────────────────────────────────────────────────────
  if (result) {
    const { scores, totals, winner } = result;
    const winData = aptitudeQuiz.streamResults[winner];
    const streams = ['Science', 'Commerce', 'Arts'];

    return (
      <main className="main-content-panel" style={{ overflowY: 'auto' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto', padding: '10px 0 40px' }}>

          {/* Winner Banner */}
          <div style={{
            background: winData.bg,
            border: `2px solid ${winData.border}`,
            borderRadius: '22px',
            padding: '35px 30px',
            textAlign: 'center',
            marginBottom: '30px',
            animation: 'fadeIn 0.5s ease'
          }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '10px' }}>{winData.emoji}</div>
            <h2 style={{ color: winData.color, fontWeight: '900', fontSize: '1.8rem', margin: '0 0 8px' }}>
              Best Fit: {winData.title}
            </h2>
            <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: '1.7', margin: '0 0 24px', maxWidth: '520px', marginLeft: 'auto', marginRight: 'auto' }}>
              {winData.desc}
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to={winData.path} className="card-btn" style={{ background: winData.color, padding: '11px 26px' }}>
                Explore {winData.title} →
              </Link>
              <button onClick={handleRetake} className="card-btn" style={{ background: 'white', color: '#1e293b', border: '2px solid #1e293b', boxShadow: '0 2px 8px rgba(0,0,0,0.12)', fontWeight: '700' }}>
                🔁 Retake Quiz
              </button>
            </div>
          </div>

          {/* Score Breakdown */}
          <div style={{ background: 'white', borderRadius: '20px', padding: '28px', border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
            <h3 style={{ color: '#0f172a', fontWeight: '800', marginBottom: '22px', fontSize: '1.1rem' }}>
              📊 Your Score Breakdown
            </h3>
            {streams.map(stream => {
              const sd    = aptitudeQuiz.streamResults[stream];
              const pct   = Math.round((scores[stream] / totals[stream]) * 100);
              const isWin = stream === winner;
              return (
                <div key={stream} style={{ marginBottom: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontWeight: isWin ? '800' : '600', color: isWin ? sd.color : '#334155', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '7px' }}>
                      {sd.emoji} {stream} {isWin && <span style={{ fontSize: '0.72rem', background: sd.color, color: 'white', padding: '2px 9px', borderRadius: '20px', fontWeight: '700' }}>BEST FIT</span>}
                    </span>
                    <span style={{ fontWeight: '700', color: sd.color, fontSize: '0.95rem' }}>
                      {scores[stream]} / {totals[stream]} &nbsp;({pct}%)
                    </span>
                  </div>
                  <div style={{ width: '100%', height: '10px', background: '#f1f5f9', borderRadius: '5px', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${pct}%`,
                      background: sd.color,
                      borderRadius: '5px',
                      transition: 'width 1s ease'
                    }} />
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </main>
    );
  }

  // ── QUIZ SCREEN ───────────────────────────────────────────────────────
  const grouped = ['Science', 'Commerce', 'Arts'];
  const colors  = { Science: '#5f63f2', Commerce: '#00b4d8', Arts: '#ff758f' };
  const emojis  = { Science: '🔬', Commerce: '💼', Arts: '🎨' };

  return (
    <main className="main-content-panel" style={{ overflowY: 'auto' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '10px 0 40px' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{ fontSize: '2rem', color: '#5f63f2', fontWeight: '900', margin: '0 0 8px' }}>
            {aptitudeQuiz.title}
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.95rem', margin: 0 }}>{aptitudeQuiz.subtitle}</p>
        </div>

        {/* Sticky Progress Bar */}
        <div style={{ background: 'white', borderRadius: '14px', padding: '14px 20px', marginBottom: '28px', border: '1px solid rgba(0,0,0,0.04)', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '600', color: '#475569' }}>Progress</span>
            <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#5f63f2' }}>{answered} / {total} answered</span>
          </div>
          <div style={{ width: '100%', height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg,#5f63f2,#00b4d8)', borderRadius: '4px', transition: 'width 0.3s ease' }} />
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {grouped.map(stream => (
            <div key={stream} style={{ marginBottom: '35px' }}>

              {/* Section Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', padding: '10px 16px', background: `rgba(${stream === 'Science' ? '95,99,242' : stream === 'Commerce' ? '0,180,216' : '255,117,143'},0.07)`, borderRadius: '12px', borderLeft: `4px solid ${colors[stream]}` }}>
                <span style={{ fontSize: '1.3rem' }}>{emojis[stream]}</span>
                <span style={{ fontWeight: '800', color: colors[stream], fontSize: '1rem' }}>{stream} Section</span>
              </div>

              {/* Questions in this section */}
              {aptitudeQuiz.questions
                .filter(q => q.stream === stream)
                .map((q, idx) => (
                  <div key={q.id} className="quiz-question" style={{ marginBottom: '14px', borderLeft: `3px solid ${answers[q.id] ? colors[stream] : '#e2e8f0'}`, transition: 'border-color 0.2s ease' }}>
                    <p style={{ margin: '0 0 14px', fontWeight: '700', color: '#0f172a', fontSize: '0.97rem' }}>
                      {idx + 1}. {q.text}
                    </p>
                    <div className="options">
                      {['Yes', 'No'].map(val => (
                        <label key={val} style={{
                          display: 'flex', alignItems: 'center', gap: '8px',
                          cursor: 'pointer', fontWeight: '600',
                          color: answers[q.id] === val ? colors[stream] : '#475569',
                          fontSize: '0.92rem'
                        }}>
                          <input
                            type="radio"
                            name={`q${q.id}`}
                            value={val}
                            required
                            checked={answers[q.id] === val}
                            onChange={() => handleChange(q.id, val)}
                            style={{ accentColor: colors[stream], width: '17px', height: '17px' }}
                          />
                          {val}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          ))}

          {/* Submit */}
          <button
            type="submit"
            className="card-btn"
            disabled={answered < total}
            style={{ width: '100%', padding: '15px', fontSize: '1rem', marginTop: '10px' }}
          >
            {answered < total
              ? `Answer all questions (${total - answered} remaining)`
              : '🎯 See My Best-Fit Stream'}
          </button>
        </form>

      </div>
    </main>
  );
};

export default Quiz;
