import SectionHeader from "./SectionHeader";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-28 border-t border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <SectionHeader
          num="07"
          title="Education"
          subtitle="Academic background — undergraduate engineering and senior secondary education."
        />

        <div className="space-y-4">
          {education.map((e, idx) => (
            <div
              key={idx}
              className="reveal rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-5 md:p-6"
            >
              <div className="grid md:grid-cols-[1fr_auto] gap-3 md:gap-6 md:items-center">
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                    <h3 className="text-lg font-semibold text-[var(--color-fg)]">
                      {e.qualification}
                    </h3>
                    <span className="text-[var(--color-accent)] font-mono text-sm">
                      {e.field}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--color-muted)]">
                    {e.institution} · {e.location}
                  </p>
                  <p className="text-xs text-[var(--color-subtle)] mt-2 font-mono">
                    {e.note}
                  </p>
                </div>
                <div className="md:text-right">
                  <span className="font-mono text-xs text-[var(--color-muted)] px-2.5 py-1 rounded border border-[var(--color-border)] bg-[var(--color-surface-2)]">
                    {e.period}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="reveal mt-6 text-xs font-mono text-[var(--color-subtle)]">
          {"// CGPA and Class 12 percentage will be added once confirmed"}
        </p>
      </div>
    </section>
  );
}
