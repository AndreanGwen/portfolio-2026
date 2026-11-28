"use client";

import { useStateContext } from "@/context/StateContext";
import { MessageCircle, Send, X } from "lucide-react";
import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const suggestions = [
  "Siapa AndreanGwen?",
  "What projects has he built?",
  "Bagaimana cara menghubunginya?",
];

function safeHttpUrl(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol === "http:" || url.protocol === "https:") return url.href;
  } catch {
    return null;
  }
  return null;
}

function renderMessage(content: string) {
  const pattern =
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s)]+)/g;
  const nodes: ReactNode[] = [];
  let last = 0;
  let key = 0;

  for (const match of content.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > last) nodes.push(content.slice(last, index));

    const href = safeHttpUrl(match[2] ?? match[3]);
    if (href) {
      nodes.push(
        <a
          key={key++}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-target cursor-none underline"
        >
          {match[1] || href}
        </a>
      );
    } else {
      nodes.push(match[0]);
    }
    last = index + match[0].length;
  }

  if (last < content.length) nodes.push(content.slice(last));
  return nodes;
}

const welcome: ChatMessage = {
  role: "assistant",
  content:
    "Hai, saya asisten portfolio AndreanGwen. Tanya tentang skill, proyek, atau cara menghubunginya — dalam Bahasa Indonesia atau English.",
};

export default function ChatWidget() {
  const { _dark_mode } = useStateContext();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([welcome]);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!open) return;
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
    inputRef.current?.focus();
  }, [open, messages, pending]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || pending) return;

    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setInput("");
    setPending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next
            .filter((message) => message !== welcome)
            .map(({ role, content: message }) => ({ role, content: message })),
        }),
      });
      const data = (await response.json()) as {
        reply?: string;
        error?: string;
      };
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            data.reply ||
            data.error ||
            "Maaf, saya tidak bisa menjawab sekarang.",
        },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: "Koneksi gagal. Coba lagi sebentar.",
        },
      ]);
    } finally {
      setPending(false);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void send(input);
  }

  const panel = _dark_mode
    ? "bg-zinc-950 text-white border-white/15"
    : "bg-[#f7f7f7] text-gray-900 border-black/15";
  const muted = _dark_mode ? "text-white/45" : "text-black/45";
  const bubbleAssistant = _dark_mode
    ? "bg-white/8 text-white/85"
    : "bg-black/5 text-gray-800";
  const bubbleUser = "bg-[#ff7500] text-white";

  return (
    <div
      className="fixed bottom-5 right-5 z-[1001] flex flex-col items-end gap-3"
      data-lenis-prevent
    >
      {open && (
        <section
          data-lenis-prevent
          className={`flex w-[min(100vw-2.5rem,24rem)] flex-col border shadow-2xl ${panel}`}
          style={{ height: "min(34rem, calc(100vh - 7rem))" }}
          aria-label="Portfolio chat"
        >
          <header
            className={`flex items-center justify-between border-b px-4 py-3 ${
              _dark_mode ? "border-white/10" : "border-black/10"
            }`}
          >
            <div>
              <p
                className={`font-jetbrains text-[11px] tracking-wide ${muted}`}
              >
                // assistant.portfolio
              </p>
              <p className="inter text-sm font-medium">AndreanGwen</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className={`cursor-target cursor-none p-1 ${muted}`}
              aria-label="Close chat"
            >
              <X size={16} />
            </button>
          </header>

          <div
            ref={listRef}
            data-lenis-prevent
            className="flex-1 min-w-0 w-full space-y-3 overflow-x-hidden overflow-y-auto overscroll-contain px-4 py-4"
          >
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex w-full min-w-0 ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <p
                  className={`min-w-0 max-w-[85%] wrap-anywhere whitespace-pre-wrap px-3 py-2 text-sm leading-relaxed ${
                    message.role === "user" ? bubbleUser : bubbleAssistant
                  }`}
                >
                  {renderMessage(message.content)}
                </p>
              </div>
            ))}
            {pending && (
              <p className={`font-jetbrains text-xs ${muted}`}>thinking…</p>
            )}
            {messages.length === 1 && (
              <div className="flex flex-col gap-2 pt-1">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void send(suggestion)}
                    className={`cursor-target cursor-none border px-3 py-2 text-left font-jetbrains text-xs transition-colors ${
                      _dark_mode
                        ? "border-white/15 text-white/70 hover:bg-white/8"
                        : "border-black/15 text-gray-700 hover:bg-black/5"
                    }`}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={onSubmit}
            className={`flex items-end gap-2 border-t p-3 ${
              _dark_mode ? "border-white/10" : "border-black/10"
            }`}
          >
            <textarea
              ref={inputRef}
              value={input}
              rows={1}
              maxLength={800}
              placeholder="Tanya tentang Andrean…"
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void send(input);
                }
              }}
              className={`max-h-24 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-current/35 ${
                _dark_mode ? "text-white" : "text-gray-900"
              }`}
            />
            <button
              type="submit"
              disabled={pending || !input.trim()}
              className="cursor-target cursor-none flex h-10 w-10 shrink-0 items-center justify-center bg-[#ff7500] text-white disabled:opacity-40"
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={`cursor-target cursor-none flex h-12 w-12 items-center justify-center border shadow-lg ${
          _dark_mode
            ? "border-white/20 bg-zinc-950 text-white"
            : "border-black/15 bg-white text-gray-900"
        }`}
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
      >
        {open ? <X size={18} /> : <MessageCircle size={18} />}
      </button>
    </div>
  );
}
