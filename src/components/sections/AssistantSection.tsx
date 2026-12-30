import type { CSSProperties } from "react";
import { AssistantStage } from "@/components/sections/AssistantStage";

const steps = [
  {
    title: "Open the assistant",
    copy: "Use the button below or the floating launcher in the corner.",
  },
  {
    title: "Ask about skills, projects or contact",
    copy: "It replies in English or Bahasa Indonesia, whichever you write in.",
  },
  {
    title: "Answers come from portfolio facts only",
    copy: "No invented employers, prices, or availability — if a fact is missing, it says so.",
  },
];

const facts = [
  "20 messages / 10 min",
  "Replies in your language",
  "Facts only",
];

export function AssistantSection() {
  return (
    <section id="assistant" className="section assistant">
      <div className="assistant-bg" aria-hidden="true">
        <span className="assistant-glow" />
        <div className="dotgrid assistant-dots" />
      </div>

      <div className="container-x assistant-grid">
        <div className="assistant-copy">
          <span className="label-mono" data-reveal="up">
            03 — Portfolio assistant
          </span>
          <h2 className="h-section" data-reveal="up" style={{ "--rd": "60ms" } as CSSProperties}>
            Ask anything.
            <br />
            <em className="serif-it tone-coral">Get the facts.</em>
          </h2>
          <p className="lead" data-reveal="up" style={{ "--rd": "120ms" } as CSSProperties}>
            A real assistant lives on this site. It answers questions about my
            skills, projects, and contact details using only the facts on this
            portfolio — powered by a Gemini API route on the server.
          </p>

          <ol className="assistant-steps">
            {steps.map((step, index) => (
              <li key={step.title} data-reveal="up" style={{ "--rd": `${160 + index * 70}ms` } as CSSProperties}>
                <span className="assistant-step-num" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.copy}</p>
                </div>
              </li>
            ))}
          </ol>

          <ul className="pill-row" data-reveal="up">
            {facts.map((fact) => (
              <li key={fact} className="pill">
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal="scale" style={{ "--rd": "120ms" } as CSSProperties}>
          <AssistantStage />
        </div>
      </div>
    </section>
  );
}
