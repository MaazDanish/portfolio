import React from 'react';
import { Quote } from 'lucide-react';
import { testimonials } from '../data/experience';

export default function Testimonials() {
  // Hidden until real entries exist in src/data/experience.js
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section id="testimonials" className="section reveal">
      <div className="wrap">
        <div className="section-header">
          <span className="section-kicker">// TESTIMONIALS</span>
          <h2 className="section-title">What Teams Say</h2>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((item) => (
            <blockquote key={item.id} className="testimonial-card">
              <Quote size={18} className="testimonial-quote" aria-hidden="true" />
              <p>{item.quote}</p>
              <footer>
                <strong>{item.author}</strong> · <span>{item.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
