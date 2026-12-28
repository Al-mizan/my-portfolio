import { Github, Linkedin } from "lucide-react";
import { SITE } from "../data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[var(--rule)] bg-[var(--surface-subtle)]/50 py-7">
      <div className="editorial-container flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <img
            src={SITE.logoUrl}
            alt=""
            width={22}
            height={22}
            className="brand-mark h-[22px] w-[22px] object-contain"
          />
          <div>
            <p className="font-serif-display m-0 text-[16px] font-medium text-[var(--ink)]">
              {SITE.name}
            </p>
            <p className="font-mono-tech m-0 text-[11.5px] text-[var(--ink-faint)]">
              © 2026 · Built with React, Vite &amp; Tailwind CSS
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={SITE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13.5px] font-medium text-[var(--ink-muted)] no-underline hover:text-[var(--ink)]"
          >
            Resume PDF
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="text-[13.5px] font-medium text-[var(--ink-muted)] no-underline hover:text-[var(--ink)]"
          >
            Email
          </a>
          <div className="flex items-center gap-1.5">
            <a
              href={SITE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--rule)] bg-[var(--surface-elevated)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={SITE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--rule)] bg-[var(--surface-elevated)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={SITE.socials.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--rule)] bg-[var(--surface-elevated)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="13"
                height="13"
                fill="currentColor"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
