import SectionHeader from "./SectionHeader";
import { experiences } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 border-t border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <SectionHeader
          num="03"
          title="Experience"
          subtitle="Three internships across frontend development, cybersecurity, and Python automation — short, focused engagements alongside my degree."
        />

        <ol className="relative border-l border-[var(--color-border)] ml-2 sm:ml-3">
          {experiences.map((exp, idx) => (
            <li
              key={idx}
              className="reveal relative pl-7 sm:pl-10 pb-12 last:pb-0"
            >
              {/* dot */}
              <span className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-[var(--color-accent)] ring-4 ring-[var(--color-bg)]" />
              <span className="absolute -left-[1px] top-4 bottom-0 w-px bg-[var(--color-border)]" />

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                <h3 className="text-lg font-semibold text-[var(--color-fg)]">
                  {exp.role}
                </h3>
                <span className="text-[var(--color-muted)]">@ {exp.org}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-4 font-mono text-xs">
                <span className="text-[var(--color-subtle)]">{exp.duration}</span>
                {exp.location && (
                  <>
                    <span className="text-[var(--color-border)]">·</span>
                    <span className="text-[var(--color-subtle)]">{exp.location}</span>
                  </>
                )}
              </div>

              <ul className="space-y-2 mb-4">
                {exp.bullets.map((b, i) => (
                  <li
                    key={i}
                    className="text-sm text-[var(--color-muted)] leading-relaxed pl-4 relative"
                  >
                    <span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]/60" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-xs font-mono rounded bg-[var(--color-surface-2)] text-[var(--color-muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {exp.highlight && (
                  <span className="ml-auto text-xs font-mono text-[var(--color-accent)] border border-[var(--color-accent)]/30 rounded px-2 py-1 bg-[var(--color-accent-glow)]">
                    ★ {exp.highlight}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ol>

        <p className="reveal mt-6 text-xs font-mono text-[var(--color-subtle)]">
          {"// exact dates for SkyySkill Academy and Internshala internships to be added once available"}
        </p>
      </div>
    </section>
  );
}