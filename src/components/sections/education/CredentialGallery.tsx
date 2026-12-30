"use client";

import type { CSSProperties } from "react";

import { useMemo, useState } from "react";
import {
  credentialTypes,
  education,
  type EducationItem,
} from "@/lib/portfolio-data";

type Filter = "All" | (typeof credentialTypes)[number];

const FILTERS: Filter[] = ["All", ...credentialTypes];

const ACCENTS: Record<string, string> = {
  Education: "#7f99ff",
  Course: "#69e8c7",
  Competition: "#b9a4ff",
  Webinar: "#f3c867",
  Achievement: "#ff987c",
};

function cleanList(list: string[]) {
  return list.filter((item) => item.trim() !== "" && item.trim() !== "-");
}

function CredentialCard({ item }: { item: EducationItem }) {
  const tasks = cleanList(item.task);
  const specs = cleanList(item.specifications);
  const accent = ACCENTS[item.type] ?? "#7f99ff";

  return (
    <article
      className="cred-card"
      style={{ "--accent": accent } as CSSProperties}
    >
      <div className="cred-media">
        <img
          src={item.image}
          alt={`${item.name} certificate`}
          width={900}
          height={700}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="cred-copy">
        <div className="cred-meta">
          <span className="cred-type">{item.type}</span>
          <span className="work-chip">{item.year}</span>
        </div>
        <span className="cred-category">{item.category}</span>
        <h3>{item.name}</h3>
        <p>{item.description}</p>

        {specs.length > 0 && (
          <ul className="work-tags" aria-label="Topics">
            {specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
        )}

        {tasks.length > 0 && (
          <div className="proj-tasks">
            <span className="proj-tasks-label">Highlights</span>
            <ul>
              {tasks.map((task) => (
                <li key={task}>
                  <span aria-hidden="true">+</span> {task}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}

export function CredentialGallery() {
  const [filter, setFilter] = useState<Filter>("All");

  const counts = useMemo(() => {
    const base: Record<string, number> = { All: education.length };
    for (const type of credentialTypes) {
      base[type] = education.filter((item) => item.type === type).length;
    }
    return base;
  }, []);

  const visible = useMemo(
    () =>
      filter === "All"
        ? education
        : education.filter((item) => item.type === filter),
    [filter]
  );

  return (
    <div className="cred-explorer">
      <div
        className="proj-filters"
        role="group"
        aria-label="Filter credentials"
      >
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            className="filter-pill"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
          >
            {item}
            <span>{String(counts[item] ?? 0).padStart(2, "0")}</span>
          </button>
        ))}
      </div>

      <p className="proj-count" aria-live="polite">
        Showing {String(visible.length).padStart(2, "0")} of{" "}
        {String(education.length).padStart(2, "0")} credentials
      </p>

      <div className="cred-grid">
        {visible.map((item, index) => (
          <div
            key={item.slug}
            data-reveal="up"
            style={{ "--rd": `${(index % 3) * 60}ms` } as CSSProperties}
          >
            <CredentialCard item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}
