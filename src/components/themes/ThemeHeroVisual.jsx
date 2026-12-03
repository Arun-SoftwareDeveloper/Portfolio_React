import React from 'react';

export default function ThemeHeroVisual({ theme }) {
  if (theme === 'creative-editorial') {
    return (
      <div
        aria-hidden="true"
        className="w-full aspect-[4/3] border-2 border-[#111111] bg-[#EAE5DA] p-5 flex flex-col justify-between relative overflow-hidden"
      >
        <svg viewBox="0 0 360 240" className="w-full h-full" fill="none">
          {/* Swiss Grid Lines */}
          <line x1="0" y1="60" x2="360" y2="60" stroke="#111111" strokeOpacity="0.15" />
          <line x1="0" y1="120" x2="360" y2="120" stroke="#111111" strokeOpacity="0.15" />
          <line x1="0" y1="180" x2="360" y2="180" stroke="#111111" strokeOpacity="0.15" />
          <line x1="120" y1="0" x2="120" y2="240" stroke="#111111" strokeOpacity="0.15" />
          <line x1="240" y1="0" x2="240" y2="240" stroke="#111111" strokeOpacity="0.15" />

          {/* Vermilion Sun Circle */}
          <circle cx="240" cy="92" r="56" fill="#C83E2B" />

          {/* Architectural Black Monolith & Arch */}
          <rect x="44" y="54" width="84" height="148" fill="#111111" />
          <path d="M128 202 L128 110 C128 74 176 74 176 110 L176 202 Z" fill="#F5F2EB" stroke="#111111" strokeWidth="3" />
          <path d="M214 202 L276 74 L322 202 Z" fill="#111111" fillOpacity="0.9" />

          {/* Precision Callout */}
          <circle cx="276" cy="74" r="5" fill="#F5F2EB" stroke="#111111" strokeWidth="2.5" />
        </svg>
        <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.14em] text-[#111111] pt-2 border-t border-[#111111]/20">
          <span>FIG. 01 — ARCHITECTURE</span>
          <span className="text-[#C83E2B]">REACT · NEXT · AI</span>
        </div>
      </div>
    );
  }

  if (theme === 'neo-minimal') {
    return (
      <div
        aria-hidden="true"
        className="w-full rounded-2xl border border-[#E5E7EB] bg-gradient-to-br from-[#FFFFFF] via-[#F8FAFC] to-[#EFF6FF] p-5 sm:p-6 shadow-[0_12px_40px_rgba(17,24,39,0.05)]"
      >
        <svg viewBox="0 0 380 260" className="w-full h-auto" fill="none">
          <defs>
            <radialGradient id="neo-orb" cx="50%" cy="42%" r="46%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#2563EB" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#EFF6FF" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="neo-glass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#F1F5F9" stopOpacity="0.72" />
            </linearGradient>
          </defs>

          {/* Soft Ambient Cobalt Sphere */}
          <circle cx="220" cy="112" r="100" fill="url(#neo-orb)" />
          <circle cx="220" cy="112" r="54" stroke="#2563EB" strokeOpacity="0.22" strokeWidth="1" />
          <circle cx="220" cy="112" r="82" stroke="#111827" strokeOpacity="0.08" strokeDasharray="3 4" />

          {/* Architectural Frosted Glass Planes */}
          <rect
            x="44"
            y="42"
            width="184"
            height="128"
            rx="18"
            fill="url(#neo-glass)"
            stroke="#E5E7EB"
            strokeWidth="1.5"
          />
          <rect
            x="136"
            y="84"
            width="196"
            height="132"
            rx="18"
            fill="url(#neo-glass)"
            stroke="#D1D5DB"
            strokeWidth="1.5"
          />

          {/* Sculptural Geometric Curves & Precision Hairlines */}
          <path
            d="M68 142 C106 86, 152 86, 198 142"
            stroke="#111827"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M164 176 C204 118, 256 118, 304 176"
            stroke="#2563EB"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="133" cy="100" r="6" fill="#111827" />
          <circle cx="234" cy="132" r="7" fill="#2563EB" />
          <circle cx="234" cy="132" r="13" stroke="#2563EB" strokeOpacity="0.25" strokeWidth="1.5" />

          {/* Minimalist Dimension Ticks */}
          <line x1="44" y1="26" x2="228" y2="26" stroke="#9CA3AF" strokeWidth="1" />
          <line x1="44" y1="22" x2="44" y2="30" stroke="#9CA3AF" strokeWidth="1" />
          <line x1="228" y1="22" x2="228" y2="30" stroke="#9CA3AF" strokeWidth="1" />
          <text x="136" y="21" textAnchor="middle" fill="#6B7280" fontFamily="monospace" fontSize="9" letterSpacing="1.2">
            PRECISION · CLARITY
          </text>
        </svg>

        <div className="mt-3 pt-3 border-t border-[#E5E7EB] flex items-center justify-between text-[11px] font-medium text-[#6B7280]">
          <span>01 / Product &amp; System Craft</span>
          <span className="font-mono text-[#2563EB]">React · Next.js · TS</span>
        </div>
      </div>
    );
  }

  if (theme === 'tech-terminal') {
    return (
      <div
        aria-hidden="true"
        className="w-full rounded-xl border border-[#1E293B] bg-[#090D10] p-5"
      >
        <svg viewBox="0 0 340 210" className="w-full h-auto" fill="none">
          {/* Topology Edges */}
          <path d="M70 105 L170 48 L270 105 L170 162 Z" stroke="#10B981" strokeOpacity="0.4" strokeWidth="1.5" />
          <line x1="70" y1="105" x2="270" y2="105" stroke="#38BDF8" strokeOpacity="0.35" strokeDasharray="4 4" />

          {/* Nodes */}
          <rect x="24" y="85" width="92" height="40" rx="8" fill="#0D1318" stroke="#10B981" />
          <text x="70" y="109" textAnchor="middle" fill="#10B981" fontFamily="monospace" fontSize="11" fontWeight="700">React / Next</text>

          <rect x="124" y="28" width="92" height="40" rx="8" fill="#0D1318" stroke="#38BDF8" />
          <text x="170" y="52" textAnchor="middle" fill="#38BDF8" fontFamily="monospace" fontSize="11" fontWeight="700">WebSockets</text>

          <rect x="224" y="85" width="92" height="40" rx="8" fill="#0D1318" stroke="#10B981" />
          <text x="270" y="109" textAnchor="middle" fill="#E2E8F0" fontFamily="monospace" fontSize="11" fontWeight="700">Node / APIs</text>

          <rect x="124" y="142" width="92" height="40" rx="8" fill="#0D1318" stroke="#FBBF24" />
          <text x="170" y="166" textAnchor="middle" fill="#FBBF24" fontFamily="monospace" fontSize="11" fontWeight="700">AI &amp; Cloud</text>
        </svg>
      </div>
    );
  }

  return null;
}
