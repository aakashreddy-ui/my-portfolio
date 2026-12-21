import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { email, emailUrl, githubUrl, linkedinUrl, whatsappUrl } from '../data/portfolioData';
import { copyToClipboard } from '../utils/clipboard';

const contactRows = [
  { label: 'Email', value: email, href: emailUrl, external: false },
  { label: 'GitHub', value: 'github.com/aakashreddy-ui', href: githubUrl, external: true },
  { label: 'LinkedIn', value: 'linkedin.com/in/aakash-reddy', href: linkedinUrl, external: true },
  { label: 'WhatsApp', value: 'Start a chat', href: whatsappUrl, external: true },
];

export default function Contact() {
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
    <section className="section" id="contact">
      <div className="container">
        <div className="contact-panel">
          <div className="contact-intro">
            <p className="section-kicker">04 / Contact</p>
            <h2>Let&apos;s build something together.</h2>
            <p>
              Open to full-stack developer roles in Hyderabad or remote, and direct web development work.
            </p>
            <div className="contact-cta-row">
              <button
                type="button"
                className={`btn-primary ${copied ? 'is-copied' : ''}`}
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                aria-live="polite"
              >
                <Icon name={copied ? 'check' : 'copy'} />
                {copied ? 'Copied' : 'Copy Email'}
              </button>
            </div>
          </div>

          <ul className="contact-links">
            {contactRows.map((row) => (
              <li key={row.label}>
                <a
                  href={row.href}
                  target={row.external ? '_blank' : undefined}
                  rel={row.external ? 'noreferrer' : undefined}
                >
                  <span className="contact-label">{row.label}</span>
                  <span className="contact-value">
                    {row.value} <Icon name="arrowUpRight" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
