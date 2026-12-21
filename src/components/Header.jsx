import React, { useEffect, useRef, useState } from 'react';
import { navItems } from '../data/portfolioData';

const desktopNavItems = navItems.filter((item) => item.href !== '#contact');

function BrandMonogram() {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="16"
      viewBox="0 0 24 16"
      fill="none"
      className="brand-svg"
    >
      <path
        d="M2 14L6.2 2L10.4 14M3.5 10H8.9"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 14V2H18.4C20.2 2 21.4 3.1 21.4 4.9C21.4 6.6 20.3 7.7 18.6 7.8L21.6 14M14 7.8H18.3"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Header({ onOpenCommand }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const headerRef = useRef(null);
  const toggleButtonRef = useRef(null);

  useEffect(() => {
    const sections = ['work', 'experience', 'stack', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const handleScroll = () => {
      if (window.scrollY < 160) setActiveSection('');
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.2, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' || event.code === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [menuOpen]);

  const handleOpenCommand = () => {
    setMenuOpen(false);
    onOpenCommand();
  };

  return (
    <header ref={headerRef} className="site-header">
      <div className="nav-pill">
        <a
          href="#top"
          className="brand-mark"
          aria-label="Aakash Reddy — Home"
          onClick={() => setMenuOpen(false)}
        >
          <BrandMonogram />
        </a>

        <nav aria-label="Primary navigation" className="desktop-nav">
          {desktopNavItems.map((item) => {
            const id = item.href.slice(1);
            return (
              <a
                href={item.href}
                key={item.href}
                className={activeSection === id ? 'is-active' : undefined}
                aria-current={activeSection === id ? 'location' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="pill-actions">
          <button
            type="button"
            className="cmd-trigger"
            aria-label="Open command menu (Command+K)"
            onClick={handleOpenCommand}
          >
            ⌘K
          </button>

          <a
            href="#contact"
            className="nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            Get in touch
          </a>

          <button
            ref={toggleButtonRef}
            type="button"
            className={`menu-toggle ${menuOpen ? 'open' : ''}`}
            aria-label="Toggle navigation menu"
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`mobile-nav-panel ${menuOpen ? 'open' : ''}`}
        inert={!menuOpen}
        aria-hidden={!menuOpen}
      >
        {navItems.map((item) => (
          <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
