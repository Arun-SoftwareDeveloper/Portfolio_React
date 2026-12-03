import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function AIOrb({ size = 'md', isThinking = false }) {
  const prefersReducedMotion = useReducedMotion();
  const dims = size === 'sm' ? 'w-7 h-7' : 'w-12 h-12';

  return (
    <div className={`relative ${dims} flex items-center justify-center shrink-0`}>
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: isThinking ? [1, 1.15, 1] : [1, 1.06, 1],
                rotate: [0, 180, 360],
              }
        }
        transition={{
          duration: isThinking ? 2.4 : 8,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#0070F3] via-[#6927FF] to-[#38BDF8] opacity-90 blur-[2px]"
      />
      <div className="relative w-[82%] h-[82%] rounded-full bg-gradient-to-br from-[#6927FF] via-[#4F46E5] to-[#38BDF8] border border-white/30 shadow-inner flex items-center justify-center">
        <div className="w-[38%] h-[38%] rounded-full bg-white/80 blur-[1px]" />
      </div>
    </div>
  );
}
