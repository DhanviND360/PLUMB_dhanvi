import React from 'react';

interface PlumbLogoProps {
  color?: string;
  size?: number;
}

export const PlumbLogo: React.FC<PlumbLogoProps> = ({
  color = '#0A0A0B',
  size = 18,
}) => {
  const height = Math.round((size / 18) * 20);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 18 20"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="9" cy="2.6" r="1.4" stroke={color} strokeWidth="1.5" />
      <line x1="9" y1="4.1" x2="9" y2="10.2" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M9 10L13 14.2L9 18.6L5 14.2L9 10Z" fill={color} />
    </svg>
  );
};
