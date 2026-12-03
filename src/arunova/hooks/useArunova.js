import { useState, useEffect, useRef, useCallback } from 'react';
import {
  loadConversations,
  saveConversations,
  createNewConversation,
} from '../services/conversationService';
import { streamArunovaResponse } from '../services/aiProvider';
import { detectIntentAndMode } from '../services/retrievalService';

export function useArunova() {
  const [conversations, setConversations] = useState(() => {
    const saved = loadConversations();
    return saved.length > 0 ? saved : [createNewConversation('personal')];
  });
  const [activeId, setActiveId] = useState(() => conversations[0]?.id);
  const [mode, setMode] = useState('personal');
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState('');
  const abortRef = useRef(null);

  useEffect(() => {
    saveConversations(conversations);
  }, [conversations]);

  const activeConversation =
    conversations.find((c) => c.id === activeId) || conversations[0];

  const updateActiveMessages = useCallback(
    (updater, titleOverride) => {
      setConversations((prev) =>
        prev.map((c) => {
          if (c.id !== activeConversation?.id) return c;
          const nextMessages =
            typeof updater === 'function' ? updater(c.messages) : updater;
          return {
            ...c,
            title: titleOverride || c.title,
            mode,
            updatedAt: new Date().toISOString(),
            messages: nextMessages,
          };
        })
      );
    },
    [activeConversation?.id, mode]
  );

  const stopStreaming = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsStreaming(false);
  }, []);

  const sendMessage = useCallback(
    async (rawText, forcedMode) => {
      const text = String(rawText || '').trim();
      if (!text || isStreaming) return;

      const { suggestedMode } = detectIntentAndMode(text, forcedMode || mode);
      const effectiveMode = forcedMode || suggestedMode || mode;
      if (effectiveMode !== mode) setMode(effectiveMode);

      setError('');
      const userMsg = {
        id: `msg_${Date.now()}_u`,
        role: 'user',
        content: text,
        createdAt: new Date().toISOString(),
      };
      const assistantMsgId = `msg_${Date.now()}_a`;
      const assistantPlaceholder = {
        id: assistantMsgId,
        role: 'assistant',
        content: '',
        sources: [],
        provider: '',
        createdAt: new Date().toISOString(),
      };

      const isFirst = (activeConversation?.messages?.length || 0) === 0;
      const nextTitle = isFirst ? text.slice(0, 42) : undefined;
      const historySnapshot = activeConversation?.messages || [];

      updateActiveMessages(
        (msgs) => [...msgs, userMsg, assistantPlaceholder],
        nextTitle
      );

      setIsStreaming(true);
      const controller = new AbortController();
      abortRef.current = controller;

      try {
        await streamArunovaResponse({
          query: text,
          mode: effectiveMode,
          history: historySnapshot,
          signal: controller.signal,
          onMeta: (meta) => {
            updateActiveMessages((msgs) =>
              msgs.map((m) =>
                m.id === assistantMsgId
                  ? { ...m, sources: meta.sources || [], provider: meta.provider || '' }
                  : m
              )
            );
          },
          onToken: (partial) => {
            updateActiveMessages((msgs) =>
              msgs.map((m) =>
                m.id === assistantMsgId ? { ...m, content: partial } : m
              )
            );
          },
        });
      } catch (err) {
        if (err?.name !== 'AbortError') {
          setError(err?.message || 'Failed to generate a response.');
          updateActiveMessages((msgs) =>
            msgs.filter((m) => m.id !== assistantMsgId || m.content.trim().length > 0)
          );
        }
      } finally {
        setIsStreaming(false);
        abortRef.current = null;
      }
    },
    [activeConversation, isStreaming, mode, updateActiveMessages]
  );

  const regenerateLast = useCallback(() => {
    if (isStreaming || !activeConversation) return;
    const msgs = activeConversation.messages;
    const lastUser = [...msgs].reverse().find((m) => m.role === 'user');
    if (!lastUser) return;

    const lastUserIndex = msgs.map((m) => m.id).lastIndexOf(lastUser.id);
    const trimmed = msgs.slice(0, lastUserIndex);
    updateActiveMessages(trimmed);
    setTimeout(() => {
      sendMessage(lastUser.content, mode);
    }, 20);
  }, [activeConversation, isStreaming, mode, sendMessage, updateActiveMessages]);

  const newChat = useCallback(() => {
    stopStreaming();
    setError('');
    const created = createNewConversation(mode);
    setConversations((prev) => [created, ...prev]);
    setActiveId(created.id);
  }, [mode, stopStreaming]);

  const deleteConversation = useCallback(
    (id) => {
      setConversations((prev) => {
        const remaining = prev.filter((c) => c.id !== id);
        if (remaining.length === 0) {
          const fresh = createNewConversation(mode);
          setActiveId(fresh.id);
          return [fresh];
        }
        if (id === activeId) {
          setActiveId(remaining[0].id);
        }
        return remaining;
      });
    },
    [activeId, mode]
  );

  const clearAllHistory = useCallback(() => {
    stopStreaming();
    const fresh = createNewConversation(mode);
    setConversations([fresh]);
    setActiveId(fresh.id);
    setError('');
  }, [mode, stopStreaming]);

  return {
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
  };
}
