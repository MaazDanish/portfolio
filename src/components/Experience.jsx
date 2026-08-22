import React from 'react';
import { experienceData } from '../data/portfolioData';
import { Briefcase, Calendar } from 'lucide-react';

export const Experience = () => {
  return (
    <section id="experience">
      <div className="wrap">
        <div className="sec-head">
          <span className="sec-num">02</span>
          <h2 className="sec-title">Experience</h2>
        </div>

        <div className="log" style={{ position: 'relative', paddingLeft: '28px' }}>
          {/* Vertical timeline line */}
          <div style={{
            position: 'absolute',
            left: '5px',
            top: '8px',
            bottom: '8px',
            width: '1px',
            background: 'var(--border)'
          }}></div>

          {experienceData.map((exp, idx) => (
            <div
              key={exp.id}
              className="log-item"
              style={{
                position: 'relative',
                paddingBottom: idx === experienceData.length - 1 ? 0 : '44px'
              }}
            >
              {/* Timeline node */}
              <div style={{
                position: 'absolute',
                left: '-28px',
                top: '5px',
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: 'var(--bg)',
                border: '2px solid var(--amber)',
                boxShadow: '0 0 0 4px var(--bg)'
              }}></div>

              <div className="log-top" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '12px', marginBottom: '6px' }}>
                <h3 className="log-role" style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: '19px', color: 'var(--text)' }}>
                  {exp.role}
                </h3>
                <span className="log-date" style={{
                  fontFamily: 'var(--mono)',
                  fontSize: '12px',
                  color: 'var(--text-dim)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <Calendar size={12} /> {exp.period}
                </span>
              </div>

              <div className="log-org" style={{
                fontFamily: 'var(--mono)',
                fontSize: '13.5px',
                color: 'var(--teal)',
                marginBottom: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                <Briefcase size={13} /> {exp.company}
              </div>

              <ul style={{ listStyle: 'none' }}>
                {exp.highlights.map((highlight, hIdx) => (
                  <li key={hIdx} style={{
                    color: 'var(--text-muted)',
                    fontSize: '14.5px',
                    paddingLeft: '20px',
                    position: 'relative',
                    marginBottom: '10px',
                    lineHeight: '1.6'
                  }}>
                    <span style={{ position: 'absolute', left: 0, color: 'var(--amber)' }}>—</span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
