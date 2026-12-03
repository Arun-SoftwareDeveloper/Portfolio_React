import React from 'react';

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden transition-colors duration-500">
      {/* Subtle architectural editorial grid */}
      <div className="absolute inset-0 editorial-grid-pattern opacity-70" />

      {/* Gentle, organic ambient glow - Warm Ivory & Soft Sand in Light; Deep Charcoal in Dark */}
      <div 
        className="absolute -top-[10%] right-[15%] w-[620px] h-[620px] rounded-full dark:bg-forest/5 bg-sand/50 blur-[140px] animate-pulse-slow"
        aria-hidden="true" 
      />
      
      <div 
        className="absolute top-[40%] -left-[10%] w-[580px] h-[580px] rounded-full dark:bg-charcoal-800/20 bg-forest/4 blur-[160px] animate-pulse-slow"
        style={{ animationDelay: '3s' }}
        aria-hidden="true" 
      />

      <div 
        className="absolute bottom-[5%] right-[5%] w-[520px] h-[520px] rounded-full dark:bg-sand-dark/10 bg-sand/40 blur-[150px] animate-pulse-slow"
        style={{ animationDelay: '6s' }}
        aria-hidden="true" 
      />

      {/* Subtle organic vignette */}
      <div 
        className="absolute inset-0 dark:bg-[radial-gradient(ellipse_100%_100%_at_50%_0%,rgba(93,139,116,0.03),rgba(21,22,20,0))] bg-[radial-gradient(ellipse_100%_100%_at_50%_0%,rgba(66,107,87,0.03),rgba(247,246,242,0))]" 
        aria-hidden="true"
      />
    </div>
  );
}
