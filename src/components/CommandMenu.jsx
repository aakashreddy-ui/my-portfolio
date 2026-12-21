import React, { useEffect, useMemo, useRef, useState } from 'react';
import Icon from './Icon';
import {
  email,
  featuredProjects,
  githubUrl,
  linkedinUrl,
  resumeUrl,
} from '../data/portfolioData';
import { copyToClipboard } from '../utils/clipboard';

export default function CommandMenu({ open, onClose, onSelectProject }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [feedback, setFeedback] = useState('');
  const inputRef = useRef(null);
  const previousFocusRef = useRef(null);
  const skipRestoreFocusRef = useRef(false);
  const enterPressedRef = useRef(false);
  const feedbackTimerRef = useRef(null);

  const items = useMemo(() => {
    const sections = [
      { id: 'sec-work', group: 'Sections', label: 'Selected Work', hint: '#work', type: 'section', target: '#work' },
      { id: 'sec-exp', group: 'Sections', label: 'Experience', hint: '#experience', type: 'section', target: '#experience' },
      { id: 'sec-stack', group: 'Sections', label: 'Technical Stack', hint: '#stack', type: 'section', target: '#stack' },
      { id: 'sec-contact', group: 'Sections', label: 'Contact', hint: '#contact', type: 'section', target: '#contact' },
    ];

    const projects = featuredProjects.map((project) => ({
      id: `proj-${project.id}`,
      group: 'Projects',
      label: project.title,
      hint: project.category,
      type: 'project',
      project,
    }));

    const actions = [
      { id: 'act-copy', group: 'Actions', label: 'Copy Email', hint: email, type: 'copy' },
      { id: 'act-gh', group: 'Actions', label: 'Open GitHub', hint: 'github.com/aakashreddy-ui', type: 'link', href: githubUrl },
      { id: 'act-li', group: 'Actions', label: 'Open LinkedIn', hint: 'linkedin.com/in/aakash-reddy', type: 'link', href: linkedinUrl },
    ];

    if (resumeUrl) {
      actions.push({ id: 'act-resume', group: 'Actions', label: 'Open Resume', hint: 'PDF', type: 'link', href: resumeUrl });
    }

    return [...sections, ...projects, ...actions];
  }, []);

  const filteredItems = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(needle) ||
        item.hint.toLowerCase().includes(needle) ||
        item.group.toLowerCase().includes(needle)
    );
  }, [items, query]);

  const groupedItems = useMemo(() => {
    const groups = [];
    let runningIndex = 0;
    for (const groupName of ['Sections', 'Projects', 'Actions']) {
      const groupEntries = filteredItems
        .filter((item) => item.group === groupName)
        .map((item) => ({ ...item, flatIndex: runningIndex++ }));
      if (groupEntries.length > 0) {
        groups.push({ name: groupName, entries: groupEntries });
      }
    }
    return groups;
  }, [filteredItems]);

  useEffect(() => {
    if (!open) return undefined;

    skipRestoreFocusRef.current = false;
    enterPressedRef.current = false;
    previousFocusRef.current = document.activeElement;
    setQuery('');
    setActiveIndex(0);
    setFeedback('');

    const focusTimer = setTimeout(() => {
      inputRef.current?.focus();
    }, 0);

    return () => {
      clearTimeout(focusTimer);
      if (feedbackTimerRef.current) {
        clearTimeout(feedbackTimerRef.current);
        feedbackTimerRef.current = null;
      }
      if (!skipRestoreFocusRef.current) {
        const target = previousFocusRef.current;
        if (target && typeof target.focus === 'function' && document.contains(target)) {
          target.focus();
        }
      }
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex((prev) => {
      if (filteredItems.length === 0) return 0;
      return Math.min(prev, filteredItems.length - 1);
    });
  }, [filteredItems.length]);

  const runItem = async (item) => {
    if (!item) return;

    if (item.type === 'section') {
      onClose();
      const target = document.querySelector(item.target);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.location.hash = item.target;
      }
      return;
    }

    if (item.type === 'project') {
      skipRestoreFocusRef.current = true;
      onSelectProject(item.project);
      return;
    }

    if (item.type === 'copy') {
      const ok = await copyToClipboard(email);
      setFeedback(ok ? 'Copied to clipboard' : 'Could not copy email');
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = setTimeout(() => {
        onClose();
      }, 900);
      return;
    }

    if (item.type === 'link') {
      window.open(item.href, '_blank', 'noopener,noreferrer');
      onClose();
    }
  };

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' || event.code === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }

      if (event.key === 'ArrowDown') {
        if (filteredItems.length === 0) return;
        event.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filteredItems.length);
        return;
      }

      if (event.key === 'ArrowUp') {
        if (filteredItems.length === 0) return;
        event.preventDefault();
        setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
        return;
      }

      if (event.key === 'Enter') {
        if (filteredItems.length === 0) return;
        event.preventDefault();
        event.stopPropagation();
        if (!event.repeat) {
          enterPressedRef.current = true;
        }
      }
    };

    const handleKeyUp = (event) => {
      if (event.key === 'Enter' && enterPressedRef.current) {
        enterPressedRef.current = false;
        if (filteredItems.length === 0) return;
        event.preventDefault();
        event.stopPropagation();
        runItem(filteredItems[activeIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  });

  if (!open) return null;

  return (
    <div className="cmd-backdrop" role="presentation" onClick={onClose}>
      <div
        className="cmd-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="cmd-input-row">
          <Icon name="search" />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
              setFeedback('');
            }}
            placeholder="Jump to section, project, or action..."
            aria-label="Search commands"
            autoComplete="off"
            spellCheck="false"
          />
          <button
            type="button"
            className="cmd-esc-btn"
            onClick={onClose}
            aria-label="Close command menu"
          >
            ESC
          </button>
        </div>

        <div className="cmd-list" role="listbox" aria-label="Available commands">
          {groupedItems.length === 0 ? (
            <p className="cmd-empty">No matching commands for “{query}”.</p>
          ) : (
            groupedItems.map((group) => (
              <div className="cmd-group" key={group.name}>
                <p className="cmd-group-label">{group.name}</p>
                {group.entries.map((entry) => {
                  const isActive = entry.flatIndex === activeIndex;
                  return (
                    <button
                      type="button"
                      key={entry.id}
                      role="option"
                      aria-selected={isActive}
                      className={`cmd-item ${isActive ? 'active' : ''}`}
                      onMouseEnter={() => setActiveIndex(entry.flatIndex)}
                      onClick={() => runItem(entry)}
                    >
                      <span className="cmd-item-label">{entry.label}</span>
                      <span className="cmd-item-hint">{entry.hint}</span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="cmd-footer">
          {feedback ? (
            <span className="cmd-feedback" role="status">
              <Icon name="check" /> {feedback}
            </span>
          ) : (
            <span>↑↓ Navigate · ↵ Select · Esc Close</span>
          )}
        </div>
      </div>
    </div>
  );
}
