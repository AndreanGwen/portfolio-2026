import { systemInstruction } from "@/lib/chat/profile";
import { NextRequest } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MODEL = process.env.GEMINI_MODEL ?? "gemini-3.5-flash-lite";
const MAX_MESSAGES = 12;
const MAX_CHARS = 800;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 20;

type ChatRole = "user" | "assistant";

type IncomingMessage = {
  role: ChatRole;
  content: string;
};

const hits = new Map<string, number[]>();

function clientKey(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "local";
}

function limited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

function parseMessages(body: unknown): IncomingMessage[] | null {
  if (!body || typeof body !== "object" || !("messages" in body)) return null;
  const messages = (body as { messages: unknown }).messages;
  if (!Array.isArray(messages) || messages.length === 0) return null;
  if (messages.length > MAX_MESSAGES) return null;

  const parsed: IncomingMessage[] = [];
  for (const item of messages) {
    if (!item || typeof item !== "object") return null;
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string") return null;
    const text = content.trim();
    if (!text || text.length > MAX_CHARS) return null;
    parsed.push({ role, content: text });
  }

  if (parsed[parsed.length - 1]?.role !== "user") return null;
  return parsed;
}

function replyText(payload: unknown) {
  if (!payload || typeof payload !== "object") return "";
  const record = payload as {
    output_text?: unknown;
    steps?: unknown;
  };
  if (typeof record.output_text === "string" && record.output_text.trim()) {
    return record.output_text.trim();
  }
  if (!Array.isArray(record.steps)) return "";

  const chunks: string[] = [];
  for (const step of record.steps) {
    if (!step || typeof step !== "object") continue;
    if ((step as { type?: unknown }).type !== "model_output") continue;
    const content = (step as { content?: unknown }).content;
    if (typeof content === "string") {
      chunks.push(content);
      continue;
    }
    if (!Array.isArray(content)) continue;
    for (const block of content) {
      if (
        block &&
        typeof block === "object" &&
        (block as { type?: unknown }).type === "text" &&
        typeof (block as { text?: unknown }).text === "string"
      ) {
        chunks.push((block as { text: string }).text);
      }
    }
  }
  return chunks.join("\n").trim();
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json(
      {
        error:
          "Chat belum dikonfigurasi. Tambahkan GEMINI_API_KEY di environment server.",
      },
      { status: 503 }
    );
  }

  if (limited(clientKey(request))) {
    return Response.json(
      {
        error:
          "Terlalu banyak pesan. Coba lagi beberapa menit lagi. / Too many messages. Try again in a few minutes.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const messages = parseMessages(body);
  if (!messages) {
    return Response.json(
      { error: "Pesan tidak valid. / Invalid message." },
      { status: 400 }
    );
  }

  const input = messages.map((message) => ({
    type: message.role === "user" ? "user_input" : "model_output",
    content: [{ type: "text", text: message.content }],
  }));

  const gemini = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/interactions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
        "Api-Revision": "2026-05-20",
      },
      body: JSON.stringify({
        model: MODEL,
        store: false,
        system_instruction: systemInstruction,
        input,
        generation_config: {
          max_output_tokens: 500,
          thinking_level: "minimal",
          thinking_summaries: "none",
        },
      }),
    }
  );

  const payload = (await gemini.json().catch(() => null)) as
    | { error?: { message?: string }; status?: string }
    | null;

  if (!gemini.ok || payload?.status === "failed") {
    const detail =
      payload && "error" in payload && payload.error?.message
        ? payload.error.message
        : "Gemini request failed.";
    return Response.json(
      { error: `Tidak bisa menjawab sekarang. ${detail}` },
      { status: 502 }
    );
  }

  const reply = replyText(payload);
  if (!reply) {
    return Response.json(
      { error: "Jawaban kosong dari model. Coba kirim ulang." },
      { status: 502 }
    );
  }

  return Response.json({ reply });
}
