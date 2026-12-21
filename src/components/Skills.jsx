import React from 'react';
import { stackIndex } from '../data/portfolioData';

export default function Skills() {
  return (
    <section className="section" id="stack">
      <div className="container">
        <header className="section-header">
          <p className="section-kicker">03 / Stack</p>
          <h2>Technical Stack</h2>
        </header>

        <div className="surface-panel">
          <dl className="stack-index">
            {stackIndex.map((row) => (
              <div className="stack-row" key={row.group}>
                <dt>{row.group}</dt>
                <dd>{row.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
