import SectionHeader from "./SectionHeader";
import { profile, careerInterests } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 border-t border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <SectionHeader num="01" title="About Me" />

        <div className="grid lg:grid-cols-[1.6fr_1fr] gap-10 lg:gap-14">
          <div className="reveal space-y-5 text-[var(--color-muted)] leading-relaxed">
            <p className="text-[var(--color-fg)] text-lg leading-relaxed">
              {profile.about}
            </p>
            <p>
              I primarily position myself as a{" "}
              <span className="text-[var(--color-accent)] font-medium">software developer</span>{" "}
              rather than an expert in every tool I&apos;ve explored. My work spans
              full-stack web applications, AI/ML prototypes, and ServiceNow
              scoped applications — but I am careful to distinguish{" "}
              <em className="text-[var(--color-fg)] not-italic font-medium">proficiency</em>{" "}
              from <em className="text-[var(--color-fg)] not-italic font-medium">familiarity</em>.
            </p>
            <p>
              Beyond code, I create fitness content (including a Day 1–90 cutting
              series and Odia-language fitness vlogs), explore UI/UX and graphic
              design through Figma and the Adobe suite, and keep a daily habit of
              coding practice and technical interview prep.
            </p>
          </div>

          <div className="reveal space-y-5">
            <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-5">
              <h3 className="font-mono text-xs text-[var(--color-subtle)] uppercase tracking-wider mb-3">
                Quick Facts
              </h3>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--color-subtle)]">Based in</dt>
                  <dd className="text-[var(--color-fg)] text-right">{profile.location}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--color-subtle)]">Studying at</dt>
                  <dd className="text-[var(--color-fg)] text-right">{profile.college}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--color-subtle)]">Graduating</dt>
                  <dd className="text-[var(--color-fg)] text-right">{profile.graduation}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--color-subtle)]">Primary stack</dt>
                  <dd className="text-[var(--color-fg)] text-right">React · Node · Flask</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--color-subtle)]">Platform certs</dt>
                  <dd className="text-[var(--color-accent)] text-right">CSA · CAD</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-5">
              <h3 className="font-mono text-xs text-[var(--color-subtle)] uppercase tracking-wider mb-3">
                Career Interests
              </h3>
              <ul className="flex flex-wrap gap-2">
                {careerInterests.map((c) => (
                  <li
                    key={c}
                    className="px-2.5 py-1 text-xs rounded border border-[var(--color-border)] text-[var(--color-muted)]"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
