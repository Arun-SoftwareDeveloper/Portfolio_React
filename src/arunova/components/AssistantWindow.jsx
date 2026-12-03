import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Plus,
  History,
  Trash2,
  User,
  Globe,
  Code2,
  Send,
  Square,
  RotateCcw,
  Copy,
  Check,
  ArrowDown,
  AlertCircle,
} from 'lucide-react';
import { ASSISTANT_CONFIG } from '../config/assistantConfig';
import { useArunova } from '../hooks/useArunova';
import { useDesignTheme } from '../../themes/ThemeProvider';
import AIOrb from './AIOrb';
import MarkdownRenderer from './MarkdownRenderer';

const MODE_ICONS = {
  personal: User,
  knowledge: Globe,
  developer: Code2,
};

export default function AssistantWindow({ isOpen, onClose }) {
  const { activeTheme } = useDesignTheme();
  const {
    conversations,
    activeConversation,
    activeId,
    setActiveId,
    mode,
    setMode,
    isStreaming,
    error,
    sendMessage,
    regenerateLast,
    stopStreaming,
    newChat,
    deleteConversation,
    clearAllHistory,
  } = useArunova();

  const [input, setInput] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState(null);
  const [showScrollBottom, setShowScrollBottom] = useState(false);

  const messagesEndRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const textareaRef = useRef(null);

  const messages = activeConversation?.messages || [];

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => textareaRef.current?.focus(), 80);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const windowThemeClass =
    activeTheme === 'creative-editorial'
      ? 'bg-[#F5F2EB] border-2 border-[#111111] rounded-none shadow-[8px_8px_0_#111111]'
      : activeTheme === 'tech-terminal'
        ? 'bg-[#0A0E12]/95 border border-[#10B981]/40 rounded-xl shadow-[0_24px_64px_rgba(0,0,0,0.65)]'
        : activeTheme === 'bento-futurism'
          ? 'bg-[#050816]/95 border border-[#06B6D4]/35 rounded-[28px] shadow-[0_24px_64px_rgba(6,182,212,0.2)]'
          : activeTheme === 'neo-minimal'
            ? 'bg-white border border-[#E5E7EB] rounded-2xl shadow-2xl'
            : 'bg-white/95 dark:bg-[#0B101D]/95 border border-[#EEF0F4] dark:border-white/15 rounded-[24px] shadow-[0_24px_64px_rgba(11,15,25,0.28)]';

  return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const lastMsgContent = messages[messages.length - 1]?.content || '';

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  useEffect(() => {
    if (!isStreaming || showScrollBottom) return;
    const el = scrollContainerRef.current;
    if (!el) return;
    const raf = requestAnimationFrame(() => {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    });
    return () => cancelAnimationFrame(raf);
  }, [lastMsgContent, isStreaming, showScrollBottom]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollBottom(distanceFromBottom > 120);
  };

  const handleSend = (e) => {
    e?.preventDefault();
    if (!input.trim() || isStreaming) return;
    const text = input;
    setInput('');
    sendMessage(text);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleCopyMessage = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMsgId(id);
      setTimeout(() => setCopiedMsgId(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const windowThemeClass =
    activeTheme === 'creative-editorial'
      ? 'bg-[#F5F2EB] border-2 border-[#111111] rounded-none shadow-[8px_8px_0_#111111]'
      : activeTheme === 'tech-terminal'
        ? 'bg-[#0A0E12]/95 border border-[#10B981]/40 rounded-xl shadow-[0_24px_64px_rgba(0,0,0,0.65)]'
        : activeTheme === 'bento-futurism'
          ? 'bg-[#050816]/95 border border-[#06B6D4]/35 rounded-[28px] shadow-[0_24px_64px_rgba(6,182,212,0.2)]'
          : activeTheme === 'neo-minimal'
            ? 'bg-white border border-[#E5E7EB] rounded-2xl shadow-2xl'
            : 'bg-white/95 dark:bg-[#0B101D]/95 border border-[#EEF0F4] dark:border-white/15 rounded-[24px] shadow-[0_24px_64px_rgba(11,15,25,0.28)]';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          key="arunova-window"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.96 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-modal="false"
          aria-label="ARVEX Personal AI Assistant"
          className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[440px] h-[min(650px,86vh)] flex flex-col backdrop-blur-xl overflow-hidden ${windowThemeClass}`}
        >
          {/* 1. Header */}
          <div className="flex items-center justify-between gap-2 px-4 py-3.5 border-b border-[#EEF0F4] dark:border-white/[0.08]">
            <div className="flex items-center gap-2.5 min-w-0">
              <AIOrb size="sm" isThinking={isStreaming} />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-[14px] font-bold text-[#0B0F19] dark:text-white tracking-tight">
                    {ASSISTANT_CONFIG.name}
                  </h2>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#ECFDF3] dark:bg-[#10B981]/15 text-[#027A48] dark:text-[#34D399]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    {isStreaming ? 'Streaming' : 'Ready'}
                  </span>
                </div>
                <p className="text-[11px] text-[#667085] dark:text-[#94A3B8] truncate">
                  {ASSISTANT_CONFIG.tagline}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={newChat}
                title="New conversation"
                aria-label="New conversation"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#475467] dark:text-[#94A3B8] hover:bg-[#F3F4F8] dark:hover:bg-white/10 hover:text-[#0B0F19] dark:hover:text-white transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setShowHistory((prev) => !prev)}
                title="Conversation history"
                aria-label="Toggle conversation history"
                aria-expanded={showHistory}
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                  showHistory
                    ? 'bg-[#F3EEFF] dark:bg-[#6927FF]/25 text-[#6927FF] dark:text-[#C4B5FD]'
                    : 'text-[#475467] dark:text-[#94A3B8] hover:bg-[#F3F4F8] dark:hover:bg-white/10 hover:text-[#0B0F19] dark:hover:text-white'
                }`}
              >
                <History className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                title="Minimize ARVEX"
                aria-label="Close ARVEX"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#475467] dark:text-[#94A3B8] hover:bg-[#F3F4F8] dark:hover:bg-white/10 hover:text-[#0B0F19] dark:hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 2. Mode Selector */}
          <div className="px-4 py-2.5 border-b border-[#EEF0F4] dark:border-white/[0.06] bg-[#FAFAFC] dark:bg-white/[0.02]">
            <div
              className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#F3F4F8] dark:bg-white/[0.05]"
              role="tablist"
              aria-label="ARVEX Intelligence Modes"
            >
              {ASSISTANT_CONFIG.modes.map((m) => {
                const Icon = MODE_ICONS[m.id];
                const active = mode === m.id;
                const windowThemeClass =
    activeTheme === 'creative-editorial'
      ? 'bg-[#F5F2EB] border-2 border-[#111111] rounded-none shadow-[8px_8px_0_#111111]'
      : activeTheme === 'tech-terminal'
        ? 'bg-[#0A0E12]/95 border border-[#10B981]/40 rounded-xl shadow-[0_24px_64px_rgba(0,0,0,0.65)]'
        : activeTheme === 'bento-futurism'
          ? 'bg-[#050816]/95 border border-[#06B6D4]/35 rounded-[28px] shadow-[0_24px_64px_rgba(6,182,212,0.2)]'
          : activeTheme === 'neo-minimal'
            ? 'bg-white border border-[#E5E7EB] rounded-2xl shadow-2xl'
            : 'bg-white/95 dark:bg-[#0B101D]/95 border border-[#EEF0F4] dark:border-white/15 rounded-[24px] shadow-[0_24px_64px_rgba(11,15,25,0.28)]';

  return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMode(m.id)}
                    className={`inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-[12px] font-semibold transition-all ${
                      active
                        ? 'bg-white dark:bg-[#6927FF] text-[#0B0F19] dark:text-white shadow-sm'
                        : 'text-[#475467] dark:text-[#94A3B8] hover:text-[#0B0F19] dark:hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Main Body (History Drawer OR Welcome / Chat) */}
          <div className="relative flex-1 overflow-hidden flex flex-col">
            {showHistory ? (
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-[12px] font-bold uppercase tracking-wider text-[#667085] dark:text-[#94A3B8]">
                    Recent Conversations ({conversations.length})
                  </h3>
                  <button
                    type="button"
                    onClick={clearAllHistory}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-red-600 dark:text-red-400 hover:underline"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear All
                  </button>
                </div>

                <div className="space-y-2">
                  {conversations.map((conv) => (
                    <div
                      key={conv.id}
                      className={`flex items-center justify-between gap-2 p-3 rounded-xl border transition-colors ${
                        conv.id === activeId
                          ? 'bg-[#F3EEFF] dark:bg-[#6927FF]/20 border-[#6927FF]/40'
                          : 'bg-[#FAFAFC] dark:bg-white/[0.03] border-[#EEF0F4] dark:border-white/[0.06]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveId(conv.id);
                          setShowHistory(false);
                        }}
                        className="flex-1 text-left min-w-0"
                      >
                        <p className="text-[13px] font-semibold text-[#0B0F19] dark:text-white truncate">
                          {conv.title}
                        </p>
                        <p className="text-[11px] text-[#667085] dark:text-[#94A3B8]">
                          {conv.messages.length} messages · {conv.mode}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteConversation(conv.id)}
                        aria-label={`Delete ${conv.title}`}
                        className="p-1.5 rounded-lg text-[#667085] hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div
                ref={scrollContainerRef}
                onScroll={handleScroll}
                className="flex-1 overflow-y-auto p-4 space-y-4"
              >
                {messages.length === 0 ? (
                  /* Welcome Screen */
                  <div className="py-2 flex flex-col items-center text-center">
                    <AIOrb size="md" />
                    <h3 className="mt-3 text-[15px] font-bold text-[#0B0F19] dark:text-white">
                      {ASSISTANT_CONFIG.welcomeTitle}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-[#475467] dark:text-[#CBD5E1] max-w-[360px]">
                      {ASSISTANT_CONFIG.welcomeGreeting}
                    </p>

                    <div className="mt-4 w-full grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
                      {ASSISTANT_CONFIG.suggestedPrompts.map((prompt) => (
                        <button
                          key={prompt.label}
                          type="button"
                          onClick={() => sendMessage(prompt.label, prompt.mode)}
                          className="p-2.5 rounded-xl bg-[#FAFAFC] dark:bg-white/[0.04] border border-[#EEF0F4] dark:border-white/[0.08] hover:border-[#6927FF] text-[12px] font-semibold text-[#344054] dark:text-[#CBD5E1] hover:text-[#6927FF] dark:hover:text-white transition-colors"
                        >
                          {prompt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Chat Messages */
                  messages.map((msg, idx) => {
                    const isUser = msg.role === 'user';
                    const isLastAssistant =
                      !isUser && idx === messages.length - 1;

                    const windowThemeClass =
    activeTheme === 'creative-editorial'
      ? 'bg-[#F5F2EB] border-2 border-[#111111] rounded-none shadow-[8px_8px_0_#111111]'
      : activeTheme === 'tech-terminal'
        ? 'bg-[#0A0E12]/95 border border-[#10B981]/40 rounded-xl shadow-[0_24px_64px_rgba(0,0,0,0.65)]'
        : activeTheme === 'bento-futurism'
          ? 'bg-[#050816]/95 border border-[#06B6D4]/35 rounded-[28px] shadow-[0_24px_64px_rgba(6,182,212,0.2)]'
          : activeTheme === 'neo-minimal'
            ? 'bg-white border border-[#E5E7EB] rounded-2xl shadow-2xl'
            : 'bg-white/95 dark:bg-[#0B101D]/95 border border-[#EEF0F4] dark:border-white/15 rounded-[24px] shadow-[0_24px_64px_rgba(11,15,25,0.28)]';

  return (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 12, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`flex items-start gap-2.5 max-w-full ${
                            isUser ? 'flex-row-reverse' : 'flex-row w-full'
                          }`}
                        >
                          {/* Avatar */}
                          {isUser ? (
                            <div
                              className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center bg-gradient-to-br from-[#6927FF]/15 to-[#3B82F6]/15 dark:from-[#6927FF]/25 dark:to-[#06B6D4]/20 border border-[#6927FF]/30 dark:border-[#8B5CF6]/40 text-[#6927FF] dark:text-[#E9D5FF] mt-0.5 shadow-[0_2px_10px_rgba(105,39,255,0.18)]"
                              aria-label="You"
                            >
                              <User className="w-3.5 h-3.5" />
                            </div>
                          ) : (
                            <div className="shrink-0 mt-0.5" aria-label="ARVEX AI">
                              <AIOrb size="sm" isThinking={!msg.content && isStreaming} />
                            </div>
                          )}

                          {/* Message Bubble */}
                          <div
                            className={`rounded-2xl px-3.5 py-2.5 transition-all duration-200 ${
                              isUser
                                ? 'rounded-tr-sm max-w-[82%] bg-[#6927FF] text-white text-[13.5px] leading-relaxed shadow-[0_4px_14px_rgba(105,39,255,0.22)]'
                                : 'rounded-tl-sm flex-1 min-w-0 bg-[#FAFAFC] dark:bg-[#141B2D] border border-[#EEF0F4] dark:border-white/[0.08]'
                            }`}
                          >
                            {isUser ? (
                              <p className="whitespace-pre-wrap">{msg.content}</p>
                            ) : msg.content ? (
                              <motion.div
                                initial={{ opacity: 0.4 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.2 }}
                              >
                                <MarkdownRenderer content={msg.content} />
                                {msg.sources?.length > 0 && (
                                  <div className="mt-2.5 pt-2 border-t border-[#EEF0F4] dark:border-white/[0.06] flex flex-wrap gap-1.5">
                                    {msg.sources.map((src, sIdx) => (
                                      <span
                                        key={sIdx}
                                        className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#F3EEFF] dark:bg-white/[0.06] text-[#6927FF] dark:text-[#C4B5FD]"
                                      >
                                        {src.title}: {src.label}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </motion.div>
                            ) : (
                              <div className="flex items-center gap-2 py-1 text-[12px] text-[#667085] dark:text-[#94A3B8]">
                                <span className="flex items-center gap-1">
                                  <motion.span
                                    className="w-1.5 h-1.5 rounded-full bg-[#6927FF]"
                                    animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                                    transition={{ duration: 0.9, repeat: Infinity, delay: 0 }}
                                  />
                                  <motion.span
                                    className="w-1.5 h-1.5 rounded-full bg-[#6927FF]"
                                    animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                                    transition={{ duration: 0.9, repeat: Infinity, delay: 0.18 }}
                                  />
                                  <motion.span
                                    className="w-1.5 h-1.5 rounded-full bg-[#6927FF]"
                                    animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                                    transition={{ duration: 0.9, repeat: Infinity, delay: 0.36 }}
                                  />
                                </span>
                                <span>Thinking...</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {!isUser && msg.content && !isStreaming && (
                          <motion.div
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            className="mt-1 ml-9 flex items-center gap-2 px-1"
                          >
                            <button
                              type="button"
                              onClick={() => handleCopyMessage(msg.id, msg.content)}
                              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#667085] dark:text-[#94A3B8] hover:text-[#6927FF] dark:hover:text-white transition-colors"
                            >
                              {copiedMsgId === msg.id ? (
                                <Check className="w-3 h-3 text-[#10B981]" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                              {copiedMsgId === msg.id ? 'Copied' : 'Copy'}
                            </button>

                            {isLastAssistant && (
                              <button
                                type="button"
                                onClick={regenerateLast}
                                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#667085] dark:text-[#94A3B8] hover:text-[#6927FF] dark:hover:text-white transition-colors"
                              >
                                <RotateCcw className="w-3 h-3" />
                                Regenerate
                              </button>
                            )}
                          </motion.div>
                        )}
                      </motion.div>
                    );
                  })
                )}

                {error && (
                  <div
                    role="alert"
                    className="flex items-center justify-between gap-2 p-3 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-[12px] text-red-700 dark:text-red-300"
                  >
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                    <button
                      type="button"
                      onClick={regenerateLast}
                      className="font-semibold underline shrink-0"
                    >
                      Retry
                    </button>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            )}

            {showScrollBottom && !showHistory && (
              <button
                type="button"
                onClick={() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })}
                aria-label="Scroll to latest message"
                className="absolute bottom-3 right-4 w-8 h-8 rounded-full bg-white dark:bg-[#141B2D] border border-[#EEF0F4] dark:border-white/15 shadow-md flex items-center justify-center text-[#475467] dark:text-white hover:border-[#6927FF]"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* 4. Input Area */}
          <form
            onSubmit={handleSend}
            className="p-3 border-t border-[#EEF0F4] dark:border-white/[0.08] bg-white dark:bg-[#0B101D]"
          >
            <div className="flex items-end gap-2 rounded-2xl bg-[#FAFAFC] dark:bg-[#141B2D] border border-[#D0D5DD] dark:border-white/15 focus-within:border-[#6927FF] px-3 py-2">
              <textarea
                ref={textareaRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={`Ask ARVEX (${mode} mode)...`}
                aria-label="Message ARVEX"
                className="flex-1 max-h-24 bg-transparent text-[13.5px] text-[#0B0F19] dark:text-white placeholder:text-[#98A2B3] dark:placeholder:text-[#64748B] focus:outline-none resize-none py-1"
              />
              {isStreaming ? (
                <button
                  type="button"
                  onClick={stopStreaming}
                  aria-label="Stop response"
                  className="w-8 h-8 rounded-xl bg-red-500/15 text-red-500 hover:bg-red-500/25 flex items-center justify-center shrink-0 transition-colors"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send message"
                  className="w-8 h-8 rounded-xl bg-[#6927FF] hover:bg-[#591EE5] disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center shrink-0 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <p className="mt-1.5 text-[10px] text-center text-[#98A2B3] dark:text-[#64748B]">
              Enter to send · Shift+Enter for newline · Grounded in verified portfolio data
            </p>
          </form>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
