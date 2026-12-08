import React, { useEffect, useState } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { profileData, terminalSnippets } from '../data/experience';

function StatCounter({ stat }) {
  const [count, setCount] = useState(() => {
    if (stat.isText) return 0;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return stat.value;
    }
    return 0;
  });

  useEffect(() => {
    if (stat.isText) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      return undefined;
    }

    const duration = 900;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * stat.value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [stat]);

  return (
    <div className="stat-card">
      <div className="stat-value">
        {stat.isText ? stat.display : `${count.toLocaleString()}${stat.suffix || ''}`}
      </div>
      <div className="stat-label">{stat.label}</div>
    </div>
  );
}

export default function Hero() {
  const [activeTab, setActiveTab] = useState('whoami.json');

  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-content">
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{profileData.availability}</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="hero-name">{profileData.name}</span>.
            <br />I engineer reliable Node.js backends.
          </h1>

          <p className="hero-subtitle">
            {profileData.title}. Designing REST APIs, database schemas, auth flows, and background jobs that scale under real production load.
          </p>

          <div className="hero-stats" aria-label="Key career metrics">
            {profileData.stats.map((stat) => (
              <StatCounter key={stat.id} stat={stat} />
            ))}
          </div>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Get in touch <ArrowRight size={15} aria-hidden="true" />
            </a>
            <a href={profileData.resumeUrl} download className="btn btn-ghost">
              <Download size={15} aria-hidden="true" /> Download Resume (PDF)
            </a>
            <a
              href={profileData.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
            <a
              href={profileData.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
              aria-label="Chat on WhatsApp"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.641-3.094-1.328-5.109-4.453-5.266-4.656-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.531-.156.188-.328.406-.469.547-.156.156-.313.328-.141.641.172.313.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.438 1.5.313.156.5.125.688-.078.188-.203.797-.922 1.016-1.234.219-.313.422-.266.719-.156.297.109 1.875.891 2.188 1.047.313.156.531.234.609.359.078.125.078.734-.172 1.438z" />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>

        <div className="terminal-card" aria-label="Developer API response card">
          <div className="terminal-bar">
            <div className="terminal-dots" aria-hidden="true">
              <span className="dot dot-red" />
              <span className="dot dot-amber" />
              <span className="dot dot-teal" />
            </div>
            <div className="terminal-tabs" role="tablist" aria-label="Terminal snippets">
              {Object.keys(terminalSnippets).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  className={`terminal-tab ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <pre className="terminal-body">
            <code>{terminalSnippets[activeTab]}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
