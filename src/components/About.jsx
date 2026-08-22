import React from 'react';
import { profileData, skillCategories, toolsAndPractices } from '../data/portfolioData';
import { Code, Database, Layers, Wrench } from 'lucide-react';

export const About = () => {
  return (
    <section id="about">
      <div className="wrap">
        <div className="sec-head">
          <span className="sec-num">01</span>
          <h2 className="sec-title">About & Stack</h2>
        </div>

        <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '56px' }}>
          {/* Bio text column */}
          <div className="about-text" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {profileData.bio.map((paragraph, index) => (
              <p key={index} style={{ color: 'var(--text-muted)', fontSize: '15.5px', lineHeight: '1.7' }}>
                {index === 0 ? (
                  <>
                    I'm a full stack developer with <strong style={{ color: 'var(--text)' }}>~2 years of hands-on MERN experience</strong>, plus freelance work on SQL-based (SERN) systems. My focus is the layer most people don't see: API design, database indexing, authentication, and background jobs that keep systems reliable under real usage.
                  </>
                ) : index === 1 ? (
                  <>
                    At <strong style={{ color: 'var(--text)' }}>Webanix Pvt Solutions</strong>, I've shipped backend systems across nine production platforms — HRMS, ERP, healthcare, inventory, project management, and community platforms — serving <strong style={{ color: 'var(--amber)' }}>6,000+ users</strong>. That means designing REST APIs, database schemas, and authentication flows from scratch, then optimizing them under real load.
                  </>
                ) : (
                  paragraph
                )}
              </p>
            ))}

            {/* Core Stats highlights */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '12px',
              marginTop: '12px',
              padding: '16px',
              background: 'var(--bg-panel)',
              border: '1px solid var(--border)',
              borderRadius: '8px'
            }}>
              <div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '20px', fontWeight: 700, color: 'var(--amber)' }}>2+ Yrs</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--text-dim)' }}>PROD EXP</div>
              </div>
              <div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '20px', fontWeight: 700, color: 'var(--teal)' }}>6,000+</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--text-dim)' }}>ACTIVE USERS</div>
              </div>
              <div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '20px', fontWeight: 700, color: 'var(--text)' }}>9</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--text-dim)' }}>PLATFORMS</div>
              </div>
            </div>
          </div>

          {/* Skill Schema Column */}
          <div className="schema" style={{ fontFamily: 'var(--mono)', fontSize: '13px' }}>
            {skillCategories.map((group, groupIdx) => (
              <div key={groupIdx} className="schema-group" style={{ marginBottom: '22px' }}>
                <div className="schema-label" style={{
                  color: 'var(--text-dim)',
                  fontSize: '11.5px',
                  letterSpacing: '0.05em',
                  marginBottom: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}>
                  {groupIdx === 0 && <Code size={13} color="var(--teal)" />}
                  {groupIdx === 1 && <Layers size={13} color="var(--amber)" />}
                  {groupIdx === 2 && <Database size={13} color="var(--teal)" />}
                  {groupIdx === 3 && <Wrench size={13} color="var(--text-muted)" />}
                  {group.category}
                </div>

                {group.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="skill-row" style={{ marginBottom: '12px' }}>
                    <div className="skill-top" style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '5px' }}>
                      <span className="skill-name" style={{ color: 'var(--text)', fontSize: '13px' }}>{skill.name}</span>
                      <span className={`skill-level ${skill.type}`} style={{
                        fontSize: '10.5px',
                        letterSpacing: '0.04em',
                        color: skill.type === 'expert' ? 'var(--amber)' : skill.type === 'advanced' ? 'var(--teal)' : 'var(--text-muted)'
                      }}>
                        {skill.level}
                      </span>
                    </div>

                    <div className="meter" style={{ height: '5px', borderRadius: '3px', background: 'var(--border)', overflow: 'hidden' }}>
                      <div
                        className={`meter-fill ${skill.type}`}
                        style={{
                          height: '100%',
                          borderRadius: '3px',
                          width: `${skill.percent}%`,
                          background: skill.type === 'expert' ? 'var(--amber)' : skill.type === 'advanced' ? 'var(--teal)' : 'var(--text-muted)',
                          transition: 'width 1s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            ))}

            {/* Tools & Practices */}
            <div className="schema-group">
              <div className="schema-label" style={{ color: 'var(--text-dim)', fontSize: '11.5px', letterSpacing: '0.05em', marginBottom: '10px' }}>
                TOOLS & PRACTICES
              </div>
              <div className="tag-row" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {toolsAndPractices.map((tag, idx) => (
                  <span
                    key={idx}
                    className="tag"
                    style={{
                      padding: '6px 11px',
                      borderRadius: '6px',
                      fontSize: '12px',
                      background: 'var(--bg-panel)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-muted)'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '18px', fontFamily: 'var(--mono)', fontSize: '10.5px', color: 'var(--text-dim)' }}>
              * Levels are self-estimated based on 2 yrs production experience.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
