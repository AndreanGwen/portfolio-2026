"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/lib/portfolio-data";

export function FaqAccordion() {
  return (
    <div className="faq">
      <div className="faq-head">
        <span className="label-mono no-rule">Questions</span>
        <span className="faq-count">
          {String(faqs.length).padStart(2, "0")} answers
        </span>
      </div>
      <Accordion type="single" collapsible defaultValue="item-0">
        {faqs.map((faq, index) => (
          <AccordionItem key={faq.question} value={`item-${index}`}>
            <AccordionTrigger className="faq-trigger">
              <span className="faq-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="faq-question">{faq.question}</span>
            </AccordionTrigger>
            <AccordionContent className="faq-answer">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
