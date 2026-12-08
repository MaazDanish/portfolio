import React, { useEffect, useRef } from 'react';
import { X, Layers, CheckCircle2, Wrench, ShieldAlert, Sparkles } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus the close button on open
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  const { caseStudy } = project;

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        <div className="modal-header">
          <div>
            <span className={`badge badge-${project.badgeType || 'get'}`}>{project.badge}</span>
            <h3 id="modal-project-title" className="modal-title">
              {project.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close case study"
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <h4 className="modal-section-title">
              <ShieldAlert size={16} aria-hidden="true" /> Problem
            </h4>
            <p>{caseStudy.problem}</p>
          </div>

          <div className="modal-section">
            <h4 className="modal-section-title">
              <Wrench size={16} aria-hidden="true" /> My Role
            </h4>
            <p>{caseStudy.role}</p>
          </div>

          <div className="modal-section">
            <h4 className="modal-section-title">
              <Layers size={16} aria-hidden="true" /> Architecture
            </h4>
            <div className="arch-placeholder">
              <span className="arch-label">{caseStudy.architecture.placeholderLabel}</span>
              <code className="arch-flow">{caseStudy.architecture.caption}</code>
            </div>
          </div>

          <div className="modal-grid-2">
            <div className="modal-section">
              <h4 className="modal-section-title">Key Challenge</h4>
              <p>{caseStudy.challenge}</p>
            </div>
            <div className="modal-section">
              <h4 className="modal-section-title">Solution</h4>
              <p>{caseStudy.solution}</p>
            </div>
          </div>

          <div className="modal-section">
            <h4 className="modal-section-title">
              <Sparkles size={16} aria-hidden="true" /> Results
            </h4>
            <ul className="modal-list">
              {caseStudy.results.map((item, idx) => (
                <li key={idx}>
                  <CheckCircle2 size={15} className="modal-check" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h4 className="modal-section-title">Tech Stack</h4>
            <div className="chip-row">
              {caseStudy.techStack.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
