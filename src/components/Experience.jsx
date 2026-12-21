import React from 'react';
import { experience } from '../data/portfolioData';

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <header className="section-header">
          <p className="section-kicker">02 / Experience</p>
          <h2>Experience</h2>
        </header>

        <div className="surface-panel">
          <div className="experience-list">
            {experience.map((item) => (
              <article className="experience-row" key={`${item.period}-${item.role}`}>
                <div className="experience-meta">
                  <time>{item.period}</time>
                  <span>{item.org}</span>
                </div>
                <div className="experience-body">
                  <h3>{item.role}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
