import { RULES, type Turn } from "@/data/agent";
export async function POST(req: Request) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return Response.json({ error: "not configured" }, { status: 503 });
  const body = (await req.json().catch(() => null)) as { turns?: Turn[] } | null;
  const turns = (Array.isArray(body?.turns) ? body.turns : []).slice(-7)
    .filter(t => (t.role === "user" || t.role === "assistant") && typeof t.content === "string")
    .map(t => ({ role: t.role, content: t.content.slice(0, 500) }));
  while (turns[0]?.role === "assistant") turns.shift();
  if (!turns.length) return Response.json({ error: "empty" }, { status: 400 });
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: "claude-haiku-5-5", max_tokens: 250, system: RULES, messages: turns }),
  });
  if (!res.ok) return Response.json({ error: "unavailable" }, { status: 502 });
  const data = (await res.json()) as { content: { type: string; text?: string }[] };
  return Response.json({ text: data.content.map(c => c.text ?? "").join("") });
}
