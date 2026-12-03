import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  X, 
  Send, 
  Sparkles, 
  RotateCcw, 
  ArrowRight, 
  FileText, 
  CheckCircle2,
  Bot,
  Copy,
  Check,
  Briefcase,
  Code2,
  Cpu,
  Award,
  Download,
  Mail,
  Compass
} from 'lucide-react';
import { SUGGESTED_QUESTIONS, sendAssistantMessage } from '../services/aiAssistantService';
import { soundManager } from '../utils/soundEffects';

export default function AIChatAssistant({ onOpenResume }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `👋 **Hello! I'm ARIA**, Arun Ramasamy's personal AI representative.

I'm here to help recruiters quickly explore his **2.6 years of frontend experience at Resulticks**, **React.js & JavaScript mastery**, **10+ enterprise demos**, **Genie AI contributions**, full-stack project capabilities, and **immediate availability across India**.

How can I assist your review today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      followUps: [
        "Why Hire Arun?",
        "Technical Skills",
        "Professional Experience",
        "Explore Projects"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [copiedId, setCopiedId] = useState(null);

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setHasUnread(false);
      setTimeout(() => textareaRef.current?.focus(), 200);
    }
  }, [isOpen, messages, isTyping]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 100)}px`;
    }
  }, [inputValue]);

  const handleSendMessage = async (textToSend) => {
    const query = (textToSend || inputValue).trim();
    if (!query || isTyping) return;

    soundManager.playClick();

    const userMessage = {
      id: 'msg_' + Date.now(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    setIsTyping(true);

    try {
      const response = await sendAssistantMessage(query, messages);
      setIsTyping(false);

      const assistantMessage = {
        id: 'reply_' + Date.now(),
        sender: 'assistant',
        text: response.text,
        action: response.action,
        followUps: response.followUps || [],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: response.source
      };

      setMessages((prev) => [...prev, assistantMessage]);
      soundManager.playPop();
    } catch (err) {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: 'err_' + Date.now(),
          sender: 'assistant',
          text: "I encountered a brief connection hitch. You can try asking again or reach Arun directly at **arunramasamy46@gmail.com**.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleActionClick = (action) => {
    if (!action) return;
    soundManager.playClick();

    if (action.type === 'NAVIGATE') {
      const el = document.getElementById(action.target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (action.type === 'DOWNLOAD_RESUME' || action.type === 'OPEN_RESUME') {
      onOpenResume();
    }
  };

  const handleResetChat = () => {
    soundManager.playClick();
    setMessages([
      {
        id: 'welcome_reset',
        sender: 'assistant',
        text: `Conversation refreshed. I'm **ARIA**, ready to answer any questions about Arun's **2.6 years of frontend experience**, **enterprise demos**, **Genie AI work**, or **readiness across India**.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        followUps: [
          "Who is Arun?",
          "Why Hire Arun?",
          "Technical Skills",
          "Download Resume"
        ]
      }
    ]);
  };

  const handleCopyText = (id, rawText) => {
    try {
      const cleanText = rawText
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .replace(/\[(.*?)\]\((.*?)\)/g, '$1 ($2)');
      
      navigator.clipboard.writeText(cleanText);
      soundManager.playClick();
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      // Fallback
    }
  };

  const getChipIcon = (chipText) => {
    const lower = chipText.toLowerCase();
    if (lower.includes('who')) return <Sparkles className="w-3 h-3 text-[#426B57] dark:text-[#5D8B74] shrink-0" />;
    if (lower.includes('skills')) return <Code2 className="w-3 h-3 text-[#426B57] dark:text-[#5D8B74] shrink-0" />;
    if (lower.includes('experience')) return <Briefcase className="w-3 h-3 text-[#426B57] dark:text-[#5D8B74] shrink-0" />;
    if (lower.includes('projects')) return <Compass className="w-3 h-3 text-[#426B57] dark:text-[#5D8B74] shrink-0" />;
    if (lower.includes('ai')) return <Cpu className="w-3 h-3 text-[#426B57] dark:text-[#5D8B74] shrink-0" />;
    if (lower.includes('why')) return <Award className="w-3 h-3 text-[#426B57] dark:text-[#5D8B74] shrink-0" />;
    if (lower.includes('resume')) return <Download className="w-3 h-3 text-[#426B57] dark:text-[#5D8B74] shrink-0" />;
    if (lower.includes('contact')) return <Mail className="w-3 h-3 text-[#426B57] dark:text-[#5D8B74] shrink-0" />;
    return <Sparkles className="w-3 h-3 text-[#426B57] dark:text-[#5D8B74] shrink-0" />;
  };

  const renderFormattedText = (text) => {
    const lines = text.split('\n');
    return (
      <div className="space-y-1.5 text-xs leading-relaxed text-left">
        {lines.map((line, lIdx) => {
          if (!line.trim()) return <div key={lIdx} className="h-1" />;
          
          if (line.startsWith('• ') || line.startsWith('- ')) {
            const content = line.substring(2);
            return (
              <div key={lIdx} className="flex items-start gap-1.5 pl-1">
                <span className="text-[#426B57] dark:text-[#5D8B74] font-bold mt-0.5">•</span>
                <span dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(content) }} />
              </div>
            );
          }

          if (line.startsWith('  – ') || line.startsWith('  - ')) {
            const content = line.substring(4);
            return (
              <div key={lIdx} className="flex items-start gap-1.5 pl-4 text-[#777872] dark:text-[#9B9C96]">
                <span className="text-[#426B57] dark:text-[#5D8B74] font-bold mt-0.5">–</span>
                <span dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(content) }} />
              </div>
            );
          }

          if (/^\d+\.\s/.test(line)) {
            return (
              <div key={lIdx} className="pl-1" dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(line) }} />
            );
          }

          return (
            <p key={lIdx} dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(line) }} />
          );
        })}
      </div>
    );
  };

  function formatInlineMarkdown(str) {
    if (!str) return '';
    return str
      // 1. Process links first: match [label](url) where label has no ']' and url has no ')'
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="aria-link">$1</a>')
      // 2. Process bold tags: match **text** where text has no '*'
      .replace(/\*\*([^*]+)\*\*/g, '<strong class="aria-bold">$1</strong>')
      // 3. Process inline code
      .replace(/`([^`]+)`/g, '<code class="aria-code">$1</code>');
  }

  return (
    <>
      {/* Minimal Floating ARIA Launcher */}
      <div className="fixed bottom-5 right-4 sm:right-6 z-40">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            soundManager.playPop();
            setIsOpen(!isOpen);
          }}
          className={`relative group px-4 py-2.5 rounded-full flex items-center gap-2.5 font-sans font-semibold text-xs transition-all duration-200 shadow-editorial ${
            isOpen
              ? 'bg-[#20211F] text-[#F7F6F2] dark:bg-[#F7F6F2] dark:text-[#20211F] border border-[#20211F]'
              : 'bg-[#426B57] hover:bg-[#355646] dark:bg-[#5D8B74] dark:hover:bg-[#4E7762] text-white dark:text-[#151614] border border-[#355646] dark:border-[#4E7762]'
          }`}
          aria-label={isOpen ? "Close ARIA Assistant" : "Open ARIA AI Assistant"}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <div className="flex items-center gap-1.5">
              <X className="w-3.5 h-3.5 group-hover:rotate-90 transition-transform" />
              <span className="font-semibold text-xs tracking-tight">Close ARIA</span>
            </div>
          ) : (
            <>
              {/* Gentle breathing avatar ring */}
              <div className="relative flex items-center justify-center">
                <motion.span
                  animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.65, 0.3] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="absolute inset-0 -m-1 rounded-full bg-white/25 dark:bg-black/20"
                />
                <div className="relative w-5 h-5 rounded-full bg-white/20 dark:bg-black/10 flex items-center justify-center">
                  <Bot className="w-3 h-3 text-white dark:text-[#151614]" />
                </div>
                {hasUnread && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#E9E4D9] animate-ping" />
                )}
              </div>

              <span className="font-bold tracking-tight text-xs">ARIA</span>
              <span className="text-[10px] font-mono tracking-wider opacity-85 hidden sm:inline">
                • Recruiter Guide
              </span>
            </>
          )}
        </motion.button>
      </div>

      {/* ARIA Interactive Drawer Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 15 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            className="fixed bottom-16 right-3 sm:right-6 z-40 w-[94vw] sm:w-[420px] h-[580px] max-h-[82vh] bg-[#F7F6F2] dark:bg-[#151614] border border-[#E4E2DC] dark:border-[#282A26] rounded-3xl shadow-editorial-hover flex flex-col overflow-hidden font-sans text-left"
            role="dialog"
            aria-label="ARIA - Arun's AI Representative"
          >
            {/* Header with Gentle Breathing Avatar */}
            <div className="px-4 py-3 bg-[#FFFFFF] dark:bg-[#1C1E1B] border-b border-[#E4E2DC] dark:border-[#282A26] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <motion.div
                    animate={{ scale: [1, 1.06, 1] }}
                    transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
                    className="w-8 h-8 rounded-xl bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33] flex items-center justify-center text-[#426B57] dark:text-[#5D8B74]"
                  >
                    <Sparkles className="w-4 h-4" />
                  </motion.div>
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#426B57] opacity-60" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#426B57] dark:bg-[#5D8B74]" />
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 leading-none">
                    <h3 className="text-sm font-bold font-heading text-[#20211F] dark:text-[#F7F6F2]">
                      ARIA
                    </h3>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-md bg-[#E9E4D9] dark:bg-[#262824] text-[#426B57] dark:text-[#5D8B74] font-semibold">
                      AI Representative
                    </span>
                  </div>
                  <p className="text-[10px] text-[#777872] dark:text-[#9B9C96] font-mono mt-0.5">
                    Online • Ready to assist recruiters
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1">
                <button
                  onClick={handleResetChat}
                  className="p-1.5 text-[#777872] dark:text-[#9B9C96] hover:text-[#20211F] dark:hover:text-[#F7F6F2] rounded-lg hover:bg-[#FAF8F4] dark:hover:bg-[#181917] transition-colors"
                  title="Clear conversation"
                  aria-label="Clear conversation"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 text-[#777872] dark:text-[#9B9C96] hover:text-[#20211F] dark:hover:text-[#F7F6F2] rounded-lg hover:bg-[#FAF8F4] dark:hover:bg-[#181917] transition-colors"
                  title="Close ARIA"
                  aria-label="Close ARIA"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Interactive Suggestion Chips Carousel */}
            <div className="px-3.5 py-2 bg-[#FAF8F4] dark:bg-[#181917] border-b border-[#E4E2DC] dark:border-[#282A26] overflow-x-auto no-scrollbar flex items-center gap-1.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#777872] dark:text-[#9B9C96] font-semibold pl-1 shrink-0">
                Explore:
              </span>
              {SUGGESTED_QUESTIONS.map((question, qIdx) => (
                <button
                  key={qIdx}
                  onClick={() => handleSendMessage(question)}
                  className="shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#FFFFFF] dark:bg-[#1C1E1B] hover:bg-[#E9E4D9] dark:hover:bg-[#262824] border border-[#E4E2DC] dark:border-[#282A26] text-[#20211F] dark:text-[#F7F6F2] transition-colors shadow-2xs flex items-center gap-1.5"
                >
                  {getChipIcon(question)}
                  <span>{question}</span>
                </button>
              ))}
            </div>

            {/* Conversation Messages */}
            <div className="flex-1 p-3.5 sm:p-4 overflow-y-auto space-y-3.5">
              {messages.map((msg) => {
                const isAssistant = msg.sender === 'assistant';
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className={`flex flex-col ${isAssistant ? 'items-start' : 'items-end'}`}
                  >
                    <div
                      className={`relative group max-w-[90%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                        isAssistant
                          ? 'editorial-card text-[#20211F] dark:text-[#E6E6E3] rounded-tl-xs shadow-2xs'
                          : 'bg-[#426B57] dark:bg-[#5D8B74] text-white dark:text-[#151614] font-medium rounded-tr-xs shadow-xs'
                      }`}
                    >
                      {/* Assistant Header Tag */}
                      {isAssistant && (
                        <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-[#E4E2DC] dark:border-[#282A26]">
                          <div className="flex items-center gap-1.5">
                            <Sparkles className="w-3 h-3 text-[#426B57] dark:text-[#5D8B74]" />
                            <span className="text-[10px] font-bold font-mono tracking-wider text-[#426B57] dark:text-[#5D8B74] uppercase">
                              ARIA • Arun's Representative
                            </span>
                          </div>

                          {/* Copy button */}
                          <button
                            onClick={() => handleCopyText(msg.id, msg.text)}
                            className="p-1 rounded hover:bg-[#FAF8F4] dark:hover:bg-[#181917] text-[#777872] dark:text-[#9B9C96] flex items-center gap-1 transition-colors"
                            title="Copy response"
                            aria-label="Copy response"
                          >
                            {copiedId === msg.id ? (
                              <Check className="w-3 h-3 text-[#426B57] dark:text-[#5D8B74]" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                        </div>
                      )}

                      {/* Message Content */}
                      {isAssistant ? renderFormattedText(msg.text) : <p>{msg.text}</p>}

                      {/* Recruiter Action Button */}
                      {msg.action && (
                        <div className="mt-3 pt-2.5 border-t border-[#E4E2DC] dark:border-[#282A26]">
                          <button
                            onClick={() => handleActionClick(msg.action)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33] text-[#426B57] dark:text-[#5D8B74] text-xs font-semibold hover:bg-[#426B57] hover:text-white dark:hover:bg-[#5D8B74] dark:hover:text-[#151614] transition-all shadow-2xs"
                          >
                            <span>{msg.action.label}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    <span className="text-[9px] text-[#777872] dark:text-[#9B9C96] mt-1 px-1 font-mono">
                      {msg.timestamp}
                    </span>

                    {/* Contextual Follow-up Chips */}
                    {isAssistant && msg.followUps && msg.followUps.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5 max-w-[96%]">
                        {msg.followUps.map((chip, cIdx) => (
                          <button
                            key={cIdx}
                            onClick={() => handleSendMessage(chip)}
                            className="text-[11px] px-3 py-1.5 rounded-full bg-[#FFFFFF] dark:bg-[#1C1E1B] hover:bg-[#E9E4D9] dark:hover:bg-[#262824] border border-[#E4E2DC] dark:border-[#282A26] text-[#20211F] dark:text-[#F7F6F2] transition-colors text-left shadow-2xs flex items-center gap-1.5 font-medium"
                          >
                            {getChipIcon(chip)}
                            <span>{chip}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-center gap-2 p-2.5 rounded-xl editorial-card w-28 shadow-2xs">
                  <Bot className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74] shrink-0" />
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#426B57] dark:bg-[#5D8B74] animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#426B57] dark:bg-[#5D8B74] animate-bounce [animation-delay:0.18s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#426B57] dark:bg-[#5D8B74] animate-bounce [animation-delay:0.36s]" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Recruiter Trust Footer Bar */}
            <div className="px-4 py-2 bg-[#FAF8F4] dark:bg-[#181917] border-t border-[#E4E2DC] dark:border-[#282A26] flex items-center justify-between text-[10px] text-[#777872] dark:text-[#9B9C96] font-mono">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74] shrink-0" />
                <span>Verified 2.6 yrs experience</span>
              </span>
              <span className="text-[#426B57] dark:text-[#5D8B74] font-medium">Available across India</span>
            </div>

            {/* Textarea Input Form */}
            <div className="p-3 bg-[#FFFFFF] dark:bg-[#1C1E1B] border-t border-[#E4E2DC] dark:border-[#282A26]">
              <div className="relative flex items-end gap-2">
                <textarea
                  ref={textareaRef}
                  rows={1}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask ARIA anything about Arun's background..."
                  className="flex-1 px-3.5 py-2.5 text-xs rounded-xl bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] text-[#20211F] dark:text-[#F7F6F2] placeholder-[#777872] dark:placeholder-[#9B9C96] focus:outline-none focus:border-[#426B57] dark:focus:border-[#5D8B74] resize-none leading-relaxed overflow-y-auto max-h-[100px]"
                  disabled={isTyping}
                />
                <button
                  onClick={() => handleSendMessage()}
                  disabled={!inputValue.trim() || isTyping}
                  className="p-2.5 rounded-xl bg-[#426B57] hover:bg-[#355646] dark:bg-[#5D8B74] dark:hover:bg-[#4E7762] text-white dark:text-[#151614] disabled:opacity-40 disabled:cursor-not-allowed shadow-xs transition-colors shrink-0 mb-0.5"
                  aria-label="Send message"
                  title="Send message (Enter)"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="mt-1.5 flex items-center justify-between text-[9px] text-[#777872] dark:text-[#9B9C96] font-mono px-1">
                <span>Enter ↵ to send • Shift + Enter for new line</span>
                <span>Grounded AI • 100% Truthful</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
