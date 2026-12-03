import React, { useId } from 'react';
import { useDesignTheme } from '../themes/ThemeProvider';

const THEME_PALETTES = {
  original: {
    primary: '#0D111C',
    primaryDark: '#F8FAFC',
    accent: '#6927FF',
    accentSecondary: '#38BDF8',
  },
  'neo-minimal': {
    primary: '#111827',
    primaryDark: '#111827',
    accent: '#2563EB',
    accentSecondary: '#64748B',
  },
  'tech-terminal': {
    primary: '#E2E8F0',
    primaryDark: '#E2E8F0',
    accent: '#10B981',
    accentSecondary: '#38BDF8',
  },
  'bento-futurism': {
    primary: '#F8FAFC',
    primaryDark: '#F8FAFC',
    accent: '#8B5CF6',
    accentSecondary: '#06B6D4',
  },
  'creative-editorial': {
    primary: '#111111',
    primaryDark: '#111111',
    accent: '#C83E2B',
    accentSecondary: '#444444',
  },
};

export default function BrandCircuitLogo({ className = 'h-[30px] w-auto' }) {
  const { activeTheme } = useDesignTheme();
  const uid = useId().replace(/:/g, '');
  const palette = THEME_PALETTES[activeTheme] || THEME_PALETTES.original;
  const isOriginal = activeTheme === 'original';

  return (
    <svg
      viewBox="0 0 112 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="AR/dev Circuit Code Emblem"
    >
      <defs>
        <linearGradient id={`trace-top-${uid}`} x1="8" y1="24" x2="72" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.accentSecondary} stopOpacity="0.45" />
          <stop offset="100%" stopColor={palette.accent} />
        </linearGradient>
        <linearGradient id={`trace-bot-${uid}`} x1="8" y1="36" x2="72" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.accentSecondary} />
          <stop offset="55%" stopColor={palette.accent} />
          <stop offset="100%" stopColor={palette.accent} />
        </linearGradient>
      </defs>

      {/* Top Flowing Circuit Traces */}
      <g stroke={`url(#trace-top-${uid})`} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M38 14 C48 14, 54 12, 68 12" />
        <path d="M26 22 C40 22, 48 19, 66 13" />
        <path d="M30 29 C44 29, 52 24, 65 15" />
      </g>
      <circle cx="28" cy="14" r="2.2" fill={palette.accentSecondary} opacity="0.7" />
      <circle cx="17" cy="22" r="2.3" fill={palette.accentSecondary} opacity="0.45" />
      <circle cx="20" cy="29" r="2.2" fill={palette.accentSecondary} opacity="0.8" />

      {/* Center-to-Bottom Flowing Circuit Traces */}
      <g stroke={`url(#trace-bot-${uid})`} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 36 C30 36, 46 39, 65 53" />
        <path d="M30 43 C44 43, 52 46, 66 55" />
        <path d="M38 51 C48 51, 56 54, 68 56" />
      </g>
      <circle cx="20" cy="43" r="2.3" fill={palette.accentSecondary} opacity="0.75" />
      <circle cx="14" cy="43" r="1.8" fill={palette.accentSecondary} opacity="0.45" />
      <circle cx="28" cy="51" r="2.2" fill={palette.accent} opacity="0.85" />

      {/* Terminal Ring Nodes */}
      <circle cx="72" cy="12" r="5.5" stroke={palette.accent} strokeWidth="3.6" fill="none" />
      <circle cx="72" cy="56" r="5.5" stroke={palette.accent} strokeWidth="3.6" fill="none" />

      {/* Bold </> Code Symbol */}
      <g
        stroke={isOriginal ? undefined : palette.primary}
        className={isOriginal ? 'stroke-[#0D111C] dark:stroke-[#F8FAFC]' : undefined}
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M62 24 L50 34 L62 44" />
        <path d="M77 20 L69 48" />
        <path d="M84 24 L96 34 L84 44" />
      </g>
    </svg>
  );
}
