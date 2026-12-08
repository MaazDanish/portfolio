import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X, FolderGit2 } from 'lucide-react';
import { featuredProjects, compactProjects, openSourceRepos } from '../data/projects';
import ProjectModal from './ProjectModal';

const categories = ['All', 'Payroll & HRMS', 'ERP & Inventory', 'Healthcare', 'SaaS & Apps', 'Freelance & Open Source'];

export default function Projects({ activeTechFilter, onClearTechFilter }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState(null);

  const filteredCompact = useMemo(() => {
    return compactProjects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;

      const matchesTech =
        !activeTechFilter ||
        activeTechFilter.length === 0 ||
        project.stack.some((t) => activeTechFilter.includes(t));

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.stack.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesTech && matchesSearch;
    });
  }, [selectedCategory, searchQuery, activeTechFilter]);

  return (
    <section id="projects" className="section reveal">
      <div className="wrap">
        <div className="section-header">
          <span className="section-kicker">// 03. PROJECTS</span>
          <h2 className="section-title">Featured Case Studies &amp; Production Systems</h2>
          <p className="section-subtitle">
            NDA-safe summaries of production backends. Click any project to inspect the architecture, challenge, and results.
          </p>
        </div>

        {/* Featured 3 Large Cards */}
        <div className="featured-grid">
          {featuredProjects.map((project) => (
            <article key={project.id} className="featured-card">
              <div className="card-top">
                <span className={`badge badge-${project.badgeType}`}>{project.badge}</span>
                <button
                  type="button"
                  className="case-study-btn"
                  onClick={() => setActiveProject(project)}
                >
                  Case study <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </div>

              <h3 className="featured-title">{project.title}</h3>
              <p className="featured-problem">{project.oneLineProblem}</p>

              <div className="featured-meta">
                <div>
                  <span className="meta-label">Role</span>
                  <p className="meta-value">{project.role}</p>
                </div>
                <div>
                  <span className="meta-label">Result</span>
                  <p className="meta-value meta-result">{project.measurableResult}</p>
                </div>
              </div>

              <div className="chip-row">
                {project.stack.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Compact Grid Controls */}
        <div className="projects-controls">
          <div className="filter-pills" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-box">
            <Search size={16} className="search-icon" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or stack..."
              aria-label="Search projects or tech stack"
            />
          </div>
        </div>

        {activeTechFilter && activeTechFilter.length > 0 && (
          <div className="active-tech-banner">
            <span>
              Filtered by skill group: <strong>{activeTechFilter.join(', ')}</strong>
            </span>
            <button type="button" className="clear-filter-btn" onClick={onClearTechFilter}>
              <X size={14} aria-hidden="true" /> Clear
            </button>
          </div>
        )}

        {/* Compact Grid */}
        <div className="compact-grid">
          {filteredCompact.length > 0 ? (
            filteredCompact.map((project) => (
              <article key={project.id} className="compact-card">
                <div className="card-top">
                  <span className={`badge badge-${project.badgeType}`}>{project.badge}</span>
                  <button
                    type="button"
                    className="case-study-btn"
                    onClick={() => setActiveProject(project)}
                  >
                    Details <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                </div>
                <h3 className="compact-title">{project.title}</h3>
                <p className="compact-desc">{project.description}</p>
                <div className="chip-row">
                  {project.stack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))
          ) : (
            <div className="empty-state">
              <p>No compact projects match your current filter.</p>
            </div>
          )}
        </div>

        {/* Open Source Repos */}
        <div className="repos-strip">
          <div className="repos-header">
            <FolderGit2 size={18} aria-hidden="true" />
            <span>Open Source &amp; GitHub</span>
          </div>
          <div className="repos-links">
            {openSourceRepos.map((repo) => (
              <a
                key={repo.title}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="repo-pill"
              >
                {repo.title} <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
