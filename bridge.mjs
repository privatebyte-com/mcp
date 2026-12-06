import { createInterface } from 'node:readline';

const ENDPOINT = process.env.PRIVATEBYTE_MCP_URL || 'https://mcp.privatebyte.com';
const API_KEY = process.env.PB_API_KEY || '';

const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });

for await (const line of rl) {
  const trimmed = line.trim();
  if (!trimmed) continue;
  try {
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };
    if (API_KEY) headers.Authorization = `Bearer ${API_KEY}`;

    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers,
      body: trimmed,
    });
    const text = await res.text();
    if (text.trim()) {
      process.stdout.write(`${text.trim()}\n`);
    }
  } catch (err) {
    let id = null;
    try {
      id = JSON.parse(trimmed).id ?? null;
    } catch {}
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
