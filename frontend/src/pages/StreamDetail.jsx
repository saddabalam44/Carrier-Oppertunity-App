import React from 'react';
import { Link } from 'react-router-dom';
import './StreamDetail.css';

const StreamDetail = ({ title, subtitle, careers }) => {
  return (
    <main className="main-content-panel" style={{ overflowY: 'auto' }}>
      <div className="dashboard-container" style={{ padding: '0px', width: '100%', maxWidth: '1200px', margin: '0 auto', background: 'transparent', boxShadow: 'none', border: 'none' }}>
        <h1 style={{ marginBottom: '10px', fontSize: '2rem', fontWeight: '800', color: '#0f172a' }}>{title}</h1>
        <p style={{ color: '#64748b', marginBottom: '35px', fontSize: '1rem' }}>{subtitle}</p>

        <section className="career-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '25px', justifyContent: 'stretch' }}>
          {careers.map((career, index) => (
            <div className="stream-card-new" key={index} style={{
              background: 'white',
              borderRadius: '20px',
              padding: '25px',
              textAlign: 'left',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.02)',
              border: '1px solid rgba(0, 0, 0, 0.05)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '190px'
            }}>
              <div>
                <h3 style={{ margin: '0 0 12px', fontSize: '1.3rem', fontWeight: '800' }}>
                  <Link to={career.link} style={{ textDecoration: 'none', color: '#5f63f2' }}>
                    {career.name}
                  </Link>
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: '1.6', margin: '0 0 15px' }}>{career.desc}</p>
              </div>
              <span style={{ fontSize: '0.82rem', color: '#0ea5e9', fontWeight: '700', background: 'rgba(14, 165, 233, 0.06)', padding: '4px 12px', borderRadius: '15px', border: '1px solid rgba(14, 165, 233, 0.12)', width: 'fit-content' }}>
                {career.tags}
              </span>
            </div>
          ))}
        </section>

        <p className="footer-note" style={{ textAlign: 'left', marginTop: '40px', fontSize: '0.9rem', color: '#94a3b8', fontStyle: 'italic' }}>
          💡 More {title.split(' ')[0]} careers will be added soon.
        </p>
      </div>
    </main>
  );
};

export default StreamDetail;
