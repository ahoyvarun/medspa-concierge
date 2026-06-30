// api/chat.js — runs on the server, never in the visitor's browser.
// It holds your Anthropic API key safely and forwards the conversation to Claude.
// The key lives in an environment variable you set in your host's dashboard —
// it is NEVER written in this file or sent to the browser.

export default async function handler(req, res) {
  // allow the widget to be embedded on a client's domain later
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });

  try {
    const { system, messages } = typeof req.body === "string" ? JSON.parse(req.body) : req.body;

    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,   // <-- set this in your host's settings
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",  // fast + cheap; swap to claude-sonnet-4-6 for richer replies
        max_tokens: 1000,
        system,
        messages
      })
    });

    const data = await r.json();
    // pass Anthropic's real status through instead of masking errors as 200
    return res.status(r.ok ? 200 : r.status).json(data);
  } catch (e) {
    return res.status(500).json({ error: "proxy_error" });
  }
}
