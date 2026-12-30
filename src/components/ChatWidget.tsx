"use client";

import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { chatSuggestions, chatWelcome } from "@/lib/portfolio-data";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const welcome: ChatMessage = { role: "assistant", content: chatWelcome };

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
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s)]+)/g;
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
          className="chat-link"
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

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([welcome]);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const sendRef = useRef<(text: string) => void>(() => {});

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
            "Sorry, I can't answer that right now.",
        },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: "Connection failed. Please try again in a moment.",
        },
      ]);
    } finally {
      setPending(false);
    }
  }

  useEffect(() => {
    sendRef.current = send;
  });

  useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<{ prompt?: string }>).detail;
      setOpen(true);
      if (detail?.prompt) {
        window.setTimeout(() => sendRef.current(detail.prompt ?? ""), 60);
      }
    };
    window.addEventListener("portfolio:chat", onOpen);
    return () => window.removeEventListener("portfolio:chat", onOpen);
  }, []);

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

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void send(input);
  }

  return (
    <div className="chat-root" data-lenis-prevent>
      {open && (
        <section
          data-lenis-prevent
          className="chat-panel"
          aria-label="Portfolio assistant chat"
        >
          <header className="chat-head">
            <div>
              <p className="label-mono no-rule chat-kicker">
                <span className="live-dot" /> portfolio.assistant
              </p>
              <p className="chat-title">AndreanGwen</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="chat-icon-btn"
              aria-label="Close chat"
            >
              <X size={16} />
            </button>
          </header>

          <div
            ref={listRef}
            data-lenis-prevent
            className="chat-list"
          >
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`chat-row ${message.role === "user" ? "is-user" : "is-assistant"}`}
              >
                <p
                  className={`chat-bubble ${message.role === "user" ? "chat-bubble--user" : "chat-bubble--assistant"}`}
                >
                  {renderMessage(message.content)}
                </p>
              </div>
            ))}
            {pending && (
              <p className="chat-thinking" role="status">
                Thinking…
              </p>
            )}
            {messages.length === 1 && (
              <div className="chat-suggestions">
                {chatSuggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void send(suggestion)}
                    className="chat-suggestion"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form onSubmit={onSubmit} className="chat-form">
            <label className="sr-only" htmlFor="chat-input">
              Ask about Andrean
            </label>
            <textarea
              id="chat-input"
              ref={inputRef}
              value={input}
              rows={1}
              maxLength={800}
              placeholder="Ask about Andrean…"
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void send(input);
                }
              }}
              className="chat-input"
            />
            <button
              type="submit"
              disabled={pending || !input.trim()}
              className="chat-send"
              aria-label="Send message"
            >
              <Send size={15} />
            </button>
          </form>
          <p className="chat-note">
            Answers come from portfolio facts · not Andrean himself
          </p>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="chat-launcher"
        aria-label={open ? "Close chat" : "Ask AI — open portfolio assistant"}
        aria-expanded={open}
      >
        {open ? <X size={18} /> : <MessageCircle size={18} />}
        <span className="chat-launcher-label">{open ? "Close" : "Ask AI"}</span>
      </button>
    </div>
  );
}
