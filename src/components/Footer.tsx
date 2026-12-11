import { profile, navItems } from "@/lib/data";

// Year is fixed at build time to keep the client boundary stable.
// Update this constant when re-deploying in a new calendar year.
const YEAR = 2026;

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/30">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-10">
        <div className="grid sm:grid-cols-[1fr_auto] gap-6 items-start">
          <div>
            <div className="font-mono text-sm mb-2">
              <span className="text-[var(--color-accent)]">{"<"}</span>
              <span className="text-[var(--color-fg)]">{profile.shortName}</span>
              <span className="text-[var(--color-subtle)]">.dev</span>
              <span className="text-[var(--color-accent)]">{"/>"}</span>
            </div>
            <p className="text-xs text-[var(--color-subtle)] max-w-md">
              Designed & built by Chandi Prasad Mishra. Crafted with Next.js,
              Tailwind, and a strong coffee. Open to opportunities — feel free
              to reach out.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-4 gap-y-1.5 max-w-xs">
            {navItems.slice(1).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs font-mono text-[var(--color-subtle)] hover:text-[var(--color-accent)] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-mono text-[var(--color-subtle)]">
            © {YEAR} {profile.name}. All rights reserved.
          </p>
          <p className="text-xs font-mono text-[var(--color-subtle)]">
            built_with: next.js + tailwind · {profile.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
