import React from 'react';

interface PrismLogoProps {
  size?: number;
  className?: string;
}

export default function PrismLogo({ size = 28, className }: PrismLogoProps) {
  const uid = React.useId().replace(/:/g, '');
  const bgId = `agp-bg-${uid}`;
  const rimId = `agp-rim-${uid}`;
  const archId = `agp-arch-${uid}`;
  const starId = `agp-star-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 256 256"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={bgId} cx="50%" cy="18%" r="82%">
          <stop offset="0%" stopColor="var(--raise)" />
          <stop offset="100%" stopColor="var(--ground)" />
        </radialGradient>
        <linearGradient id={rimId} x1="16" y1="8" x2="240" y2="248" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--border-strong)" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={archId} x1="56" y1="196" x2="200" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--accent-hi)" />
          <stop offset="55%" stopColor="var(--accent)" />
          <stop offset="100%" stopColor="var(--accent-hi)" />
        </linearGradient>
        <linearGradient id={starId} x1="108" y1="146" x2="148" y2="194" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--on-accent)" />
          <stop offset="100%" stopColor="var(--accent-hi)" />
        </linearGradient>
      </defs>

      <rect x="8" y="8" width="240" height="240" rx="56" fill={`url(#${bgId})`} />
      <rect
        x="8.75"
        y="8.75"
        width="238.5"
        height="238.5"
        rx="55.25"
        stroke={`url(#${rimId})`}
        strokeWidth="2"
      />

      <path
        d="M 128 42 C 150 42, 166 64, 178 106 C 188 140, 200 168, 214 186 C 220 194, 216 204, 205 204 C 194 204, 184 192, 171 172 C 158 152, 145 130, 128 130 C 111 130, 98 152, 85 172 C 72 192, 62 204, 51 204 C 40 204, 36 194, 42 186 C 56 168, 68 140, 78 106 C 90 64, 106 42, 128 42 Z"
        fill={`url(#${archId})`}
      />

      <path
        d="M 128 148 C 130.5 165, 138 173.5, 156 176 C 138 178.5, 130.5 187, 128 204 C 125.5 187, 118 178.5, 100 176 C 118 173.5, 125.5 165, 128 148 Z"
        fill={`url(#${starId})`}
      />
    </svg>
  );
}
