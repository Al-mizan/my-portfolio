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
      <div className="editorial-container relative py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.34fr_0.66fr] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4.5"
          >
            <p className="font-mono-tech m-0 text-[12px] font-medium tracking-[0.04em] text-[var(--accent)] sm:text-[12.5px]">
              {SITE.eyebrow}
            </p>

            <div className="flex flex-col gap-2">
              <h1 className="font-serif-display m-0 text-[clamp(2.35rem,4.7vw,3.55rem)] leading-[1.06] font-medium tracking-[-0.028em] text-[var(--ink)]">
                {SITE.name}
              </h1>
              <p className="font-serif-display m-0 text-[clamp(1.12rem,1.9vw,1.45rem)] leading-[1.36] italic text-[var(--ink-muted)]">
                Building verifiable AI systems, Go &amp; TypeScript backends, and mobile products.
              </p>
            </div>

            <p className="m-0 max-w-[54ch] text-[15px] leading-[1.66] text-[var(--ink-muted)] sm:text-[15.5px]">
              Final-year CSE student publishing research on cross-lingual LLM agent security
              (IEEE Paper #180) and developing a paid ride-hailing platform in Go and Flutter.
              I want to build distributed AI infrastructure and production software that holds up
              under real-world resource and language constraints.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="#projects"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[var(--accent-button)] px-4 py-2 text-[13.5px] font-medium text-white no-underline transition-colors hover:bg-[var(--accent-button-hover)]"
              >
                Explore Selected Work
                <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--rule-strong)] bg-[var(--surface-elevated)] px-4 py-2 text-[13.5px] font-medium text-[var(--ink)] no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Resume PDF
              </a>
              <div className="flex items-center gap-1.5 pl-0.5">
                <a
                  href={SITE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-[var(--rule)] bg-[var(--surface-elevated)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-[var(--rule)] bg-[var(--surface-elevated)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.figure
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="m-0 w-full max-w-[232px] justify-self-start sm:max-w-[256px] lg:justify-self-end"
          >
            <div className="w-full rounded-xl border border-[var(--rule-strong)]/80 bg-[var(--surface-elevated)] p-1.5 shadow-[var(--shadow-card)]">
              <img
                src={SITE.portraitUrl}
                alt="Portrait of Md. Al-mizan"
                width={320}
                height={320}
                className="block aspect-square w-full rounded-[8px] object-cover object-top"
              />
            </div>
            <figcaption className="font-mono-tech mt-2 flex items-center justify-between gap-3 px-0.5 text-[11.5px] text-[var(--ink-faint)]">
              <span className="whitespace-nowrap">Expected May 2027</span>
              <span className="shrink-0 whitespace-nowrap">JU · CSE</span>
            </figcaption>
          </motion.figure>
        </div>

        {/* Hairline Fact Ledger */}
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[var(--rule)]/90 pt-6 lg:grid-cols-4">
          {SNAPSHOT_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-0.5">
              <dt className="font-serif-display text-[22px] font-medium tracking-[-0.015em] text-[var(--ink)] sm:text-[26px]">
                {stat.value}
              </dt>
              <dd className="m-0 text-[13px] leading-snug text-[var(--ink-muted)]">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
