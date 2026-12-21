import React from 'react';
import BrowserFrame from './BrowserFrame';
import Icon from './Icon';
import { experiments, featuredProjects } from '../data/portfolioData';

function handleCardPointerMove(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

function ProjectActions({ project, detailLabel, onSelect }) {
  return (
    <div className="showcase-actions">
      <a
        className="card-link card-link-primary"
        href={project.liveUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`${project.title} live site`}
      >
        Live Site <Icon name="arrowUpRight" />
      </a>
      {project.githubUrl && (
        <a
          className="card-link"
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.title} GitHub repository`}
        >
          GitHub <Icon name="arrowUpRight" />
        </a>
      )}
      <button
        type="button"
        className="showcase-detail-btn"
        onClick={() => onSelect(project)}
        aria-haspopup="dialog"
      >
        {detailLabel} <Icon name="arrowRight" />
      </button>
    </div>
  );
}

export default function Projects({ onSelectProject }) {
  const [leadProject, ...secondaryProjects] = featuredProjects;
  const gridProjects = secondaryProjects.slice(0, 2);
  const wideProject = secondaryProjects[2];

  return (
    <section className="section" id="work">
      <div className="container">
        <header className="section-header">
          <p className="section-kicker">01 / Selected Work</p>
          <h2>Selected Work</h2>
        </header>

        <div className="showcase-stack-layout">
          {leadProject && (
            <article
              className="showcase-card showcase-lead"
              id={leadProject.id}
              onPointerMove={handleCardPointerMove}
            >
              <div className="browser-stage">
                <button
                  type="button"
                  className="showcase-media-btn"
                  onClick={() => onSelectProject(leadProject)}
                  aria-haspopup="dialog"
                  aria-label={`Open ${leadProject.title} case study`}
                >
                  <BrowserFrame
                    domain={leadProject.domain}
                    image={leadProject.image}
                    imageAlt={leadProject.imageAlt}
                    viewportBg={leadProject.viewportBg}
                    eager
                    variant="lead"
                  />
                </button>
              </div>

              <div className="showcase-body showcase-lead-body">
                <div className="showcase-lead-info">
                  <p className="showcase-meta">
                    <span className="project-index">{leadProject.index}</span>
                    <span className="meta-sep">·</span>
                    <span>{leadProject.category} · Lead Project</span>
                  </p>
                  <h3>
                    <button
                      type="button"
                      className="project-title-btn"
                      onClick={() => onSelectProject(leadProject)}
                      aria-haspopup="dialog"
                    >
                      {leadProject.title}
                    </button>
                  </h3>
                  <p className="showcase-summary">{leadProject.summary}</p>
                </div>

                <div className="showcase-lead-meta">
                  <p className="showcase-stack">{leadProject.stack.join(', ')}</p>
                  <ProjectActions
                    project={leadProject}
                    detailLabel="Case Study"
                    onSelect={onSelectProject}
                  />
                </div>
              </div>
            </article>
          )}

          <div className="showcase-grid">
            {gridProjects.map((project) => (
              <article
                className="showcase-card showcase-grid-card"
                id={project.id}
                key={project.id}
                onPointerMove={handleCardPointerMove}
              >
                <div className="browser-stage">
                  <button
                    type="button"
                    className="showcase-media-btn"
                    onClick={() => onSelectProject(project)}
                    aria-haspopup="dialog"
                    aria-label={`Inspect ${project.title} project details`}
                  >
                    <BrowserFrame
                      domain={project.domain}
                      image={project.image}
                      imageAlt={project.imageAlt}
                      viewportBg={project.viewportBg}
                      variant="grid"
                    />
                  </button>
                </div>

                <div className="showcase-body">
                  <p className="showcase-meta">
                    <span className="project-index">{project.index}</span>
                    <span className="meta-sep">·</span>
                    <span>{project.category}</span>
                  </p>
                  <h3>
                    <button
                      type="button"
                      className="project-title-btn"
                      onClick={() => onSelectProject(project)}
                      aria-haspopup="dialog"
                    >
                      {project.title}
                    </button>
                  </h3>
                  <p className="showcase-summary">{project.summary}</p>
                  <p className="showcase-stack">{project.stack.join(', ')}</p>
                  <ProjectActions
                    project={project}
                    detailLabel="Details"
                    onSelect={onSelectProject}
                  />
                </div>
              </article>
            ))}
          </div>

          {wideProject && (
            <article
              className="showcase-card showcase-wide"
              id={wideProject.id}
              onPointerMove={handleCardPointerMove}
            >
              <div className="browser-stage browser-stage-wide">
                <button
                  type="button"
                  className="showcase-media-btn"
                  onClick={() => onSelectProject(wideProject)}
                  aria-haspopup="dialog"
                  aria-label={`Inspect ${wideProject.title} project details`}
                >
                  <BrowserFrame
                    domain={wideProject.domain}
                    image={wideProject.image}
                    imageAlt={wideProject.imageAlt}
                    viewportBg={wideProject.viewportBg}
                    variant="wide"
                  />
                </button>
              </div>

              <div className="showcase-body showcase-wide-body">
                <p className="showcase-meta">
                  <span className="project-index">{wideProject.index}</span>
                  <span className="meta-sep">·</span>
                  <span>{wideProject.category}</span>
                </p>
                <h3>
                  <button
                    type="button"
                    className="project-title-btn"
                    onClick={() => onSelectProject(wideProject)}
                    aria-haspopup="dialog"
                  >
                    {wideProject.title}
                  </button>
                </h3>
                <p className="showcase-summary">{wideProject.summary}</p>
                <p className="showcase-stack">{wideProject.stack.join(', ')}</p>
                <ProjectActions
                  project={wideProject}
                  detailLabel="Details"
                  onSelect={onSelectProject}
                />
              </div>
            </article>
          )}
        </div>

        <div className="experiments-block">
          <p className="section-kicker experiments-label">Experiments</p>
          {experiments.map((item) => (
            <article
              className="experiment-card"
              key={item.title}
              onPointerMove={handleCardPointerMove}
            >
              <a
                className="experiment-media-link"
                href={item.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${item.title} live prototype`}
              >
                <BrowserFrame
                  domain={item.domain}
                  image={item.image}
                  imageAlt={item.imageAlt}
                  viewportBg={item.viewportBg}
                  variant="compact"
                />
              </a>
              <div className="experiment-body">
                <h3>{item.title}</h3>
                <p>{item.note}</p>
                <span className="experiment-stack">{item.stack.join(', ')}</span>
              </div>
              <div className="experiment-links">
                <a
                  className="card-link card-link-primary"
                  href={item.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live <Icon name="arrowUpRight" />
                </a>
                {item.githubUrl && (
                  <a
                    className="card-link"
                    href={item.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub <Icon name="arrowUpRight" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
