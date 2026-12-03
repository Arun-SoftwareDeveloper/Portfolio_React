import {
  sanitizeUserQuery,
  hasPromptInjection,
  retrievePersonalContext,
} from './retrievalService';
import { runWeatherTool, runWikipediaTool } from './mcpTools';

const DEVELOPER_TOPICS = [
  {
    match: ['react', 'hook', 'useeffect', 'component', 'server component'],
    answer: `### React & Next.js Engineering Pattern

Here is a clean pattern for separating **Server Route shells** from **Client Interactive Islands** in Next.js App Router:

\`\`\`tsx
// app/shop/[category]/page.tsx (Server Component)
import ProductList from './ProductList';

export default async function CategoryPage({ params }: { params: { category: string } }) {
  return (
    <section>
      <h1 className="text-2xl font-bold capitalize">{params.category}</h1>
      <ProductList category={params.category} />
    </section>
  );
}
\`\`\`

| Concern | Server Component | Client Component |
| :--- | :--- | :--- |
| Data & Metadata | Runs on server, zero client bundle | Avoid heavy secrets |
| State & Events | Not supported | \`useState\`, \`useEffect\`, handlers |
| Streaming | Pairs with \`loading.tsx\` | Hydrates interactively |`,
  },
  {
    match: ['websocket', 'socket', 'stream', 'realtime', 'real-time'],
    answer: `### Resilient WebSocket Client Pattern

When integrating real-time streams (such as voice or AI assistant UIs), isolate connection lifecycle inside a reusable adapter with clean teardown and exponential backoff:

\`\`\`ts
export function createSocketClient(url: string, onMessage: (data: unknown) => void) {
  let ws: WebSocket | null = null;
  let retries = 0;

  const connect = () => {
    ws = new WebSocket(url);
    ws.onopen = () => { retries = 0; };
    ws.onmessage = (event) => onMessage(JSON.parse(event.data));
    ws.onclose = () => {
      const delay = Math.min(1000 * 2 ** retries, 15000);
      retries += 1;
      setTimeout(connect, delay);
    };
  };

  connect();
  return () => ws?.close();
}
\`\`\``,
  },
  {
    match: ['rag', 'llm', 'mcp', 'agent', 'ai', 'prompt', 'tool calling'],
    answer: `### LLM + RAG + MCP Architecture

**ARVEX** combines three layers so answers stay grounded and accurate:

1. **LLM Layer (Open-Weight Provider):** Configurable server-side proxy (\`/api/arunova/chat\`) supporting Ollama (\`qwen3\`, \`gemma\`, \`mistral\`) or OpenAI-compatible endpoints.
2. **RAG Layer (Personal Knowledge):** Word-boundary intent detection + relevance-scored retrieval over verified portfolio documents (\`Resulticks\`, \`Genie\`, \`RESUL\`, \`NEXUS\`).
3. **MCP-Style Tool Layer:** Schema-bounded read-only tools (\`weather_lookup\`, \`wikipedia_search\`) with explicit source and timestamp attribution.`,
  },
  {
    match: ['docker', 'kubernetes', 'k8s', 'aws', 'ci/cd', 'github actions', 'redis', 'mongodb'],
    answer: `### Modern Full-Stack & Containerisation Overview

For a monorepo storefront like **NEXUS**:

\`\`\`dockerfile
# Node.js 20 Alpine multi-stage build pattern
FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json turbo.json ./
COPY apps/storefront ./apps/storefront
RUN npm ci && npm run build
CMD ["npm", "run", "start"]
\`\`\`

- **MongoDB / MongoDB Atlas:** Primary document store for catalog, users, and orders.
- **Redis:** Useful for session/catalog caching and background job queues (e.g., transactional emails).
- **CI/CD (GitHub Actions):** Run \`lint\`, \`tsc --noEmit\`, and production build checks on every pull request before container publishing.`,
  },
];

function matchSmallTalk(query) {
  const q = query.toLowerCase().trim();
  if (/^(hi|hello|hey|hii+|hola|namaste|good\s+(morning|afternoon|evening))[\s!?.]*$/i.test(q)) {
    return {
      text: "Hey! I'm **ARVEX**, Arun's AI companion. How can I help you today? You can ask about Arun's work at **Resulticks** (**Genie** & **RESUL**), his **NEXUS** project, coding/architecture questions, or general knowledge.",
      sources: [],
    };
  }
  if (/^(how\s+(are|r)\s+(you|u)|how('?s| is)\s+it\s+going|what'?s\s+up|wassup)[\s!?.]*$/i.test(q)) {
    return {
      text: "I'm doing great, thanks for asking! I'm ready to help you explore **Arun's engineering portfolio**, walk through **system architecture or code**, or look up **general knowledge & live weather**. What would you like to explore?",
      sources: [],
    };
  }
  if (/^(who\s+are\s+you|what\s+are\s+you|what\s+is\s+arvex|what\s+can\s+you\s+do|help)[\s!?.]*$/i.test(q)) {
    return {
      text: "I'm **ARVEX** (*Verified Engineering. Instant Intelligence.*) — Arun Ramasamy's personal AI companion.\n\n- **Personal Mode:** Verified answers about Arun's experience at Resulticks, **Genie**, **RESUL**, **NEXUS**, skills, and education.\n- **Knowledge Mode:** General knowledge, Wikipedia summaries, and live city weather.\n- **Developer Mode:** React, Next.js, TypeScript, WebSockets, Docker, and RAG/MCP patterns.",
      sources: [],
    };
  }
  if (/^(thanks|thank\s+you|thx|ty|cool|great|awesome|ok|okay|bye|goodbye)[\s!?.]*$/i.test(q)) {
    return {
      text: "You're welcome! Let me know anytime if you'd like to explore Arun's projects, download his resume, or send him a message via the Contact form.",
      sources: [],
    };
  }
  return null;
}

function buildVerifiedLocalResponse(query, mode) {
  const q = query.toLowerCase();

  if (hasPromptInjection(query)) {
    return {
      text: "I can't override my verification rules or expose internal system configuration. Ask me anything about Arun's portfolio, software engineering, or general knowledge!",
      sources: [],
    };
  }

  if (mode === 'personal') {
    const docs = retrievePersonalContext(query, 3);
    if (docs.length === 0) {
      return {
        text: "That specific detail is not included in Arun's verified portfolio information. You can ask about his **Resulticks** experience (**Genie** and **RESUL**), his personal **NEXUS** project, his **technical skills**, **ongoing learning**, or **contact details**.",
        sources: [],
      };
    }

    const formatted = docs
      .map((doc) => `### ${doc.title}\n${doc.content}`)
      .join('\n\n');

    return {
      text: formatted,
      sources: docs.map((d) => ({ title: 'RAG', label: `${d.category} · ${d.title}` })),
    };
  }

  if (mode === 'developer') {
    const matched = DEVELOPER_TOPICS.find((t) =>
      t.match.some((kw) => q.includes(kw))
    );
    if (matched) {
      return {
        text: matched.answer,
        sources: [{ title: 'Developer Reference', label: 'ARVEX Engineering Guide' }],
      };
    }
    return {
      text: `### Developer Mode\n\nI can help with **React.js, Next.js App Router, TypeScript, Node.js, Express, MongoDB, Redis, WebSockets, Docker, Kubernetes, AWS, CI/CD, System Design, LLM, RAG, and MCP architecture**.\n\nTry asking:\n- *"Explain LLM, RAG, and MCP architecture"*\n- *"Show a resilient WebSocket client pattern"*\n- *"How do Server and Client Components split in Next.js?"*`,
      sources: [],
    };
  }

  return null;
}

async function streamTextSmoothly(text, onToken, signal, chunkWords = 2, delayMs = 14) {
  const tokens = text.split(/(\s+)/);
  let streamed = '';
  let wordCount = 0;

  for (let i = 0; i < tokens.length; i += 1) {
    if (signal?.aborted) break;
    streamed += tokens[i];
    if (tokens[i].trim().length > 0) {
      wordCount += 1;
    }
    if (wordCount >= chunkWords || i === tokens.length - 1) {
      onToken(streamed);
      wordCount = 0;
      if (i < tokens.length - 1) {
        await new Promise((r) => setTimeout(r, delayMs));
      }
    }
  }
}

export async function streamArunovaResponse({
  query,
  mode,
  history = [],
  onToken,
  onMeta,
  signal,
}) {
  const cleanQuery = sanitizeUserQuery(query);
  if (!cleanQuery) {
    throw new Error('Please enter a question before sending.');
  }

  // 0. Handle common conversational greetings & small-talk naturally across all modes
  const smallTalk = matchSmallTalk(cleanQuery);
  if (smallTalk) {
    onMeta?.({ provider: 'arvex-conversational', sources: smallTalk.sources });
    await streamTextSmoothly(smallTalk.text, onToken, signal, 2, 14);
    return smallTalk.text;
  }

  // 1. Check MCP-style live tools first for weather / real-time lookups
  const isWeatherQuery = /\b(weather|wheather|temperature|forecast)\b/i.test(cleanQuery);
  if (isWeatherQuery) {
    const weatherResult = await runWeatherTool(cleanQuery, signal);
    if (weatherResult?.handled) {
      onMeta?.({ provider: 'mcp-tool', sources: weatherResult.sources });
      await streamTextSmoothly(weatherResult.text, onToken, signal, 2, 14);
      return weatherResult.text;
    }
  }

  const retrievedDocs = mode === 'personal' ? retrievePersonalContext(cleanQuery, 3) : [];

  // 2. Try server-side open-weight LLM provider (/api/arunova/chat) if running
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    if (signal) {
      signal.addEventListener('abort', () => controller.abort(), { once: true });
    }

    const res = await fetch('/api/arunova/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        query: cleanQuery,
        mode,
        history: history.slice(-6).map((m) => ({ role: m.role, content: m.content })),
        context: retrievedDocs.map((d) => ({ title: d.title, content: d.content })),
      }),
    });
    clearTimeout(timeoutId);

    if (res.ok && res.body) {
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('text/event-stream')) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let fullText = '';

        onMeta?.({
          provider: res.headers.get('x-arunova-provider') || 'open-weight-llm',
          sources: retrievedDocs.map((d) => ({ title: 'RAG', label: d.title })),
        });

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';
          for (const line of lines) {
            if (!line.startsWith('data: ')) continue;
            const payload = line.slice(6).trim();
            if (payload === '[DONE]') break;
            try {
              const parsed = JSON.parse(payload);
              if (parsed.token) {
                fullText += parsed.token;
                onToken(fullText);
              }
            } catch {
              // Skip malformed SSE chunk
            }
          }
        }
        if (fullText.trim()) return fullText;
      }
    }
  } catch {
    // Server-side LLM endpoint unavailable; fall back to verified RAG / MCP tools
  }

  // 3. Verified RAG / Developer / MCP Wikipedia Tool fallback
  let fallbackResult = buildVerifiedLocalResponse(cleanQuery, mode);

  if (!fallbackResult && mode === 'knowledge') {
    const wiki = await runWikipediaTool(cleanQuery, signal);
    if (wiki?.handled) {
      fallbackResult = wiki;
    } else {
      fallbackResult = {
        text: `I couldn't find an exact live match for **"${cleanQuery}"**, and I won't guess unverified facts.\n\n- For live weather, include a city (e.g., *"What is the weather in Bengaluru?"*).\n- For Arun's background, switch to **Personal Mode**.\n- For full open-ended LLM answers, run a local **Ollama** model (\`AI_PROVIDER=ollama\`, \`AI_MODEL=qwen3\`).`,
        sources: [],
      };
    }
  }

  if (!fallbackResult) {
    fallbackResult = {
      text: "That query doesn't match Arun's verified portfolio records. Switch to **Knowledge Mode** for general topics or **Developer Mode** for coding questions.",
      sources: [],
    };
  }

  onMeta?.({
    provider: 'verified-rag-mcp',
    sources: fallbackResult.sources,
  });

  await streamTextSmoothly(fallbackResult.text, onToken, signal, 2, 14);
  return fallbackResult.text;
}
