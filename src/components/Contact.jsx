import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { profileData } from '../data/experience';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    _gotcha: '' // honeypot
  });
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot check
    if (formData._gotcha) {
      setStatus({ type: 'success', message: 'Message sent! Thank you.' });
      return;
    }

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ type: 'error', message: 'Please fill in your name, email, and message.' });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    if (!endpoint) {
      setStatus({
        type: 'error',
        message: 'Contact form endpoint is not configured (missing VITE_FORMSPREE_ENDPOINT). Please email me directly.'
      });
      return;
    }

    setStatus({ type: 'loading', message: 'Sending message...' });

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || 'Portfolio Inquiry',
          message: formData.message
        })
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      setStatus({
        type: 'success',
        message: 'Thanks for reaching out! I will get back to you shortly.'
      });
      setFormData({ name: '', email: '', subject: '', message: '', _gotcha: '' });
    } catch {
      setStatus({
        type: 'error',
        message: 'Something went wrong while sending. Please email me directly at ' + profileData.email
      });
    }
  };

  return (
    <section id="contact" className="section reveal">
      <div className="wrap">
        <div className="section-header">
          <span className="section-kicker">// 04. CONTACT</span>
          <h2 className="section-title">Let&apos;s Build Something Reliable</h2>
          <p className="section-subtitle">
            Open to backend / full-stack roles and architecture consulting.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-info-card">
              <Mail size={18} className="contact-icon" aria-hidden="true" />
              <div>
                <span className="meta-label">Email</span>
                <a href={`mailto:${profileData.email}`} className="contact-link">
                  {profileData.email}
                </a>
              </div>
            </div>

            <div className="contact-info-card">
              <MapPin size={18} className="contact-icon" aria-hidden="true" />
              <div>
                <span className="meta-label">Location</span>
                <p className="contact-text">{profileData.location}</p>
              </div>
            </div>

            <a
              href={profileData.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="contact-info-card"
              aria-label="Chat on WhatsApp"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="contact-icon" aria-hidden="true">
                <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.641-3.094-1.328-5.109-4.453-5.266-4.656-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.531-.156.188-.328.406-.469.547-.156.156-.313.328-.141.641.172.313.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.438 1.5.313.156.5.125.688-.078.188-.203.797-.922 1.016-1.234.219-.313.422-.266.719-.156.297.109 1.875.891 2.188 1.047.313.156.531.234.609.359.078.125.078.734-.172 1.438z" />
              </svg>
              <div>
                <span className="meta-label">WhatsApp</span>
                <p className="contact-text">{profileData.phone}</p>
              </div>
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {/* Honeypot field */}
            <input
              type="text"
              name="_gotcha"
              value={formData._gotcha}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="honeypot-field"
              aria-hidden="true"
            />

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-name">Name *</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email *</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Backend role / Project inquiry"
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message *</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or role..."
              />
            </div>

            {status.type !== 'idle' && (
              <div
                className={`form-status form-status-${status.type}`}
                role={status.type === 'error' ? 'alert' : 'status'}
              >
                {status.type === 'loading' && <Loader2 size={16} className="spin" aria-hidden="true" />}
                {status.type === 'success' && <CheckCircle2 size={16} aria-hidden="true" />}
                {status.type === 'error' && <AlertCircle size={16} aria-hidden="true" />}
                <span>{status.message}</span>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              disabled={status.type === 'loading'}
            >
              {status.type === 'loading' ? 'Sending...' : 'Send Message'}
              <Send size={15} aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
