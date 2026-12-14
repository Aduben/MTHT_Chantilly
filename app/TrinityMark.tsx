import React from "react";

// Small hand-sketched mark of the Holy Trinity: three identical elders with halos,
// each blessing with the raised right hand and holding the orb with the cross.
// Line art uses currentColor so it follows the header theme; the halos keep a blue-teal gradient.
export default function TrinityMark({ className = "" }: { className?: string }) {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const halo = `th-halo-${uid}`, sketch = `th-sketch-${uid}`, elder = `th-elder-${uid}`;
  return (
    <svg
      className={`trinity-mark ${className}`}
      viewBox="0 0 300 134"
      role="img"
      aria-label="Holy Trinity"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id={halo} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a8fd6" />
          <stop offset="1" stopColor="#35c2b0" />
        </linearGradient>
        <filter id={sketch} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="2.2" />
        </filter>
        <symbol id={elder} viewBox="0 0 100 134" overflow="visible">
          {/* halo */}
          <circle cx="50" cy="35" r="28" stroke={`url(#${halo})`} strokeWidth="2.6" />
          <circle cx="50" cy="35" r="24.5" stroke={`url(#${halo})`} strokeWidth="1" opacity=".55" />
          <g strokeWidth="2.2">
            {/* curly hair */}
            <path d="M33 47c-5-3-5-8-2-11-4-4-2-9 1-11-1-5 3-9 7-9 1-5 7-7 11-5 4-3 10-2 12 2 5-1 9 3 9 8 4 2 5 7 2 10 3 4 2 9-3 11" />
            <path d="M36 30c2-2 2-5 0-6M64 30c-2-2-2-5 0-6M44 18c1 2 4 3 6 2M56 18c-1 2-4 3-6 2" strokeWidth="1.4" />
            {/* face */}
            <path d="M40 31c3-2 6-2 8 0M52 31c2-2 5-2 8 0" strokeWidth="1.6" />
            <path d="M42 35.5c1.5-1.2 3.5-1.2 5 0-1.5 1.2-3.5 1.2-5 0ZM53 35.5c1.5-1.2 3.5-1.2 5 0-1.5 1.2-3.5 1.2-5 0Z" strokeWidth="1.5" />
            <path d="M50 33v9l-2 2M44 47c3-2 9-2 12 0" strokeWidth="1.6" />
            {/* long beard */}
            <path d="M39 42c0 16 5 27 11 33 6-6 11-17 11-33" />
            <path d="M45 52c0 8 1 14 2 18M50 50v22M55 52c0 8-1 14-2 18" strokeWidth="1.3" />
            {/* robe and collar */}
            <path d="M18 132V96c0-14 8-22 21-26l11 6 11-6c13 4 21 12 21 26v36" />
            <path d="M39 70l11 22 11-22" strokeWidth="1.8" />
            <path d="M18 114c22-6 42-6 64 0" strokeWidth="1.8" />
            <path d="M30 116v16M70 116v16" strokeWidth="1.4" />
            {/* raised blessing hand */}
            <path d="M23 106c-4-8-4-18-2-27 1-4 5-4 5 0l1 9c3-1 6 1 6 5 1 5-2 10-6 13" />
            <path d="M24 92c2 2 5 2 6 0" strokeWidth="1.2" />
            {/* orb with cross */}
            <circle cx="58" cy="104" r="8" />
            <path d="M50 104h16M58 96v-8M54.5 91h7" strokeWidth="1.8" />
            <path d="M48 89l-3-2M68 89l3-2M63 86l1-3M53 86l-1-3" strokeWidth="1.2" />
            {/* crown motif at the hem */}
            <path d="M43 132l2-7 3 4 2-5 2 5 3-4 2 7" strokeWidth="1.6" />
          </g>
        </symbol>
      </defs>
      <g filter={`url(#${sketch})`}>
        <use href={`#${elder}`} x="0" y="0" width="100" height="134" />
        <use href={`#${elder}`} x="100" y="0" width="100" height="134" />
        <use href={`#${elder}`} x="200" y="0" width="100" height="134" />
      </g>
    </svg>
  );
}
