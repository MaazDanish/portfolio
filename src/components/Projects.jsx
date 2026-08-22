import React, { useState } from 'react';
import { professionalProjects, freelanceProjects, openSourceRepos } from '../data/portfolioData';
import { ExternalLink, Search, FolderGit2, Sparkles } from 'lucide-react';

const categories = ['All', 'Payroll & HRMS', 'Healthcare', 'ERP & Inventory', 'SaaS & Apps', 'Freelance & Open Source'];

export const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const allProjects = [...professionalProjects, ...freelanceProjects];

  const filteredProjects = allProjects.filter(project => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.stack.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects">
      <div className="wrap">
        <div className="sec-head">
          <span className="sec-num">03</span>
          <h2 className="sec-title">Projects & Systems</h2>
        </div>

        {/* Filter Controls & Search */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            {/* Category Tabs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    fontFamily: 'var(--mono)',
                    fontSize: '12px',
                    padding: '7px 14px',
                    borderRadius: '6px',
                    border: '1px solid',
                    borderColor: selectedCategory === cat ? 'var(--amber)' : 'var(--border)',
                    background: selectedCategory === cat ? 'var(--amber-dim)' : 'var(--bg-panel)',
                    color: selectedCategory === cat ? 'var(--amber)' : 'var(--text-muted)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Quick Search */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'var(--bg-panel)',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              padding: '6px 12px',
              width: '240px'
            }}>
              <Search size={14} color="var(--text-dim)" />
              <input
                type="text"
                placeholder="Search stack or title..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{
                  background: 'none',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--text)',
                  fontSize: '12px',
                  fontFamily: 'var(--mono)',
                  width: '100%'
                }}
              />
            </div>
          </div>
        </div>

        {/* Professional Projects Grid */}
        <div className="proj-subhead" style={{
          fontFamily: 'var(--mono)',
          fontSize: '12px',
          color: 'var(--text-dim)',
          letterSpacing: '0.06em',
          margin: '24px 0 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          PRODUCTION PLATFORMS & PROJECTS ({filteredProjects.length})
          <span style={{ flex: 1, height: '1px', background: 'var(--border)' }}></span>
        </div>

        <div className="proj-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '18px' }}>
          {filteredProjects.map(project => (
            <div
              key={project.id}
              className="card fade-in"
              style={{
                background: 'var(--bg-panel)',
                border: '1px solid var(--border)',
                borderRadius: '10px',
                padding: '22px',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between',
                height: '100%'
              }}
            >
              <div>
                <div className="card-top" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <span className={`method ${project.badgeType}`} style={{
                    fontFamily: 'var(--mono)',
                    fontSize: '11px',
                    fontWeight: 600,
                    padding: '3px 8px',
                    borderRadius: '4px',
                    letterSpacing: '0.04em',
                    background: project.badgeType === 'get' ? 'rgba(79,209,197,0.14)' : 'rgba(232,163,61,0.14)',
                    color: project.badgeType === 'get' ? 'var(--teal)' : 'var(--amber)'
                  }}>
                    {project.badge}
                  </span>
                  <Sparkles size={14} color="var(--text-dim)" />
                </div>

                <h3 className="card-title" style={{ fontFamily: 'var(--display)', fontSize: '18px', fontWeight: 600, marginBottom: '10px', color: 'var(--text)' }}>
                  {project.title}
                </h3>

                <p className="card-desc" style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '18px', lineHeight: '1.55' }}>
                  {project.description}
                </p>
              </div>

              <div className="card-stack" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {project.stack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="chip"
                    style={{
                      fontFamily: 'var(--mono)',
                      fontSize: '11px',
                      color: 'var(--text-dim)',
                      border: '1px solid var(--border)',
                      padding: '3px 8px',
                      borderRadius: '4px',
                      background: 'var(--bg-panel-2)'
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Open Source Section */}
        <div className="proj-subhead" style={{
          fontFamily: 'var(--mono)',
          fontSize: '12px',
          color: 'var(--text-dim)',
          letterSpacing: '0.06em',
          margin: '44px 0 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <FolderGit2 size={14} color="var(--amber)" /> PERSONAL & OPEN SOURCE REPOSITORIES
          <span style={{ flex: 1, height: '1px', background: 'var(--border)' }}></span>
        </div>

        <div className="repo-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          {openSourceRepos.map((repo, idx) => (
            <a
              key={idx}
              className="repo"
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: 'var(--mono)',
                fontSize: '12.5px',
                color: 'var(--text-muted)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                padding: '12px 16px',
                background: 'var(--bg-panel)',
                display: 'flex',
                alignItems: 'center',
                justify: 'space-between',
                gap: '10px'
              }}
            >
              <span>{repo.title}</span>
              <ExternalLink size={14} className="arrow" style={{ color: 'var(--text-dim)' }} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
