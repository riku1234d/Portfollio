import SectionHeader from "./SectionHeader";
import { certifications } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 md:py-28 border-t border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <SectionHeader
          num="05"
          title="Certifications"
          subtitle="Verified credentials and completed training programs. ServiceNow CSA & CAD are the headline certifications."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, idx) => (
            <div
              key={cert.title}
              className={`reveal card-lift relative rounded-lg border p-5 flex flex-col ${
                cert.accent
                  ? "border-[var(--color-accent)]/40 bg-[var(--color-accent-glow)]"
                  : "border-[var(--color-border)] bg-[var(--color-surface)]/60"
              }`}
              style={{ transitionDelay: `${idx * 40}ms` }}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <span
                  className={`font-mono text-[10px] tracking-wider px-2 py-1 rounded border ${
                    cert.accent
                      ? "border-[var(--color-accent)] text-[var(--color-accent)] bg-[var(--color-bg)]/40"
                      : "border-[var(--color-border)] text-[var(--color-muted)]"
                  }`}
                >
                  {cert.badge}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-accent)]">
                  {cert.status}
                </span>
              </div>

              <h3 className="text-base font-semibold text-[var(--color-fg)] leading-snug mb-1">
                {cert.title}
              </h3>
              <p className="text-xs text-[var(--color-muted)] mb-3 font-mono">
                {cert.issuer}
              </p>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed mt-auto">
                {cert.description}
              </p>
            </div>
          ))}
        </div>

        <p className="reveal mt-8 text-xs font-mono text-[var(--color-subtle)] text-center">
          {"// certificate images and Credly badge links to be embedded once provided"}
        </p>
      </div>
    </section>
  );
}
