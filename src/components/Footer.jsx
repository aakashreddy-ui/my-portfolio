import React from 'react';
import Icon from './Icon';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© 2026 Aakash Reddy · Hyderabad, India</p>
        <a href="#top" className="footer-top">
          Back to top <Icon name="arrowUp" />
        </a>
      </div>
    </footer>
  );
}
