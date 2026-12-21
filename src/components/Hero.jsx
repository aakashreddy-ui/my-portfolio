import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import {
  email,
  githubUrl,
  heroEyebrow,
  heroHeadline,
  heroSubtext,
  linkedinUrl,
  resumeUrl,
} from '../data/portfolioData';
import { copyToClipboard } from '../utils/clipboard';

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(email);
    if (!ok) return;
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="hero" id="top">
      <div className="container">
        <p className="hero-eyebrow">{heroEyebrow}</p>
        <h1>{heroHeadline}</h1>
        <p className="hero-lead">{heroSubtext}</p>
        <div className="hero-actions">
          <a className="btn-primary" href="#work">
            Explore Work <Icon name="arrowDown" />
          </a>
          <a className="btn-secondary" href={githubUrl} target="_blank" rel="noreferrer">
            GitHub <Icon name="arrowUpRight" />
          </a>
          <a className="btn-secondary" href={linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn <Icon name="arrowUpRight" />
          </a>
          <button
            type="button"
            className={`btn-secondary ${copied ? 'is-copied' : ''}`}
            onClick={handleCopyEmail}
            aria-live="polite"
          >
            <Icon name={copied ? 'check' : 'copy'} />
            {copied ? 'Copied' : 'Copy Email'}
          </button>
          {resumeUrl && (
            <a className="btn-secondary" href={resumeUrl} target="_blank" rel="noreferrer">
              Resume <Icon name="arrowUpRight" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
