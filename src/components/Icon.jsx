import React from 'react';

const paths = {
  arrowDown: 'M12 5v14M6 13l6 6 6-6',
  arrowUpRight: 'M7 17L17 7M9 7h8v8',
  arrowRight: 'M5 12h14M13 6l6 6-6 6',
  arrowUp: 'M12 19V5M6 11l6-6 6 6',
  close: 'M6 6l12 12M18 6L6 18',
  copy: 'M9 9h11v11H9z M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
  check: 'M5 13l4 4L19 7',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M20 20l-3.5-3.5',
  arrow: 'M5 12h14M13 5l7 7-7 7',
  mail: 'M4 6h16v12H4z M4 7l8 6 8-6',
  code: 'M9 18l-6-6 6-6M15 6l6 6-6 6',
  link: 'M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1-1',
};

export default function Icon({ name }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="icon">
      <path d={paths[name]} />
    </svg>
  );
}
