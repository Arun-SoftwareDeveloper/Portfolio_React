export const ASSISTANT_CONFIG = {
  name: 'ARVEX',
  tagline: 'Verified Engineering. Instant Intelligence.',
  welcomeTitle: "Hi, I'm ARVEX — Arun's AI Twin.",
  welcomeGreeting:
    "Skip the scrolling. Ask me about Arun's nearly 3 years at Resulticks, Genie & RESUL impact, NEXUS architecture, or test my live tech & general knowledge.",
  modes: [
    {
      id: 'personal',
      label: 'Personal',
      fullLabel: 'Personal Mode',
      description: 'Verified answers about Arun, Resulticks, Genie, RESUL, and NEXUS.',
    },
    {
      id: 'knowledge',
      label: 'Knowledge',
      fullLabel: 'Knowledge Mode',
      description: 'General knowledge, CS fundamentals, science, history & live weather.',
    },
    {
      id: 'developer',
      label: 'Developer',
      fullLabel: 'Developer Mode',
      description: 'Code snippets, architecture, React/Next.js, DevOps & RAG explanations.',
    },
  ],
  suggestedPrompts: [
    { label: 'Why hire Arun? (30s pitch)', mode: 'personal' },
    { label: 'Genie & RESUL impact', mode: 'personal' },
    { label: 'Explain NEXUS architecture', mode: 'personal' },
    { label: 'React & WebSocket patterns', mode: 'developer' },
    { label: 'How does RAG + MCP work?', mode: 'developer' },
    { label: 'Weather in Bengaluru today', mode: 'knowledge' },
  ],
  maxConversations: 20,
  maxPromptLength: 1500,
};
