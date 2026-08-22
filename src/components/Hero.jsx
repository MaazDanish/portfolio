import React, { useState } from 'react';
import { profileData, terminalSnippets } from '../data/portfolioData';
import { ArrowRight, Copy, Check, Terminal as TerminalIcon } from 'lucide-react';

const GithubIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
    <path d="M9 18c-4.51 2-5-2-7-2"></path>
  </svg>
);

const LinkedinIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export const Hero = () => {
  const [activeTab, setActiveTab] = useState('whoami.json');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(terminalSnippets[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="hero" style={{ padding: '88px 0 64px' }}>
      <div className="wrap">
        <div className="eyebrow" style={{
          fontFamily: 'var(--mono)',
          fontSize: '12.5px',
          letterSpacing: '0.06em',
          color: 'var(--teal)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '24px'
        }}>
          <span style={{ width: '24px', height: '1px', background: 'var(--teal)' }}></span>
          {profileData.location} · {profileData.availability}
        </div>

        {/* Interactive Terminal Component */}
        <div className="terminal" style={{
          background: 'var(--bg-panel)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 30px 80px -30px rgba(0, 0, 0, 0.5)',
          marginBottom: '40px'
        }}>
          <div className="terminal-bar" style={{
            display: 'flex',
            alignItems: 'center',
            justify: 'space-between',
            padding: '12px 18px',
            background: 'var(--bg-panel-2)',
            borderBottom: '1px solid var(--border)',
            fontFamily: 'var(--mono)',
            fontSize: '12px',
            color: 'var(--text-dim)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f56' }}></div>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ffbd2e' }}></div>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27c93f' }}></div>
              
              <div style={{ display: 'flex', gap: '8px', marginLeft: '12px' }}>
                {Object.keys(terminalSnippets).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{
                      background: activeTab === tab ? 'var(--bg-panel)' : 'transparent',
                      color: activeTab === tab ? 'var(--text)' : 'var(--text-dim)',
                      border: activeTab === tab ? '1px solid var(--border)' : '1px solid transparent',
                      borderRadius: '4px',
                      padding: '2px 8px',
                      fontSize: '11px',
                      cursor: 'pointer',
                      fontFamily: 'var(--mono)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <TerminalIcon size={11} /> {tab}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleCopy}
              aria-label="Copy terminal content"
              style={{
                background: 'transparent',
                border: 'none',
                color: copied ? 'var(--teal)' : 'var(--text-dim)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '11px',
                fontFamily: 'var(--mono)'
              }}
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="terminal-body" style={{ padding: '22px 24px', fontFamily: 'var(--mono)', fontSize: '13.5px' }}>
            <div className="req" style={{ color: 'var(--text-muted)' }}>
              <span style={{ color: 'var(--teal)', fontWeight: 600 }}>GET</span> <span style={{ color: 'var(--text)' }}>/developers/maaz-danish</span>
            </div>
            
            <pre className="json" style={{
              marginTop: '16px',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              color: 'var(--amber)',
              background: 'rgba(0,0,0,0.15)',
              padding: '14px',
              borderRadius: '6px',
              border: '1px solid var(--border)'
            }}>
              <code>{terminalSnippets[activeTab]}</code>
            </pre>

            <div className="status" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontFamily: 'var(--mono)',
              fontSize: '11.5px',
              color: 'var(--teal)',
              background: 'var(--teal-dim)',
              border: '1px solid rgba(79,209,197,0.3)',
              padding: '4px 10px',
              borderRadius: '20px',
              marginTop: '16px'
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--teal)' }}></span>
              200 OK · open to work
            </div>
          </div>
        </div>

        {/* Hero Title & Bio */}
        <h1 className="name" style={{
          fontFamily: 'var(--display)',
          fontWeight: 700,
          fontSize: 'clamp(40px, 6.5vw, 72px)',
          lineHeight: 1.02,
          letterSpacing: '-0.02em',
          marginBottom: '10px'
        }}>
          {profileData.name}
        </h1>
        
        <div className="role" style={{
          fontFamily: 'var(--display)',
          fontWeight: 600,
          fontSize: 'clamp(18px, 2.4vw, 24px)',
          color: 'var(--amber)',
          marginBottom: '18px'
        }}>
          {profileData.title}
        </div>

        <p className="hero-desc" style={{
          maxWidth: '660px',
          color: 'var(--text-muted)',
          fontSize: '16.5px',
          marginBottom: '32px',
          lineHeight: 1.65
        }}>
          I build and scale REST APIs, optimize databases under real production load, and ship interfaces that hold up at 6,000+ concurrent users. Two years turning HRMS, healthcare, and research platforms from slow and manual into fast and automated.
        </p>

        <div className="cta-row" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
          <a className="btn btn-primary" href={`mailto:${profileData.email}`}>
            Get in touch <ArrowRight size={15} />
          </a>
          <a className="btn btn-ghost" href={profileData.github} target="_blank" rel="noopener noreferrer">
            <GithubIcon size={15} /> View GitHub
          </a>
          <a className="btn btn-ghost" href={profileData.linkedin} target="_blank" rel="noopener noreferrer">
            <LinkedinIcon size={15} /> LinkedIn
          </a>
        </div>
      </div>
    </header>
  );
};
