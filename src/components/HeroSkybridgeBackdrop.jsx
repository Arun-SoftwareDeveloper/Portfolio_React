import React from 'react';

export default function HeroSkybridgeBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {/* Dark Mode Atmospheric Skybridge & Skyline */}
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        className="hidden dark:block w-full h-full opacity-95"
      >
        <defs>
          <linearGradient id="dark-sky-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#080B14" />
            <stop offset="55%" stopColor="#0D1426" />
            <stop offset="100%" stopColor="#1B1638" />
          </linearGradient>
          <radialGradient id="dark-horizon-glow" cx="76%" cy="44%" r="45%">
            <stop offset="0%" stopColor="#6927FF" stopOpacity="0.32" />
            <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#080B14" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="dark-bridge-rim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="dark-tower" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#090D16" />
          </linearGradient>
        </defs>

        <rect width="1440" height="720" fill="url(#dark-sky-grad)" />
        <rect width="1440" height="720" fill="url(#dark-horizon-glow)" />

        {/* Distant Futuristic Skyline */}
        <g fill="#0F172A" opacity="0.85">
          <rect x="860" y="210" width="44" height="390" rx="2" />
          <rect x="916" y="165" width="52" height="435" rx="2" />
          <rect x="982" y="250" width="38" height="350" rx="2" />
          <rect x="1160" y="185" width="58" height="415" rx="2" />
          <rect x="1232" y="135" width="66" height="465" rx="2" />
          <rect x="1312" y="220" width="50" height="380" rx="2" />
        </g>

        {/* Suspension Tower & Cables */}
        <g stroke="#334155" strokeWidth="1.2" opacity="0.65">
          <line x1="835" y1="80" x2="660" y2="520" />
          <line x1="835" y1="80" x2="730" y2="520" />
          <line x1="835" y1="80" x2="800" y2="520" />
          <line x1="835" y1="80" x2="940" y2="520" />
          <line x1="835" y1="80" x2="1020" y2="520" />
          <line x1="835" y1="80" x2="1120" y2="520" />
        </g>
        <path d="M820 65 L850 65 L872 620 L798 620 Z" fill="url(#dark-tower)" />

        {/* Spiral Architectural Skybridge */}
        <g fill="none">
          {/* Upper Loop */}
          <ellipse
            cx="1090"
            cy="240"
            rx="275"
            ry="96"
            stroke="#0F172A"
            strokeWidth="34"
          />
          <ellipse
            cx="1090"
            cy="240"
            rx="275"
            ry="96"
            stroke="url(#dark-bridge-rim)"
            strokeWidth="2.5"
          />
          {/* Mid Loop */}
          <ellipse
            cx="1065"
            cy="355"
            rx="240"
            ry="82"
            stroke="#11192C"
            strokeWidth="28"
          />
          <ellipse
            cx="1065"
            cy="355"
            rx="240"
            ry="82"
            stroke="url(#dark-bridge-rim)"
            strokeWidth="2"
            opacity="0.8"
          />
          {/* Lower Sweep */}
          <path
            d="M520 560 C720 520 880 465 1090 450 C1230 440 1340 465 1440 500"
            stroke="#0F172A"
            strokeWidth="32"
          />
          <path
            d="M520 546 C720 506 880 451 1090 436 C1230 426 1340 451 1440 486"
            stroke="url(#dark-bridge-rim)"
            strokeWidth="2"
            opacity="0.85"
          />
        </g>

        {/* Mist & Foreground Walkway */}
        <path
          d="M0 570 Q420 520 840 565 T1440 545 L1440 720 L0 720 Z"
          fill="#080B14"
          opacity="0.92"
        />
        {/* Engineer Silhouette on Foreground Walkway */}
        <g transform="translate(650, 476)" fill="#05070D">
          <circle cx="10" cy="8" r="5.5" />
          <path d="M4 15 C4 13 16 13 16 15 L17 38 L3 38 Z" />
          <path d="M5 38 L4 64 L9 64 L10 41 Z" />
          <path d="M11 41 L12 64 L17 64 L16 38 Z" />
        </g>
      </svg>

      {/* Light Mode Atmospheric Skybridge & Skyline */}
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        className="block dark:hidden w-full h-full opacity-90"
      >
        <defs>
          <linearGradient id="light-sky-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FAFAFC" />
            <stop offset="55%" stopColor="#F1F5F9" />
            <stop offset="100%" stopColor="#EDE9FE" />
          </linearGradient>
          <radialGradient id="light-horizon-glow" cx="76%" cy="44%" r="45%">
            <stop offset="0%" stopColor="#6927FF" stopOpacity="0.14" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#FAFAFC" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="light-bridge-rim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#6927FF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        <rect width="1440" height="720" fill="url(#light-sky-grad)" />
        <rect width="1440" height="720" fill="url(#light-horizon-glow)" />

        {/* Distant Minimalist Glass Skyline */}
        <g fill="#E2E8F0" opacity="0.85">
          <rect x="860" y="210" width="44" height="390" rx="2" />
          <rect x="916" y="165" width="52" height="435" rx="2" />
          <rect x="982" y="250" width="38" height="350" rx="2" />
          <rect x="1160" y="185" width="58" height="415" rx="2" />
          <rect x="1232" y="135" width="66" height="465" rx="2" />
          <rect x="1312" y="220" width="50" height="380" rx="2" />
        </g>

        {/* Suspension Tower & Cables */}
        <g stroke="#CBD5E1" strokeWidth="1.2" opacity="0.9">
          <line x1="835" y1="80" x2="660" y2="520" />
          <line x1="835" y1="80" x2="730" y2="520" />
          <line x1="835" y1="80" x2="800" y2="520" />
          <line x1="835" y1="80" x2="940" y2="520" />
          <line x1="835" y1="80" x2="1020" y2="520" />
          <line x1="835" y1="80" x2="1120" y2="520" />
        </g>
        <path d="M820 65 L850 65 L872 620 L798 620 Z" fill="#CBD5E1" />

        {/* Spiral Architectural Skybridge */}
        <g fill="none">
          <ellipse
            cx="1090"
            cy="240"
            rx="275"
            ry="96"
            stroke="#FFFFFF"
            strokeWidth="34"
          />
          <ellipse
            cx="1090"
            cy="240"
            rx="275"
            ry="96"
            stroke="url(#light-bridge-rim)"
            strokeWidth="2.2"
          />
          <ellipse
            cx="1065"
            cy="355"
            rx="240"
            ry="82"
            stroke="#F8FAFC"
            strokeWidth="28"
          />
          <ellipse
            cx="1065"
            cy="355"
            rx="240"
            ry="82"
            stroke="url(#light-bridge-rim)"
            strokeWidth="2"
          />
          <path
            d="M520 560 C720 520 880 465 1090 450 C1230 440 1340 465 1440 500"
            stroke="#FFFFFF"
            strokeWidth="32"
          />
          <path
            d="M520 546 C720 506 880 451 1090 436 C1230 426 1340 451 1440 486"
            stroke="url(#light-bridge-rim)"
            strokeWidth="2"
          />
        </g>

        {/* Mist & Foreground */}
        <path
          d="M0 570 Q420 520 840 565 T1440 545 L1440 720 L0 720 Z"
          fill="#FAFAFC"
          opacity="0.92"
        />
        <g transform="translate(650, 476)" fill="#334155" opacity="0.75">
          <circle cx="10" cy="8" r="5.5" />
          <path d="M4 15 C4 13 16 13 16 15 L17 38 L3 38 Z" />
          <path d="M5 38 L4 64 L9 64 L10 41 Z" />
          <path d="M11 41 L12 64 L17 64 L16 38 Z" />
        </g>
      </svg>

      {/* Left-to-right readability scrim (ensures hero text is 100% legible in both modes) */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#FAFAFC] via-[#FAFAFC]/85 to-transparent dark:from-[#080B14] dark:via-[#080B14]/82 dark:to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FAFAFC] to-transparent dark:from-[#080B14] dark:to-transparent" />
    </div>
  );
}
