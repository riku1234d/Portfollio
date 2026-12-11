import SectionHeader from "./SectionHeader";
import { achievements, otherInterests } from "@/lib/data";

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 md:py-28 border-t border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <SectionHeader
          num="06"
          title="Achievements & Interests"
          subtitle="Career wins, milestones, and the things that keep me curious outside of code."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
          {achievements.map((a, idx) => (
            <div
              key={a.title}
              className="reveal card-lift rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-5"
              style={{ transitionDelay: `${idx * 40}ms` }}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="text-base font-semibold text-[var(--color-fg)] leading-snug">
                  {a.title}
                </h3>
                <span className="shrink-0 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded bg-[var(--color-surface-2)] text-[var(--color-accent)] border border-[var(--color-border)]">
                  {a.tag}
                </span>
              </div>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                {a.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Other interests */}
        <div className="reveal">
          <h3 className="font-mono text-xs text-[var(--color-subtle)] uppercase tracking-wider mb-5">
            {"// beyond the keyboard"}
          </h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {otherInterests.map((group) => (
              <div
                key={group.title}
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]/40 p-5"
              >
                <h4 className="text-sm font-semibold text-[var(--color-fg)] mb-3">
                  {group.title}
                </h4>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-xs text-[var(--color-muted)] leading-relaxed pl-3 relative"
                    >
                      <span className="absolute left-0 top-1.5 w-1 h-1 rounded-full bg-[var(--color-accent)]/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
