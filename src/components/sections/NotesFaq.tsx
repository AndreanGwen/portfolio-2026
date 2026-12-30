import type { CSSProperties } from "react";
import { Check, MailX } from "lucide-react";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { ledgerFacts } from "@/lib/portfolio-data";

export function NotesFaq() {
  return (
    <section id="notes" className="section notes">
      <div className="container-x">
        <div className="notes-head">
          <div data-reveal="up">
            <span className="label-mono">06 — Notes</span>
            <h2 className="h-section">
              The short version,
              <br />
              <em className="serif-it tone-gold">on the record.</em>
            </h2>
          </div>
          <p className="lead" data-reveal="up" style={{ "--rd": "90ms" } as CSSProperties}>
            Facts about who I am, what I build, and how to reach me — pulled
            from the same data that powers this site and the portfolio
            assistant.
          </p>
        </div>

        <div className="notes-grid">
          <div className="notes-ledger" data-reveal="left">
            <div className="ledger-card">
              <h3>
                <span className="ledger-icon ledger-icon--mint">
                  <Check size={14} aria-hidden="true" />
                </span>
                At a glance
              </h3>
              <dl>
                {ledgerFacts.map((fact) => (
                  <div key={fact.label} className="ledger-row">
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="ledger-callout">
              <span className="ledger-icon ledger-icon--coral">
                <MailX size={16} aria-hidden="true" />
              </span>
              <div>
                <strong>No public email listed.</strong>
                <p>
                  The fastest way to reach me is LinkedIn or GitHub — both are
                  linked in the contact section.
                </p>
              </div>
            </div>
          </div>

          <div data-reveal="right" style={{ "--rd": "80ms" } as CSSProperties}>
            <FaqAccordion />
          </div>
        </div>
      </div>
    </section>
  );
}
