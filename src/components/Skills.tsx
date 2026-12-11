import SectionHeader from "./SectionHeader";
import { skills } from "@/lib/data";

const levelLabel: Record<string, { text: string; color: string }> = {
  core: { text: "core", color: "text-[var(--color-accent)]" },
  familiar: { text: "familiar", color: "text-yellow-400/80" },
  learning: { text: "learning", color: "text-sky-400/80" },
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 border-t border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <SectionHeader
          num="02"
          title="Skills"
          subtitle="Grouped by domain. I separate things I'm fluent in (core) from tools I've explored (familiar) and what I'm actively learning."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((group) => {
            const lvl = levelLabel[group.level] ?? levelLabel.familiar;
            return (
              <div
                key={group.category}
                className="reveal card-lift rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-5"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <h3 className="font-medium text-[var(--color-fg)] leading-snug">
                    {group.category}
                  </h3>
                  <span className={`font-mono text-[10px] uppercase tracking-wider ${lvl.color}`}>
                    {lvl.text}
                  </span>
                </div>
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="px-2 py-1 text-xs font-mono rounded bg-[var(--color-surface-2)] text-[var(--color-muted)] border border-transparent hover:border-[var(--color-border)] hover:text-[var(--color-fg)] transition-colors"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Marquee strip */}
        <div className="reveal mt-12 overflow-hidden border-y border-[var(--color-border)] py-4">
          <div className="flex gap-8 animate-marquee whitespace-nowrap font-mono text-sm text-[var(--color-subtle)]">
            {[...skills, ...skills].map((g, i) => (
              <span key={i} className="flex items-center gap-8">
                {g.items.map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <span className="text-[var(--color-accent)]/60">/</span>
                    {item}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
