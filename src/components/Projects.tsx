"use client";

import { useMemo, useState } from "react";
import SectionHeader from "./SectionHeader";
import { projects } from "@/lib/data";

const statusMap = {
  shipped: { label: "shipped", color: "text-[var(--color-accent)] border-[var(--color-accent)]/30 bg-[var(--color-accent-glow)]" },
  research: { label: "research", color: "text-yellow-400/90 border-yellow-400/30 bg-yellow-400/10" },
  concept: { label: "concept", color: "text-sky-400/90 border-sky-400/30 bg-sky-400/10" },
} as const;

const allCategories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

export default function Projects() {
  const [filter, setFilter] = useState<string>("All");

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <section id="projects" className="py-20 md:py-28 border-t border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <SectionHeader
          num="04"
          title="Projects"
          subtitle="Five featured builds across AI/ML, full-stack web, and ServiceNow. Some shipped, one in research — all mine."
        />

        {/* Filter chips */}
        <div className="reveal flex flex-wrap gap-2 mb-10">
          {allCategories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-3 py-1.5 text-xs font-mono rounded-md border transition-colors ${
                filter === c
                  ? "bg-[var(--color-accent)] text-[#0a0a0b] border-[var(--color-accent)]"
                  : "border-[var(--color-border)] text-[var(--color-muted)] hover:text-[var(--color-fg)] hover:border-[var(--color-accent)]/40"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {visible.map((p, idx) => {
            const status = statusMap[p.status];
            return (
              <article
                key={p.id}
                className="reveal card-lift group relative rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/60 overflow-hidden"
                style={{ transitionDelay: `${idx * 40}ms` }}
              >
                {/* Top accent line */}
                <div className="h-px w-full bg-gradient-to-r from-transparent via-[var(--color-accent)]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="p-6 md:p-7">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs text-[var(--color-accent)]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="font-mono text-xs text-[var(--color-subtle)]">
                          / {p.year}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-[var(--color-fg)]">
                        {p.title}
                      </h3>
                      <p className="text-xs text-[var(--color-muted)] mt-1">
                        {p.category}
                      </p>
                    </div>
                    <span className={`shrink-0 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded border ${status.color}`}>
                      {status.label}
                    </span>
                  </div>

                  <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-5">
                    {p.description}
                  </p>

                  {p.highlight && (
                    <div className="mb-4 text-xs font-mono text-[var(--color-accent)] flex items-center gap-2">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                        <path d="m12 2 2.4 7.4H22l-6.2 4.5L18.2 22 12 17.3 5.8 22l2.4-8.1L2 9.4h7.6z" />
                      </svg>
                      {p.highlight}
                    </div>
                  )}

                  <details className="group/details mb-5">
                    <summary className="cursor-pointer list-none text-xs font-mono text-[var(--color-muted)] hover:text-[var(--color-accent)] flex items-center gap-2 transition-colors">
                      <svg
                        className="transition-transform group-open/details:rotate-90"
                        width="10"
                        height="10"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                      key_features ({p.features.length})
                    </summary>
                    <ul className="mt-3 space-y-1.5">
                      {p.features.map((f, i) => (
                        <li
                          key={i}
                          className="text-xs text-[var(--color-muted)] pl-4 relative leading-relaxed"
                        >
                          <span className="absolute left-0 text-[var(--color-accent)]/60">▹</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </details>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 text-[11px] font-mono rounded bg-[var(--color-surface-2)] text-[var(--color-muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-1">
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-mono text-[var(--color-muted)] hover:text-[var(--color-accent)] link-underline inline-flex items-center gap-1.5"
                      >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.18 1.82 1.18 3.08 0 4.42-2.69 5.39-5.25 5.68.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                        </svg>
                        code
                      </a>
                    )}
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-mono text-[var(--color-muted)] hover:text-[var(--color-accent)] link-underline inline-flex items-center gap-1.5"
                      >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <path d="M15 3h6v6" />
                          <path d="M10 14 21 3" />
                        </svg>
                        live
                      </a>
                    )}
                    {!p.github && !p.live && (
                      <span className="text-xs font-mono text-[var(--color-subtle)]">
                        repo link coming soon
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {visible.length === 0 && (
          <p className="text-center text-[var(--color-subtle)] py-12 font-mono text-sm">
            {"// no projects in this category"}
          </p>
        )}

        <p className="reveal mt-10 text-center text-xs font-mono text-[var(--color-subtle)]">
          additional repos live on github.com/{`{riku1234d}`} — including smaller experiments and academic work
        </p>
      </div>
    </section>
  );
}
