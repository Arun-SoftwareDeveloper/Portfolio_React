import React, { useState, useEffect, lazy, Suspense } from 'react';
import { MotionConfig, AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { DesignThemeProvider, useDesignTheme } from './themes/ThemeProvider';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MyWorkSection from './components/MyWorkSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ProcessAndLearningSection from './components/ProcessAndLearningSection';
import FooterSection from './components/FooterSection';
import AssistantLauncher from './arunova/components/AssistantLauncher';

const ProjectDetailModal = lazy(() => import('./components/ProjectDetailModal'));
const NexusEngineeringJourney = lazy(() => import('./components/NexusEngineeringJourney'));
const AssistantWindow = lazy(() => import('./arunova/components/AssistantWindow'));

// Lazy-loaded alternate design systems (Theme 02 - 05)
const NeoMinimalPortfolio = lazy(() => import('./components/themes/NeoMinimalPortfolio'));
const TechTerminalPortfolio = lazy(() => import('./components/themes/TechTerminalPortfolio'));
const BentoFuturismPortfolio = lazy(() => import('./components/themes/BentoFuturismPortfolio'));
const CreativeEditorialPortfolio = lazy(() => import('./components/themes/CreativeEditorialPortfolio'));

const NEXUS_JOURNEY_PATH = '/projects/nexus/engineering-journey';

function PortfolioShell() {
  const { activeTheme } = useDesignTheme();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.001 });
  const [selectedProject, setSelectedProject] = useState(null);
  const [isArunovaOpen, setIsArunovaOpen] = useState(false);
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem('ar-theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    const shouldUseDark =
      activeTheme === 'tech-terminal' ||
      activeTheme === 'bento-futurism' ||
      (activeTheme === 'original' && isDark);

    if (shouldUseDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('ar-theme', isDark ? 'dark' : 'light');
  }, [isDark, activeTheme]);

  // Dynamically update browser tab favicon per active design theme
  useEffect(() => {
    const link =
      document.querySelector("link[rel~='icon']") ||
      (() => {
        const el = document.createElement('link');
        el.rel = 'icon';
        document.head.appendChild(el);
        return el;
      })();

    if (activeTheme === 'original') {
      link.type = 'image/jpeg';
      link.href = '/favicon-original.jpg';
      return;
    }

    const favThemes = {
      'tech-terminal': { bg: '#060A0E', border: '#10B981', laptop: '#ECFDF5', c1: '#10B981', c2: '#38BDF8', sparkle: '#34D399' },
      'creative-editorial': { bg: '#F5F2EB', border: '#111111', laptop: '#111111', c1: '#D92B2B', c2: '#111111', sparkle: '#D92B2B' },
      'neo-minimal': { bg: '#FFFFFF', border: '#D1D5DB', laptop: '#111827', c1: '#2563EB', c2: '#6366F1', sparkle: '#2563EB' },
      'bento-futurism': { bg: '#050816', border: '#06B6D4', laptop: '#FFFFFF', c1: '#06B6D4', c2: '#D946EF', sparkle: '#FFFFFF' },
    };
    const p = favThemes[activeTheme] || favThemes['bento-futurism'];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="8" y1="48" x2="56" y2="18" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="${p.c1}"/><stop offset="100%" stop-color="${p.c2}"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="${p.bg}"/><rect x="1.5" y="1.5" width="61" height="61" rx="14.5" fill="none" stroke="${p.border}" stroke-opacity="0.45" stroke-width="2"/><path d="M12 45 C6 36 16 20 38 19 C50 18 57 25 53 35 C49 45 31 53 16 49" fill="none" stroke="url(#g)" stroke-width="4" stroke-linecap="round"/><path d="M21 25 L45 25 L42 38 L18 38 Z" fill="none" stroke="${p.laptop}" stroke-width="2.6" stroke-linejoin="round"/><path d="M13 40 L45 40 L43 43 L15 43 Z" fill="${p.laptop}"/><path d="M26 29 L22 31.5 L26 34" fill="none" stroke="${p.c1}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><line x1="33" y1="28" x2="29.5" y2="35" stroke="${p.laptop}" stroke-width="2.3" stroke-linecap="round"/><path d="M36 29 L40 31.5 L36 34" fill="none" stroke="${p.c2}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M47 10 L48.3 13.7 L52 15 L48.3 16.3 L47 20 L45.7 16.3 L42 15 L45.7 13.7 Z" fill="${p.sparkle}"/><path d="M39 14 L39.8 16.2 L42 17 L39.8 17.8 L39 20 L38.2 17.8 L36 17 L38.2 16.2 Z" fill="${p.sparkle}" opacity="0.9"/></svg>`;
    link.type = 'image/svg+xml';
    link.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  }, [activeTheme]);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        setIsArunovaOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigateTo = (targetPath) => {
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
      setPathname(targetPath);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const isNexusJourney = pathname === NEXUS_JOURNEY_PATH;

  const renderThemeContent = () => {
    if (isNexusJourney) {
      return (
        <div className="relative min-h-screen bg-[#FAFAFC] dark:bg-[#080B14] text-[#0B0F19] dark:text-[#F8FAFC] font-sans transition-colors duration-300">
          <Navbar
            isDark={isDark}
            onToggleTheme={() => setIsDark((prev) => !prev)}
            onNavigateHome={() => navigateTo('/')}
            isSubpage
          />
          <main id="main-content" className="relative z-10">
            <Suspense
              fallback={
                <div className="max-w-[1280px] mx-auto px-6 py-24 text-center text-sm text-[#667085] dark:text-[#94A3B8]">
                  Loading Nexus Engineering Journey...
                </div>
              }
            >
              <NexusEngineeringJourney onBack={() => navigateTo('/')} />
            </Suspense>
          </main>
          <FooterSection />
        </div>
      );
    }

    if (activeTheme === 'neo-minimal') {
      return (
        <NeoMinimalPortfolio
          onSelectProject={setSelectedProject}
          onOpenNexusJourney={() => navigateTo(NEXUS_JOURNEY_PATH)}
        />
      );
    }

    if (activeTheme === 'tech-terminal') {
      return (
        <TechTerminalPortfolio
          onSelectProject={setSelectedProject}
          onOpenNexusJourney={() => navigateTo(NEXUS_JOURNEY_PATH)}
        />
      );
    }

    if (activeTheme === 'bento-futurism') {
      return (
        <BentoFuturismPortfolio
          onSelectProject={setSelectedProject}
          onOpenNexusJourney={() => navigateTo(NEXUS_JOURNEY_PATH)}
        />
      );
    }

    if (activeTheme === 'creative-editorial') {
      return (
        <CreativeEditorialPortfolio
          onSelectProject={setSelectedProject}
          onOpenNexusJourney={() => navigateTo(NEXUS_JOURNEY_PATH)}
        />
      );
    }

    // THEME 01 — ORIGINAL (Preserved Default)
    return (
      <div className="relative min-h-screen bg-[#FAFAFC] dark:bg-[#080B14] text-[#0B0F19] dark:text-[#F8FAFC] font-sans selection:bg-[#6927FF]/20 selection:text-[#6927FF] dark:selection:text-[#A78BFA] transition-colors duration-300">
        {/* Atmospheric Dark-Mode Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden hidden dark:block"
        >
          <div className="absolute -top-32 right-[8%] w-[520px] h-[520px] rounded-full bg-[#0E7490]/15 blur-[130px]" />
          <div className="absolute top-[22%] -left-32 w-[460px] h-[460px] rounded-full bg-[#6927FF]/15 blur-[140px]" />
          <div className="absolute bottom-[8%] right-[12%] w-[480px] h-[480px] rounded-full bg-[#4F46E5]/12 blur-[140px]" />
        </div>

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0D111C] focus:text-white focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onNavigateHome={() => navigateTo('/')}
          isSubpage={false}
        />

        <main id="main-content" className="relative z-10">
          <HeroSection />
          <MyWorkSection onSelectProject={setSelectedProject} />
          <ExperienceSection />
          <SkillsSection />
          <ProcessAndLearningSection />
        </main>

        <div className="relative z-10">
          <FooterSection />
        </div>
      </div>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Top Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#0070F3] via-[#6927FF] to-[#38BDF8] origin-left z-[60] pointer-events-none"
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={isNexusJourney ? 'nexus-journey' : activeTheme}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center bg-[#080B14] text-sm text-[#94A3B8]">
                Loading design system...
              </div>
            }
          >
            {renderThemeContent()}
          </Suspense>
        </motion.div>
      </AnimatePresence>

      <AssistantLauncher
        isOpen={isArunovaOpen}
        onClick={() => setIsArunovaOpen(true)}
      />

      <Suspense fallback={null}>
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
          onOpenNexusJourney={() => {
            setSelectedProject(null);
            navigateTo(NEXUS_JOURNEY_PATH);
          }}
        />
        <AssistantWindow
          isOpen={isArunovaOpen}
          onClose={() => setIsArunovaOpen(false)}
        />
      </Suspense>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <DesignThemeProvider>
      <PortfolioShell />
    </DesignThemeProvider>
  );
}
