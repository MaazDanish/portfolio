import React from 'react';
import { ArrowRight, Gauge, Server, Database, ShieldCheck, Clock } from 'lucide-react';
import { performanceWins, howIWork } from '../data/experience';

const workIcons = {
  'api-design': Server,
  indexing: Database,
  auth: ShieldCheck,
  jobs: Clock
};

export default function PerformanceWins() {
  return (
    <section id="engineering" className="section reveal">
      <div className="wrap">
        <div className="section-header">
          <span className="section-kicker">// 02B. ENGINEERING IMPACT</span>
          <h2 className="section-title">Performance Wins &amp; How I Work</h2>
        </div>

        <div className="wins-grid">
          {performanceWins.map((win) => (
            <article key={win.id} className="win-card">
              <div className="win-top">
                <Gauge size={16} className="win-icon" aria-hidden="true" />
                <span className="win-metric">{win.metric}</span>
              </div>
              <div className="win-compare">
                <span className="win-before">{win.before}</span>
                <ArrowRight size={15} className="win-arrow" aria-hidden="true" />
                <span className="win-after">{win.after}</span>
              </div>
              <p className="win-context">{win.context}</p>
            </article>
          ))}
        </div>

        <div className="how-i-work">
          <h3 className="how-title">How I Work</h3>
          <div className="how-grid">
            {howIWork.map((pillar) => {
              const Icon = workIcons[pillar.id] || Server;
              return (
                <article key={pillar.id} className="how-card">
                  <div className="how-card-head">
                    <Icon size={17} className="how-icon" aria-hidden="true" />
                    <h4>{pillar.title}</h4>
                  </div>
                  <p>{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
