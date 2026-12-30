"use client";

import type { CSSProperties } from "react";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import {
  projectGroup,
  projectGroups,
  projects,
  type Project,
} from "@/lib/portfolio-data";

type Filter = "all" | "web" | "iot" | "ai";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: projectGroups.web },
  { id: "iot", label: projectGroups.iot },
  { id: "ai", label: projectGroups.ai },
];

const ACCENTS: Record<Filter, string> = {
  all: "#7f99ff",
  web: "#7f99ff",
  iot: "#ff987c",
  ai: "#69e8c7",
};

function accentFor(project: Project) {
  return ACCENTS[projectGroup(project)];
}

function isRepo(url: string) {
  return /github\.com/.test(url);
}

export function ProjectGallery() {
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const base: Record<Filter, number> = {
      all: projects.length,
      web: 0,
      iot: 0,
      ai: 0,
    };
    for (const project of projects) base[projectGroup(project)] += 1;
    return base;
  }, []);

  const visible = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((project) => projectGroup(project) === filter),
    [filter]
  );

  return (
    <div className="proj-explorer">
      <div className="proj-filters" role="group" aria-label="Filter projects">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            className="filter-pill"
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
            <span>{String(counts[item.id]).padStart(2, "0")}</span>
          </button>
        ))}
      </div>

      <p className="proj-count" aria-live="polite">
        Showing {String(visible.length).padStart(2, "0")} of{" "}
        {String(projects.length).padStart(2, "0")} projects
      </p>

      <div className="proj-list">
        {visible.map((project, index) => (
          <div
            key={project.slug}
            data-reveal="up"
            style={{ "--rd": `${index * 60}ms` } as CSSProperties}
          >
            <SpotlightCard
              color={accentFor(project)}
              intensity={0.13}
              className={`proj-row ${index % 2 === 1 ? "proj-row--flip" : ""}`}
            >
              <div className="proj-media">
                <div className="proj-frame">
                  <div className="proj-frame-bar">
                    <span className="bento-window-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <em>
                      {project.url
                        .replace(/^https?:\/\//, "")
                        .replace(/\/$/, "")}
                    </em>
                  </div>
                  <img
                    src={project.image}
                    alt={`${project.name} preview`}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              <div className="proj-copy">
                <div className="proj-meta">
                  <span className="proj-index">
                    {String(project.id).padStart(2, "0")}
                  </span>
                  <span className="work-chip">{project.year}</span>
                  <span className="work-chip">{project.type}</span>
                </div>
                <span className="proj-category">{project.category}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <ul className="work-tags" aria-label="Specifications">
                  {project.specifications.map((spec) => (
                    <li key={spec}>{spec}</li>
                  ))}
                </ul>

                <div className="proj-tasks">
                  <span className="proj-tasks-label">Tasks</span>
                  <ul>
                    {project.task.map((task) => (
                      <li key={task}>
                        <span aria-hidden="true">+</span> {task}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  className="work-link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ "--accent": accentFor(project) } as CSSProperties}
                >
                  <span>
                    {isRepo(project.url) ? "View repository" : "Visit project"}
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </SpotlightCard>
          </div>
        ))}
      </div>
    </div>
  );
}
