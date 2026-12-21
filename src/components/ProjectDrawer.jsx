import React, { useEffect, useRef } from 'react';
import BrowserFrame from './BrowserFrame';
import Icon from './Icon';

export default function ProjectDrawer({ project, onClose, disabledEscape }) {
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    previousFocusRef.current = document.activeElement;
    closeButtonRef.current?.focus();

    return () => {
      const target = previousFocusRef.current;
      if (target && typeof target.focus === 'function' && document.contains(target)) {
        target.focus();
      }
    };
  }, [project]);

  useEffect(() => {
    if (!project || disabledEscape) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' || event.code === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, disabledEscape, onClose]);

  if (!project) return null;

  return (
    <div className="drawer-backdrop" role="presentation" onClick={onClose}>
      <aside
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-drawer-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="drawer-header">
          <p className="drawer-kicker">
            <span className="project-index">{project.index}</span>
            <span className="meta-sep">/</span>
            <span>{project.category}</span>
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            className="drawer-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            Close <span className="kbd">Esc</span>
          </button>
        </div>

        <div className="drawer-content">
          <h2 id="project-drawer-title">{project.title}</h2>

          <div className="drawer-links">
            <a
              className="card-link card-link-primary"
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              Live Site <Icon name="arrowUpRight" />
            </a>
            {project.githubUrl && (
              <a
                className="card-link"
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                GitHub <Icon name="arrowUpRight" />
              </a>
            )}
          </div>

          <BrowserFrame
            domain={project.domain}
            image={project.image}
            imageAlt={project.imageAlt}
            viewportBg={project.viewportBg}
            eager
            variant="drawer"
          />

          <dl className="project-specs">
            <div>
              <dt>Problem</dt>
              <dd>{project.problem}</dd>
            </div>
            <div>
              <dt>What I Built</dt>
              <dd>{project.built}</dd>
            </div>
          </dl>

          {project.highlights?.length > 0 && (
            <section className="drawer-section" aria-labelledby="drawer-highlights-heading">
              <p id="drawer-highlights-heading" className="section-kicker">
                Engineering Highlights
              </p>
              <ol className="drawer-highlights">
                {project.highlights.map((item, idx) => (
                  <li key={item}>
                    <span className="highlight-num">0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section className="drawer-section" aria-labelledby="drawer-stack-heading">
            <p id="drawer-stack-heading" className="section-kicker">
              Tech Stack
            </p>
            <p className="drawer-stack-line">{project.stack.join(', ')}</p>
          </section>
        </div>
      </aside>
    </div>
  );
}
