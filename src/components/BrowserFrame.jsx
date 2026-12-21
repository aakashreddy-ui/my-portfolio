import React from 'react';

export default function BrowserFrame({
  domain,
  image,
  imageAlt,
  viewportBg,
  eager = false,
  variant = 'grid',
}) {
  return (
    <div className={`browser-frame browser-frame-${variant}`}>
      <div className="browser-chrome" aria-hidden="true">
        <div className="browser-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="browser-domain">{domain}</span>
        <span className="browser-spacer" />
      </div>
      <div
        className="browser-viewport"
        style={viewportBg ? { backgroundColor: viewportBg } : undefined}
      >
        <img
          src={image}
          alt={imageAlt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>
    </div>
  );
}
