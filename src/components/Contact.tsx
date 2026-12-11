"use client";

import { useState } from "react";
import { profile } from "@/lib/data";

type Status = "idle" | "sending" | "ok" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("ok");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const disabled = status === "sending";

  return (
    <section id="contact" className="py-20 md:py-28 border-t border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-14">
          {/* Left: invitation */}
          <div className="reveal">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-sm text-[var(--color-accent)]">08.</span>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
                Contact
              </h2>
            </div>
            <p className="text-[var(--color-muted)] leading-relaxed mb-6">
              I&apos;m open to <span className="text-[var(--color-accent)]">internships</span>,
              full-time opportunities starting 2027, freelance web work, and
              collaboration on AI/ML or ServiceNow projects. The fastest way to
              reach me is the form on the right, or directly via email.
            </p>

            <div className="space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 group"
              >
                <span className="w-9 h-9 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] flex items-center justify-center text-[var(--color-accent)]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <span className="text-sm text-[var(--color-muted)] group-hover:text-[var(--color-fg)] transition-colors font-mono">
                  {profile.email}
                </span>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 group"
              >
                <span className="w-9 h-9 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] flex items-center justify-center text-[var(--color-accent)]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.18 1.82 1.18 3.08 0 4.42-2.69 5.39-5.25 5.68.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                </span>
                <span className="text-sm text-[var(--color-muted)] group-hover:text-[var(--color-fg)] transition-colors font-mono">
                  github.com/{profile.githubHandle}
                </span>
              </a>

              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] flex items-center justify-center text-[var(--color-subtle)]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span className="text-sm text-[var(--color-subtle)] font-mono">
                  {profile.location}
                </span>
              </div>
            </div>

            <div className="mt-8 p-4 rounded-md border border-dashed border-[var(--color-border)] bg-[var(--color-surface)]/30">
              <p className="text-xs font-mono text-[var(--color-subtle)]">
                <span className="text-[var(--color-accent)]">note:</span>{" "}
                LinkedIn URL, professional email, and phone number are
                placeholders. Replace them in <code className="text-[var(--color-muted)]">src/lib/data.ts</code>{" "}
                before publishing.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <form
            onSubmit={handleSubmit}
            className="reveal rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-5 md:p-6"
          >
            <div className="mb-4">
              <label className="block text-xs font-mono text-[var(--color-subtle)] mb-2 uppercase tracking-wider">
                name
              </label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2.5 rounded-md bg-[var(--color-bg)] border border-[var(--color-border)] text-sm text-[var(--color-fg)] placeholder:text-[var(--color-subtle)] focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                placeholder="Your name"
              />
            </div>
            <div className="mb-4">
              <label className="block text-xs font-mono text-[var(--color-subtle)] mb-2 uppercase tracking-wider">
                email
              </label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2.5 rounded-md bg-[var(--color-bg)] border border-[var(--color-border)] text-sm text-[var(--color-fg)] placeholder:text-[var(--color-subtle)] focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                placeholder="you@example.com"
              />
            </div>
            <div className="mb-5">
              <label className="block text-xs font-mono text-[var(--color-subtle)] mb-2 uppercase tracking-wider">
                message
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-3 py-2.5 rounded-md bg-[var(--color-bg)] border border-[var(--color-border)] text-sm text-[var(--color-fg)] placeholder:text-[var(--color-subtle)] focus:outline-none focus:border-[var(--color-accent)] transition-colors resize-y"
                placeholder="Tell me about the opportunity, project, or idea..."
              />
            </div>

            <button
              type="submit"
              disabled={disabled}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[var(--color-accent)] text-[#0a0a0b] font-medium text-sm hover:bg-[var(--color-accent-dim)] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {disabled ? (
                <>
                  <span className="w-3 h-3 border-2 border-[#0a0a0b]/30 border-t-[#0a0a0b] rounded-full animate-spin" />
                  sending...
                </>
              ) : (
                <>
                  Send message
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                  </svg>
                </>
              )}
            </button>

            {status === "ok" && (
              <p className="mt-3 text-xs text-[var(--color-accent)] font-mono">
                ✓ Message logged. I&apos;ll get back to you shortly.
              </p>
            )}
            {status === "error" && (
              <p className="mt-3 text-xs text-red-400 font-mono">
                ✗ Something went wrong. Please email me directly.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
