import React from 'react';
import { motion } from 'framer-motion';

export default function HeroARGraphic() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      className="w-full max-w-[560px] mx-auto select-none"
    >
      {/* Light Mode: Seamless multiply blend */}
      <div className="relative w-full flex items-center justify-center dark:hidden">
        <img
          src="/images/ar-hero.jpg"
          alt="AR Monogram Cutout with Mountain Sunrise Vista"
          width={486}
          height={382}
          fetchPriority="high"
          className="w-full h-auto object-contain mix-blend-multiply"
        />
      </div>

      {/* Dark Mode: Ambient dark frame with SVG-clipped AR mountain vista */}
      <div className="hidden dark:flex relative w-full aspect-[486/382] rounded-[24px] bg-gradient-to-br from-[#0B1220] via-[#0E1526] to-[#16122B] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.6)] overflow-hidden items-center justify-center p-4">
        {/* Ambient radial glows inside card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 w-64 h-64 rounded-full bg-[#3B82F6]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 -left-12 w-64 h-64 rounded-full bg-[#7C3AED]/20 blur-3xl"
        />

        <svg
          viewBox="0 0 486 382"
          className="relative z-10 w-full h-full"
          role="img"
          aria-label="AR Monogram Cutout with Mountain Sunrise Vista"
        >
          <defs>
            <clipPath id="ar-hero-dark-clip">
              {/* Letter A */}
              <path d="M22 350 L114 36 L176 36 L262 350 L198 350 L179 278 L104 278 L86 350 Z M116 226 L168 226 L142 122 Z" />
              {/* Letter R */}
              <path d="M266 350 L266 36 L384 36 C442 36 476 70 476 128 C476 170 452 200 414 212 L478 350 L414 350 L358 222 L326 222 L326 350 Z M326 172 L376 172 C402 172 418 156 418 128 C418 102 402 88 376 88 L326 88 Z" />
            </clipPath>
          </defs>
          <image
            href="/images/ar-hero.jpg"
            x="0"
            y="0"
            width="486"
            height="382"
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#ar-hero-dark-clip)"
          />
        </svg>
      </div>
    </motion.div>
  );
}
