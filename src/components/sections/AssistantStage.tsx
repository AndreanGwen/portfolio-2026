"use client";

import { ArrowUpRight, MessageCircle, Sparkles } from "lucide-react";
import { chatSuggestions, chatWelcome } from "@/lib/portfolio-data";

function launch(prompt?: string) {
  window.dispatchEvent(
    new CustomEvent("portfolio:chat", { detail: prompt ? { prompt } : {} })
  );
}

export function AssistantStage() {
  return (
    <div className="assistant-stage">
      <div className="assistant-stage-glow" aria-hidden="true" />
      <div className="assistant-stage-dots" aria-hidden="true" />

      <div className="assistant-console">
        <div className="assistant-console-bar">
          <span className="label-mono no-rule">
            <span className="live-dot" /> portfolio.assistant
          </span>
          <span className="stage-chip">Gemini · server route</span>
        </div>

        <div className="assistant-console-body">
          <div className="assistant-bubble">
            <span className="assistant-bubble-icon" aria-hidden="true">
              <Sparkles size={15} />
            </span>
            <p>{chatWelcome}</p>
          </div>

          <div
            className="assistant-prompts"
            role="group"
            aria-label="Example questions"
          >
            {chatSuggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                className="assistant-prompt"
                onClick={() => launch(suggestion)}
              >
                <span>{suggestion}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        <div className="assistant-console-foot">
          <button
            type="button"
            className="btn-ivory assistant-open"
            onClick={() => launch()}
          >
            <span className="btn-ivory-chip" aria-hidden="true">
              <MessageCircle size={15} />
            </span>
            <span>Open the assistant</span>
          </button>
          <p className="assistant-note">
            Live chat · answers are generated from the facts on this site.
          </p>
        </div>
      </div>
    </div>
  );
}
