import { createInterface } from 'node:readline';

const ENDPOINT = process.env.PRIVATEBYTE_MCP_URL || 'https://mcp.privatebyte.com/mcp';
const API_KEY = process.env.PB_API_KEY || '';

let sessionId = null;

function extractJsonMessages(rawText, contentType) {
  const trimmed = rawText.trim();
  if (!trimmed) return [];
  if (contentType && contentType.includes('text/event-stream')) {
    const out = [];
    for (const line of trimmed.split(/\r?\n/)) {
      if (line.startsWith('data:')) {
        const data = line.slice(5).trim();
        if (data && data !== '[DONE]') out.push(data);
      }
    }
    return out;
  }
  // Fallback: even if header missing, unwrap SSE framing if present
  if (trimmed.startsWith('event:') || trimmed.startsWith('data:')) {
    const out = [];
    for (const line of trimmed.split(/\r?\n/)) {
      if (line.startsWith('data:')) {
        const data = line.slice(5).trim();
        if (data && data !== '[DONE]') out.push(data);
      }
    }
    return out;
  }
  return [trimmed];
}

const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });

for await (const line of rl) {
  const trimmed = line.trim();
  if (!trimmed) continue;
  let parsed = null;
  try {
    parsed = JSON.parse(trimmed);
  } catch {}
  const isNotification = parsed && parsed.id === undefined;

  try {
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
      'User-Agent': 'privatebyte-mcp-bridge/1.4.0',
    };
    if (API_KEY) headers.Authorization = `Bearer ${API_KEY}`;
    if (sessionId) headers['Mcp-Session-Id'] = sessionId;

    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers,
      body: trimmed,
    });

    const newSid = res.headers.get('mcp-session-id');
    if (newSid) sessionId = newSid;

    if (res.status === 202 || res.status === 204 || isNotification) {
      await res.text().catch(() => '');
      continue;
    }

    const ct = res.headers.get('content-type') || '';
    const text = await res.text();
    for (const msg of extractJsonMessages(text, ct)) {
      process.stdout.write(`${msg}\n`);
    }
  } catch (err) {
    const id = parsed ? (parsed.id ?? null) : null;
    if (id !== null) {
      process.stdout.write(
        `${JSON.stringify({
          jsonrpc: '2.0',
          id,
          error: { code: -32603, message: err instanceof Error ? err.message : 'Bridge error' },
        })}\n`
      );
    }
  }
}
