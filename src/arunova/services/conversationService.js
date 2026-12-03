import { ASSISTANT_CONFIG } from '../config/assistantConfig';

const STORAGE_KEY = 'arunova_conversations_v1';

export function loadConversations() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveConversations(conversations) {
  if (typeof window === 'undefined') return;
  try {
    const trimmed = conversations.slice(0, ASSISTANT_CONFIG.maxConversations);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // Ignore storage quota errors
  }
}

export function createNewConversation(mode = 'personal') {
  return {
    id: `conv_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    title: 'New Conversation',
    mode,
    updatedAt: new Date().toISOString(),
    messages: [],
  };
}
