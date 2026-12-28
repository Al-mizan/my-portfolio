import { motion } from "framer-motion";
import { ArrowDownRight, FileText, Github, Linkedin } from "lucide-react";
import { SITE, SNAPSHOT_STATS } from "../data/portfolio";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--rule)]"
    >
      <div
        className="editorial-grid-bg pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div className="editorial-container relative py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.28fr_0.72fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6"
          >
            <p className="font-mono-tech m-0 text-[13.5px] font-medium tracking-wide text-[var(--accent)] sm:text-[14px]">
              {SITE.eyebrow}
            </p>

            <div className="flex flex-col gap-3">
              <h1 className="font-serif-display m-0 text-[clamp(3.15rem,6.4vw,5rem)] leading-[1.03] font-medium tracking-[-0.025em] text-[var(--ink)]">
                {SITE.name}
              </h1>
              <p className="font-serif-display m-0 text-[clamp(1.45rem,2.8vw,2.05rem)] leading-snug italic text-[var(--ink-muted)]">
                Building verifiable AI systems, Go &amp; TypeScript backends, and mobile products.
              </p>
            </div>

            <p className="m-0 max-w-[54ch] text-[17px] leading-[1.68] text-[var(--ink-muted)] sm:text-[18.5px]">
              Final-year CSE student publishing research on cross-lingual LLM agent security
              (IEEE Paper #180) and developing a paid ride-hailing platform in Go and Flutter.
              I want to build distributed AI infrastructure and production software that holds up
              under real-world resource and language constraints.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[var(--accent-button)] px-5 py-2.5 text-[15px] font-semibold text-white no-underline transition-colors hover:bg-[var(--accent-button-hover)]"
              >
                Explore Selected Work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SITE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[var(--rule-strong)] bg-[var(--surface-elevated)] px-5 py-2.5 text-[15px] font-semibold text-[var(--ink)] no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Resume PDF
              </a>
              <div className="flex items-center gap-1.5 pl-1">
                <a
                  href={SITE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--rule)] bg-[var(--surface-elevated)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
                >
                  <Github className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>
                <a
                  href={SITE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--rule)] bg-[var(--surface-elevated)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
                >
                  <Linkedin className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.figure
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="m-0 w-full max-w-[300px] justify-self-start sm:max-w-[336px] lg:justify-self-end"
          >
            <div className="w-full rounded-2xl border border-[var(--rule-strong)] bg-[var(--surface-elevated)] p-2 shadow-[var(--shadow-card)]">
              <img
                src={SITE.portraitUrl}
                alt="Portrait of Md. Al-mizan"
                width={380}
                height={380}
                className="block aspect-square w-full rounded-xl object-cover object-top"
              />
            </div>
            <figcaption className="font-mono-tech mt-3 flex items-center justify-between gap-4 px-1 text-[13px] text-[var(--ink-faint)]">
              <span className="truncate">{SITE.graduation}</span>
              <span className="shrink-0">JU · CSE</span>
            </figcaption>
          </motion.figure>
        </div>

        {/* Hairline Fact Ledger */}
        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[var(--rule)] pt-8 lg:grid-cols-4">
          {SNAPSHOT_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <dt className="font-serif-display text-[28px] font-medium tracking-tight text-[var(--ink)] sm:text-[32px]">
                {stat.value}
              </dt>
              <dd className="m-0 text-[15px] text-[var(--ink-muted)]">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
