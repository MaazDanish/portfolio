import React, { useState } from 'react';
import { Award, Briefcase, ChevronDown, ChevronUp, MapPin, Sparkles, Terminal } from 'lucide-react';
import { experienceData, awardsData } from '../data/experience';
import { experienceProjects } from '../data/projects';

function ProjectCaseStudyCard({ project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className={`exp-project-card ${project.featured ? 'is-featured' : ''}`}>
      <div className="exp-project-head">
        <div>
          <span className="exp-project-type">{project.type}</span>
          <h5 className="exp-project-title">{project.title}</h5>
        </div>
        <button
          type="button"
          className="exp-project-toggle"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
        >
          <span>{expanded ? 'Hide details' : 'Case study'}</span>
          {expanded ? <ChevronUp size={15} aria-hidden="true" /> : <ChevronDown size={15} aria-hidden="true" />}
        </button>
      </div>

      <p className="exp-project-overview">{project.overview}</p>

      <div className="chip-row">
        {project.technologies.map((tech) => (
          <span key={tech} className="chip">
            {tech}
          </span>
        ))}
      </div>

      {expanded && (
        <div className="exp-project-details">
          <div className="exp-detail-meta">
            <span>
              <strong>Role:</strong> {project.role}
            </span>
            {project.location && (
              <span>
                <strong>Client Location:</strong> {project.location}
              </span>
            )}
          </div>

          {project.productModules && project.productModules.length > 0 && (
            <div className="exp-detail-block">
              <h6>Product Modules &amp; Capabilities</h6>
              <ul>
                {project.productModules.map((mod, idx) => (
                  <li key={idx}>{mod}</li>
                ))}
              </ul>
            </div>
          )}

          {project.contributions && project.contributions.length > 0 ? (
            <div className="exp-detail-block">
              <h6>My Verified Contributions</h6>
              <ul>
                {project.contributions.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="exp-detail-pending">
              Detailed functionality and individual contributions will be added soon.
            </p>
          )}

          {project.technicalFocus && project.technicalFocus.length > 0 && (
            <div className="exp-detail-block">
              <h6>Technical Focus</h6>
              <div className="chip-row">
                {project.technicalFocus.map((focus) => (
                  <span key={focus} className="chip">
                    {focus}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section reveal">
      <div className="wrap">
        <div className="section-header">
          <span className="section-kicker">// 02. MY PROFESSIONAL JOURNEY</span>
          <h2 className="section-title">MY PROFESSIONAL JOURNEY</h2>
          <p className="section-subtitle">
            From independent development to building and optimizing enterprise-grade applications.
          </p>
        </div>

        <div className="timeline journey-timeline">
          {experienceData.map((stage) => {
            const stageProjects = stage.projectIds
              .map((id) => experienceProjects[id])
              .filter(Boolean);

            return (
              <article
                key={stage.id}
                className={`timeline-item ${stage.isCurrent ? 'is-current-stage' : ''}`}
              >
                <div className="timeline-marker" aria-hidden="true">
                  {stage.isCurrent ? <Terminal size={15} /> : <Briefcase size={15} />}
                </div>

                <div className={`timeline-card ${stage.isCurrent ? 'timeline-card-featured' : ''}`}>
                  <div className="stage-top-meta">
                    <span className={`stage-badge ${stage.isCurrent ? 'is-current' : ''}`}>
                      {stage.stageLabel}
                    </span>
                    <span className="timeline-period">{stage.period}</span>
                  </div>

                  <div className="timeline-head">
                    <div>
                      <h3 className="timeline-role">{stage.role}</h3>
                      <p className="timeline-company">
                        {stage.company}
                        {stage.location && (
                          <span className="timeline-location">
                            {' '}
                            · <MapPin size={13} aria-hidden="true" /> {stage.location}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  {/* A. Role & Responsibilities */}
                  <div className="stage-block">
                    <h4 className="stage-block-title">A. Role &amp; Responsibilities</h4>
                    <div className={`resp-grid ${stage.responsibilities.length > 1 ? 'resp-grid-2' : ''}`}>
                      {stage.responsibilities.map((group) => (
                        <div key={group.group} className="resp-group">
                          {stage.responsibilities.length > 1 && (
                            <h5 className="resp-group-title">{group.group}</h5>
                          )}
                          <ul className="timeline-list">
                            {group.items.map((bullet, idx) => (
                              <li key={idx}>{bullet}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* B. Core Technologies & Skills */}
                  <div className="stage-block">
                    <h4 className="stage-block-title">B. Core Technologies &amp; Skills</h4>
                    <div className="tech-groups">
                      {stage.technologies.map((techGroup) => (
                        <div key={techGroup.group} className="tech-group">
                          {stage.technologies.length > 1 && (
                            <span className="tech-group-label">{techGroup.group}:</span>
                          )}
                          <div className="chip-row">
                            {techGroup.items.map((tech) => (
                              <span key={tech} className="chip">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* C. Achievements & Impact */}
                  {stage.achievements && stage.achievements.length > 0 && (
                    <div className="stage-block">
                      <h4 className="stage-block-title">
                        <Sparkles size={14} aria-hidden="true" /> C. Achievements &amp; Engineering Impact
                      </h4>
                      <div className="achievements-grid">
                        {stage.achievements.map((ach) => (
                          <div key={ach.id} className="achievement-card">
                            <span className="achievement-metric">{ach.metric}</span>
                            <h5 className="achievement-title">{ach.title}</h5>
                            <p className="achievement-desc">{ach.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* D. Projects & Technical Contributions */}
                  <div className="stage-block">
                    <h4 className="stage-block-title">D. Projects &amp; Technical Contributions</h4>
                    <div className="exp-projects-grid">
                      {stageProjects.map((project) => (
                        <ProjectCaseStudyCard key={project.id} project={project} />
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Awards immediately after the career journey */}
        <div className="awards-strip" aria-label="Awards and recognition">
          <div className="awards-label">
            <Award size={17} aria-hidden="true" />
            <span>Awards &amp; Recognition</span>
          </div>
          <div className="awards-list">
            {awardsData.map((award) => (
              <div key={award.id} className="award-pill">
                <strong>{award.title}</strong>
                <span>
                  {award.year} · {award.org}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
