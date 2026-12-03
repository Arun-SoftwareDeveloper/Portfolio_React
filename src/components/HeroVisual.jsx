import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Sparkles, 
  CheckCircle2, 
  Terminal, 
  FileCode, 
  Layers, 
  Cpu, 
  ArrowRight,
  ShieldCheck,
  Check,
  Copy
} from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

export default function HeroVisual() {
  const [activeTab, setActiveTab] = useState('react');
  const [copied, setCopied] = useState(false);

  const snippets = {
    react: {
      title: "React.js • Customer Journey Hook",
      tag: "Production Component • Resulticks",
      filename: "useCustomerJourney.jsx",
      badge: "React 18 • Hooks • Custom Hook",
      code: `// Enterprise Custom Hook for Customer Journey
export function useCustomerJourney(accountId) {
  const [journey, setJourney] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      try {
        const res = await api.getJourney(accountId);
        if (isMounted) setJourney(res.data);
      } catch (err) {
        console.error("API Contract Mismatch", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadData();
    return () => { isMounted = false; };
  }, [accountId]);

  return { journey, loading };
}`
    },
    genie: {
      title: "Genie AI • Platform Connectivity",
      tag: "AI Product Architecture • Edge Services",
      filename: "geniePlatformConnector.js",
      badge: "Genie AI • Async Streams • REST",
      code: `// Genie AI Product Interface Pipeline
export async function connectGenieAI(contextPayload) {
  const stream = await platformService.post('/genie/assist', {
    prompt: contextPayload.userPrompt,
    domain: contextPayload.industryVertical, // Banking, Retail, etc.
    sessionToken: contextPayload.token
  });

  // Transform stream into interactive suggestion chips
  return stream.map(chip => ({
    id: chip.actionId,
    label: chip.title,
    action: () => triggerJourneyTransition(chip.targetStep)
  }));
}`
    },
    typescript: {
      title: "TypeScript • Domain Contract",
      tag: "Strict Typing • 10+ Demos",
      filename: "enterpriseDemo.types.ts",
      badge: "TypeScript • Interfaces • Strict",
      code: `// Multi-Industry Demo Contract Definition
export interface EnterpriseDemoPayload {
  clientId: string;
  industry: 'Banking' | 'Retail' | 'Healthcare' | 'Telco';
  metrics: {
    conversionRate: number;
    activeSessions: number;
    latencyMs: number;
  };
  features: {
    multiFacetFilter: boolean;
    realTimeCalculation: boolean;
    genieAIAssistant: boolean;
  };
  onStateUpdate: (step: number) => Promise<void>;
}`
    }
  };

  const current = snippets[activeTab];

  const handleCopy = () => {
    navigator.clipboard.writeText(current.code);
    setCopied(true);
    soundManager.playPop();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="editorial-card rounded-2xl shadow-editorial text-left overflow-hidden font-sans">
      
      {/* Top Editorial Window Bar */}
      <div className="px-4 py-3 bg-[#FAF8F4] dark:bg-[#181917] border-b border-[#E4E2DC] dark:border-[#282A26] flex items-center justify-between">
        
        {/* Tab Switchers */}
        <div className="flex items-center gap-1">
          {Object.keys(snippets).map((key) => {
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                onClick={() => {
                  soundManager.playClick();
                  setActiveTab(key);
                }}
                className={`px-3 py-1 text-xs font-mono rounded-lg transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#FFFFFF] dark:bg-[#262824] text-[#426B57] dark:text-[#5D8B74] font-semibold border border-[#E4E2DC] dark:border-[#383B33] shadow-2xs'
                    : 'text-[#777872] dark:text-[#9B9C96] hover:text-[#20211F] dark:hover:text-[#F7F6F2]'
                }`}
              >
                {key === 'react' && '01 / React'}
                {key === 'genie' && '02 / Genie AI'}
                {key === 'typescript' && '03 / TypeScript'}
              </button>
            );
          })}
        </div>

        {/* Copy button */}
        <button
          onClick={handleCopy}
          className="p-1.5 rounded-md hover:bg-[#E9E4D9] dark:hover:bg-[#262824] text-[#777872] dark:text-[#9B9C96] transition-colors"
          title="Copy code"
          aria-label="Copy code"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#426B57]" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Code File Meta Bar */}
      <div className="px-5 py-2.5 bg-[#FFFFFF] dark:bg-[#1C1E1B] border-b border-[#E4E2DC] dark:border-[#282A26] flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-2">
          <FileCode className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
          <span className="font-semibold text-[#20211F] dark:text-[#F7F6F2]">{current.filename}</span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#E9E4D9] dark:bg-[#262824] text-[#20211F] dark:text-[#F7F6F2] font-semibold">
          {current.badge}
        </span>
      </div>

      {/* Code Display Area */}
      <div className="p-5 bg-[#FAF8F4] dark:bg-[#151614] font-mono text-xs overflow-x-auto leading-relaxed">
        <AnimatePresence mode="wait">
          <motion.pre
            key={activeTab}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="text-[#20211F] dark:text-[#E6E6E3] space-y-1"
          >
            <code>{current.code}</code>
          </motion.pre>
        </AnimatePresence>
      </div>

      {/* Editorial Highlights Footer */}
      <div className="px-5 py-3.5 bg-[#FFFFFF] dark:bg-[#1C1E1B] border-t border-[#E4E2DC] dark:border-[#282A26] flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-1.5 text-[#777872] dark:text-[#9B9C96] font-mono text-[11px]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
          <span>Production-grade Architecture • 2.6 Years Experience</span>
        </div>

        <div className="flex items-center gap-2 text-[10px] font-mono">
          <span className="px-2 py-0.5 rounded-md bg-[#E9E4D9] dark:bg-[#262824] text-[#20211F] dark:text-[#F7F6F2]">
            React 18
          </span>
          <span className="px-2 py-0.5 rounded-md bg-[#E9E4D9] dark:bg-[#262824] text-[#20211F] dark:text-[#F7F6F2]">
            Genie AI
          </span>
          <span className="px-2 py-0.5 rounded-md bg-[#E9E4D9] dark:bg-[#262824] text-[#20211F] dark:text-[#F7F6F2]">
            10+ Demos
          </span>
        </div>
      </div>
    </div>
  );
}
