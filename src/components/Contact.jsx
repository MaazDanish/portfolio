import React, { useState } from 'react';
import { profileData } from '../data/portfolioData';
import { Mail, Phone, Send, Check } from 'lucide-react';

const GithubIcon = ({ size = 15, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
    <path d="M9 18c-4.51 2-5-2-7-2"></path>
  </svg>
);

const LinkedinIcon = ({ size = 15, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');

    const recipient = import.meta.env.VITE_APP_MAIL || import.meta.env.APP_MAIL || profileData.email || 'dk599318@gmail.com';

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Portfolio Enquiry from ${formData.name}`,
          _replyto: formData.email,
          _template: 'table'
        })
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok || data.success === 'true') {
        setSent(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSent(false), 5000);
      } else {
        throw new Error(data.message || 'Email dispatch failed');
      }
    } catch (err) {
      console.warn('FormSubmit AJAX dispatch failed or blocked, opening mailto fallback:', err);
      const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(`Enquiry from ${formData.name}`)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
      window.location.href = mailtoUrl;
      setSent(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSent(false), 5000);
    } finally {
      setSending(false);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <footer id="contact" style={{ padding: '80px 0 60px' }}>
      <div className="wrap">
        <div className="contact-panel" style={{
          background: 'var(--bg-panel)',
          border: '1px solid var(--border)',
          borderRadius: '14px',
          padding: '44px',
          fontFamily: 'var(--mono)',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)'
        }}>
          <div className="prompt" style={{ color: 'var(--text-dim)', fontSize: '13.5px', marginBottom: '18px' }}>
            <span className="arrow" style={{ color: 'var(--teal)' }}>$</span> open --channel=direct
          </div>

          <h2 className="contact-title" style={{
            fontFamily: 'var(--display)',
            fontSize: 'clamp(26px, 3.5vw, 38px)',
            fontWeight: 700,
            marginBottom: '28px',
            color: 'var(--text)'
          }}>
            Let's build something that scales.
          </h2>

          {/* Quick Links */}
          <div className="contact-links" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginBottom: '36px' }}>
            <button
              onClick={handleCopyEmail}
              className="clink"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '13px',
                color: 'var(--text)',
                border: '1px solid var(--border)',
                padding: '11px 18px',
                borderRadius: '8px',
                background: 'var(--bg-panel-2)',
                cursor: 'pointer',
                fontFamily: 'var(--mono)'
              }}
            >
              <Mail size={15} color="var(--amber)" />
              {copiedEmail ? 'Email Copied!' : profileData.email}
              {copiedEmail && <Check size={14} color="var(--teal)" />}
            </button>

            <a
              className="clink"
              href={`tel:${profileData.phone}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '13px',
                color: 'var(--text)',
                border: '1px solid var(--border)',
                padding: '11px 18px',
                borderRadius: '8px',
                background: 'var(--bg-panel-2)'
              }}
            >
              <Phone size={15} color="var(--teal)" /> {profileData.phone}
            </a>

            <a
              className="clink"
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '13px',
                color: 'var(--text)',
                border: '1px solid var(--border)',
                padding: '11px 18px',
                borderRadius: '8px',
                background: 'var(--bg-panel-2)'
              }}
            >
              <LinkedinIcon size={15} color="var(--amber)" /> LinkedIn
            </a>

            <a
              className="clink"
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '13px',
                color: 'var(--text)',
                border: '1px solid var(--border)',
                padding: '11px 18px',
                borderRadius: '8px',
                background: 'var(--bg-panel-2)'
              }}
            >
              <GithubIcon size={15} color="var(--teal)" /> GitHub
            </a>
          </div>

          {/* Quick Message Form */}
          <form onSubmit={handleSubmit} style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            borderTop: '1px solid var(--border)',
            paddingTop: '24px'
          }}>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '4px' }}>
              Send a quick ping:
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
              <input
                type="text"
                required
                placeholder="Your Name"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                style={{
                  background: 'var(--bg-panel-2)',
                  border: '1px solid var(--border)',
                  borderRadius: '6px',
                  padding: '10px 14px',
                  color: 'var(--text)',
                  fontSize: '13px',
                  fontFamily: 'var(--mono)'
                }}
              />
              <input
                type="email"
                required
                placeholder="Your Email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                style={{
                  background: 'var(--bg-panel-2)',
                  border: '1px solid var(--border)',
                  borderRadius: '6px',
                  padding: '10px 14px',
                  color: 'var(--text)',
                  fontSize: '13px',
                  fontFamily: 'var(--mono)'
                }}
              />
            </div>

            <textarea
              required
              rows={3}
              placeholder="Tell me about your project or opportunity..."
              value={formData.message}
              onChange={e => setFormData({ ...formData, message: e.target.value })}
              style={{
                background: 'var(--bg-panel-2)',
                border: '1px solid var(--border)',
                borderRadius: '6px',
                padding: '10px 14px',
                color: 'var(--text)',
                fontSize: '13px',
                fontFamily: 'var(--mono)',
                resize: 'vertical'
              }}
            />

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
              <button
                type="submit"
                disabled={sending}
                className="btn btn-primary"
                style={{
                  width: 'fit-content',
                  opacity: sending ? 0.7 : 1,
                  cursor: sending ? 'not-allowed' : 'pointer'
                }}
              >
                {sending ? (
                  <>Sending Mail...</>
                ) : sent ? (
                  <>Enquiry Sent <Check size={14} /></>
                ) : (
                  <>Send Message <Send size={14} /></>
                )}
              </button>

              {sent && (
                <span style={{ fontSize: '12px', color: 'var(--teal)', fontFamily: 'var(--mono)' }}>
                  ✓ Enquiry sent to {import.meta.env.VITE_APP_MAIL || profileData.email}!
                </span>
              )}
            </div>
          </form>
        </div>

        {/* Footer Credits */}
        <div className="foot-note" style={{ marginTop: '50px', textAlign: 'center', color: 'var(--text-dim)', fontFamily: 'var(--mono)', fontSize: '12px' }}>
          © 2026 Maaz Danish · Built with React & Vite · Scalable & Purpose-Built
        </div>
      </div>
    </footer>
  );
};
