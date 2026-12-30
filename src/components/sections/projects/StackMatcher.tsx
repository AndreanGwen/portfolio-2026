"use client";

import { useMemo, useState } from "react";
import { Layers } from "lucide-react";
import { projects, type Project } from "@/lib/portfolio-data";

const STACKS = [
  "NextJS",
  "MongoDB",
  "NodeJS",
  "ReactJS",
  "Tailwind",
  "ESP32",
  "Puppeteer",
  "YOLO11s",
] as const;

type Stack = (typeof STACKS)[number];

function matches(project: Project, stack: Stack) {
  const haystack = [
    project.specifications.join(" "),
    project.task.join(" "),
    project.description,
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(stack.toLowerCase());
}

export function StackMatcher() {
  const [selected, setSelected] = useState<Stack | null>(null);

  const results = useMemo(() => {
    if (!selected) return [];
    return projects.filter((project) => matches(project, selected));
  }, [selected]);

  return (
    <div className="matcher">
      <div className="matcher-glow" aria-hidden="true" />
      <div className="matcher-head">
        <span className="label-mono no-rule">
          <span className="live-dot" /> Stack matcher
        </span>
        <span className="stage-chip">
          {String(projects.length).padStart(2, "0")} projects
        </span>
      </div>

      <div className="matcher-body">
        <p className="matcher-prompt">
          Pick a tool to see which projects used it.
        </p>
        <div className="matcher-chips">
          <button
            type="button"
            className="matcher-chip"
            aria-pressed={selected === null}
            onClick={() => setSelected(null)}
          >
            All
          </button>
          {STACKS.map((stack) => (
            <button
              key={stack}
              type="button"
              className="matcher-chip"
              aria-pressed={selected === stack}
              onClick={() => setSelected(stack)}
            >
              {stack}
            </button>
          ))}
        </div>

        <div className="matcher-result" aria-live="polite">
          {selected === null ? (
            <>
              <p className="matcher-result-count">
                <strong>{String(projects.length).padStart(2, "0")}</strong>
                <span>projects in the index</span>
              </p>
              <p className="matcher-result-note">
                Select a tool above, or browse every project below.
              </p>
            </>
          ) : (
            <>
              <p className="matcher-result-count">
                <strong>{String(results.length).padStart(2, "0")}</strong>
                <span>
                  {results.length === 1 ? "project uses" : "projects use"}{" "}
                  <em>{selected}</em>
                </span>
              </p>
              {results.length > 0 ? (
                <ul className="matcher-result-list">
                  {results.map((project) => (
                    <li key={project.slug}>
                      <span>{project.name}</span>
                      <em>{project.year}</em>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="matcher-result-note">
                  No project lists {selected} in its specifications.
                </p>
              )}
            </>
          )}
        </div>
      </div>

      <div className="matcher-foot">
        <Layers size={13} aria-hidden="true" />
        <span>Matched from specifications, tasks and descriptions</span>
      </div>
    </div>
  );
}
