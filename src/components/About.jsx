import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profileData, skillGroups } from '../data/experience';

export default function About({ onSelectSkillGroup }) {
  return (
    <section id="about" className="section reveal">
      <div className="wrap">
        <div className="section-header">
          <span className="section-kicker">// 01. ABOUT &amp; SKILLS</span>
          <h2 className="section-title">Backend Architecture &amp; Core Stack</h2>
        </div>

        <div className="about-grid">
          <div className="about-bio">
            {profileData.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="skills-panel">
            <div className="skills-panel-head">
              <span className="skills-panel-title">Grouped Tech Stack</span>
              <span className="skills-panel-hint">Click any group to filter matching projects</span>
            </div>

            <div className="skill-groups">
              {skillGroups.map((group) => (
                <div key={group.id} className="skill-group-card">
                  <div className="skill-group-header">
                    <span className="skill-group-label">{group.label}</span>
                    <a
                      href="#projects"
                      className="skill-group-link"
                      onClick={() => onSelectSkillGroup(group.chips)}
                    >
                      View projects <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                  <div className="chip-row">
                    {group.chips.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        className="chip chip-interactive"
                        onClick={() => {
                          onSelectSkillGroup([chip]);
                          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
