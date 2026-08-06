import React from 'react';

export default function IPathLogo({ size = 'md' }) {
  const sizes = {
    sm: { svg: 32, text: 'text-lg' },
    md: { svg: 48, text: 'text-2xl' },
    lg: { svg: 72, text: 'text-4xl' },
    xl: { svg: 96, text: 'text-5xl' },
  };

  const s = sizes[size] || sizes.md;

  return (
    <div className="flex items-center gap-2">
      <svg viewBox="0 0 50 50" width={s.svg} height={s.svg}>
        <rect x="3" y="12" width="18" height="18" rx="3" fill="#F57C00" transform="rotate(-12 12 21)" />
        <rect x="16" y="5" width="18" height="18" rx="3" fill="#00897B" transform="rotate(8 25 14)" />
        <rect x="10" y="22" width="18" height="18" rx="3" fill="#2962FF" transform="rotate(-6 19 31)" />
      </svg>
      <span className={`${s.text} font-black text-gray-800 tracking-tight`}>iPath</span>
    </div>
  );
}