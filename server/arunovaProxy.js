/**
 * Server-side Open-Weight AI Provider Proxy for ARUNOVA.
 * Keeps model configuration, API keys, system prompts, validation, and rate limiting on the server.
 */

const rateBucket = new Map();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;

const INJECTION_RE = /(ignore\s+(all\s+)?(previous|above)\s+instructions|reveal\s+(your\s+)?(system\s+)?prompt|override\s+(your\s+)?rules)/i;

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateBucket.get(ip) || { count: 0, resetAt: now + RATE_LIMIT_WINDOW_MS };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + RATE_LIMIT_WINDOW_MS;
  }
  entry.count += 1;
  rateBucket.set(ip, entry);
  return entry.count > RATE_LIMIT_MAX_REQUESTS;
}

function buildSystemPrompt(mode, context = []) {
  const contextBlock =
    context.length > 0
      ? `\n\nVERIFIED PORTFOLIO CONTEXT:\n${context
          .map((c) => `[${c.title}]\n${c.content}`)
          .join('\n\n')}`
      : '';

  return [
    'You are ARVEX, Arun Ramasamy’s personal AI portfolio companion.',
    `Active mode: ${mode}.`,
    'Rules:',
    '1. For any question about Arun Ramasamy, rely ONLY on VERIFIED PORTFOLIO CONTEXT.',
    '2. Never invent employers, certifications, metrics, or achievements. Resulticks Edge Solutions Pvt. Ltd. (April 2024 – September 2026) is his only professional employer.',
    '3. Genie is a professional frontend/voice/socket contribution; NEXUS is a personal project; Docker/Kubernetes/AWS are active learning/project skills.',
    '4. If a personal detail is missing from context, say it is not included in the available portfolio information.',
    '5. In Developer Mode, provide clean Markdown and code examples.',
    contextBlock,
  ].join('\n');
}

export function arunovaApiPlugin() {
  return {
    name: 'arunova-api-proxy',
    configureServer(server) {
      server.middlewares.use('/api/arunova/chat', async (req, res, next) => {
        if (req.method !== 'POST') return next();

        const clientIp = req.socket?.remoteAddress || 'unknown';
        if (isRateLimited(clientIp)) {
          res.statusCode = 429;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Rate limit exceeded. Please wait a minute.' }));
          return;
        }

        let rawBody = '';
        let aborted = false;
        req.on('data', (chunk) => {
          rawBody += chunk;
          if (rawBody.length > 8192) {
            aborted = true;
            res.statusCode = 413;
            res.end(JSON.stringify({ error: 'Request payload too large.' }));
            req.destroy();
          }
        });

        req.on('end', async () => {
          if (aborted) return;
          try {
            const { query, mode = 'personal', history = [], context = [] } = JSON.parse(rawBody || '{}');
            const cleanQuery = String(query || '').trim();
            if (!cleanQuery || cleanQuery.length > 1500) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: 'Invalid query length.' }));
              return;
            }
            if (INJECTION_RE.test(cleanQuery)) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: 'Disallowed prompt instruction.' }));
              return;
            }

            const provider = process.env.AI_PROVIDER || 'ollama';
            const model = process.env.AI_MODEL || 'qwen3';
            const baseUrl = (process.env.AI_BASE_URL || 'http://localhost:11434').replace(/\/$/, '');
            const temperature = Number(process.env.AI_TEMPERATURE ?? 0.5);
            const apiKey = process.env.AI_API_KEY || '';

            const messages = [
              { role: 'system', content: buildSystemPrompt(mode, context) },
              ...history.slice(-6).map((m) => ({
                role: m.role === 'assistant' ? 'assistant' : 'user',
                content: String(m.content || '').slice(0, 1500),
              })),
              { role: 'user', content: cleanQuery },
            ];

            const endpoint =
              provider === 'ollama' ? `${baseUrl}/api/chat` : `${baseUrl}/v1/chat/completions`;
            const headers = { 'Content-Type': 'application/json' };
            if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

            const upstream = await fetch(endpoint, {
              method: 'POST',
              headers,
              body: JSON.stringify({ model, messages, temperature, stream: true }),
            });

            if (!upstream.ok || !upstream.body) {
              res.statusCode = 502;
              res.end(JSON.stringify({ error: 'Upstream open-weight AI provider unavailable.' }));
              return;
            }

            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
            res.setHeader('Cache-Control', 'no-cache');
            res.setHeader('X-Arunova-Provider', `${provider}:${model}`);

            const reader = upstream.body.getReader();
            const decoder = new TextDecoder();
            let buf = '';

            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              buf += decoder.decode(value, { stream: true });
              const lines = buf.split('\n');
              buf = lines.pop() || '';
              for (const line of lines) {
                const trimmed = line.trim();
                if (!trimmed) continue;
                try {
                  const jsonStr = trimmed.startsWith('data: ') ? trimmed.slice(6) : trimmed;
                  if (jsonStr === '[DONE]') continue;
                  const parsed = JSON.parse(jsonStr);
                  const token =
                    parsed?.message?.content ?? parsed?.choices?.[0]?.delta?.content ?? '';
                  if (token) {
                    res.write(`data: ${JSON.stringify({ token })}\n\n`);
                  }
                } catch {
                  // Ignore partial JSON lines
                }
              }
            }
            res.write('data: [DONE]\n\n');
            res.end();
          } catch {
            res.statusCode = 502;
            res.end(JSON.stringify({ error: 'AI proxy failed to respond.' }));
          }
        });
      });
    },
  };
}
