import React, { useRef, useMemo } from 'react';

export function Marquee({
  className = '',
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  style = {},
}) {
  const marqueeRef = useRef(null);

  const containerStyle = {
    display: 'flex',
    overflow: style.overflow || 'hidden',
    padding: '8px',
    gap: 'var(--gap, 1rem)',
    flexDirection: vertical ? 'column' : 'row',
    ...style,
  };

  const innerStyle = {
    display: 'flex',
    flexShrink: 0,
    justifyContent: 'space-around',
    gap: 'var(--gap, 1rem)',
    flexDirection: vertical ? 'column' : 'row',
    animation: vertical
      ? `marquee-vertical var(--duration, 40s) linear infinite`
      : `marquee-horizontal var(--duration, 40s) linear infinite`,
    animationDirection: reverse ? 'reverse' : 'normal',
  };

  return (
    <div
      ref={marqueeRef}
      className={`marquee-container ${pauseOnHover ? 'marquee-pause-hover' : ''} ${className}`}
      style={containerStyle}
    >
      {Array.from({ length: repeat }, (_, i) => (
        <div key={i} className="marquee-inner" style={innerStyle}>
          {children}
        </div>
      ))}
    </div>
  );
}
