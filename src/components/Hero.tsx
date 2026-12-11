"use client";

import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="absolute inset-0 glow-radial pointer-events-none" />

      <div className="relative max-w-6xl w-full mx-auto px-5 sm:px-6">
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-12 items-center">
          {/* Left: copy */}
          <div className="reveal">
            <p className="font-mono text-sm text-[var(--color-accent)] mb-5 flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" />
              available_for_opportunities
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05]">
              {profile.name.split(" ").map((part, i, arr) => (
                <span key={i}>
                  {i === arr.length - 1 ? (
                    <span className="text-[var(--color-accent)]">{part}</span>
                  ) : (
                    part
                  )}{" "}
                </span>
              ))}
            </h1>

            <p className="mt-5 text-lg md:text-xl text-[var(--color-fg)] font-medium">
              {profile.headline}
              <span className="caret" />
            </p>

            <p className="mt-4 text-base text-[var(--color-muted)] max-w-xl leading-relaxed">
              {profile.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[var(--color-accent)] text-[#0a0a0b] font-medium text-sm hover:bg-[var(--color-accent-dim)] transition-colors"
              >
                View Projects
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[var(--color-border)] text-[var(--color-fg)] font-medium text-sm hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
              >
                Get in touch
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md text-[var(--color-muted)] hover:text-[var(--color-fg)] font-mono text-sm transition-colors"
              >
                @{profile.githubHandle}
              </a>
            </div>

            {/* Tech chips */}
            <div className="mt-10 flex flex-wrap gap-2">
              {["React.js", "Java", "Python", "Node.js", "ServiceNow", "MongoDB"].map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 text-xs font-mono rounded border border-[var(--color-border)] text-[var(--color-muted)] bg-[var(--color-surface)]/60"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Right: terminal card */}
          <div className="reveal hidden lg:block">
            <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]/80 backdrop-blur shadow-2xl shadow-black/40 overflow-hidden">
              <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-[var(--color-border)] bg-[var(--color-surface-2)]">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                <span className="ml-3 font-mono text-xs text-[var(--color-subtle)]">
                  ~/chandi — zsh
                </span>
              </div>
              <div className="p-5 font-mono text-[13px] leading-relaxed">
                <p><span className="text-[var(--color-accent)]">$</span> <span className="text-[var(--color-muted)]">whoami</span></p>
                <p className="text-[var(--color-fg)]">chandi-prasad-mishra</p>
                <p className="mt-3"><span className="text-[var(--color-accent)]">$</span> <span className="text-[var(--color-muted)]">cat about.json</span></p>
                <pre className="text-[var(--color-muted)] whitespace-pre-wrap">
{`{
  "role": "software_developer",
  "location": "odisha, india",
  "college": "giet university",
  "grad": "2027",
  "certs": ["CSA", "CAD"],
  "focus": ["full-stack", "ai/ml", "servicenow"],
  "currently_learning": "salesforce + rag"
}`}
                </pre>
                <p className="mt-3"><span className="text-[var(--color-accent)]">$</span> <span className="text-[var(--color-muted)]">_</span><span className="caret" /></p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="reveal mt-16 lg:mt-20 grid grid-cols-2 sm:grid-cols-4 gap-px bg-[var(--color-border)] border border-[var(--color-border)] rounded-lg overflow-hidden">
          {profile.stats.map((s) => (
            <div
              key={s.label}
              className="bg-[var(--color-surface)]/60 backdrop-blur p-4 md:p-5 text-center"
            >
              <div className="text-2xl md:text-3xl font-semibold text-[var(--color-accent)] tabular-nums">
                {s.value}
              </div>
              <div className="mt-1 text-xs md:text-sm text-[var(--color-muted)]">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
