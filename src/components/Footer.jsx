import React from 'react';
import { profileData } from '../data/experience';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p className="footer-copy">
          <span className="footer-prompt">$</span> {profileData.name} · Node.js Backend &amp; Full Stack Developer · © {year}
        </p>
        <div className="footer-links">
          <a href={profileData.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profileData.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={profileData.whatsapp} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href={`mailto:${profileData.email}`}>Email</a>
        </div>
      </div>
    </footer>
  );
}
