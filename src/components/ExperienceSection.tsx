import { motion } from "framer-motion";
import { EXPERIENCE } from "../data/portfolio";
import { ArchitectureDiagram } from "./ArchitectureDiagram";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-[var(--rule)] py-12 sm:py-16"
    >
      <div className="editorial-container">
        <div className="mb-7 flex flex-col gap-1.5 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-tech m-0 text-[11.5px] font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
              Experience
            </p>
            <h2 className="font-serif-display m-0 mt-1.5 text-[clamp(1.55rem,2.6vw,2rem)] leading-[1.15] font-medium tracking-[-0.02em] text-[var(--ink)]">
              Paid client engineering
            </h2>
          </div>
          <p className="font-mono-tech m-0 text-[12px] text-[var(--ink-muted)]">
            {EXPERIENCE.period} · {EXPERIENCE.role}
          </p>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="editorial-card rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)] p-5 shadow-[var(--shadow-card)] sm:p-6 lg:p-7"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.08fr_1fr] lg:items-center lg:gap-9">
            <div className="flex flex-col gap-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-tech inline-flex items-center rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 text-[11.5px] font-medium text-[var(--accent)]">
                  {EXPERIENCE.engagement}
                </span>
                <span className="font-mono-tech inline-flex items-center rounded border border-[var(--rule)] bg-[var(--status-warn-bg)] px-2 py-0.5 text-[11.5px] font-medium text-[var(--status-warn)]">
                  {EXPERIENCE.status}
                </span>
              </div>

              <div>
                <h3 className="font-serif-display m-0 text-[1.35rem] font-medium tracking-[-0.015em] text-[var(--ink)] sm:text-[1.6rem]">
                  {EXPERIENCE.company}{" "}
                  <span className="italic text-[var(--ink-muted)]">
                    — {EXPERIENCE.title}
                  </span>
                </h3>
                <p className="m-0 mt-2 text-[14.5px] leading-[1.6] text-[var(--ink-muted)] sm:text-[15px]">
                  {EXPERIENCE.summary}
                </p>
              </div>

              <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[14px] leading-[1.58] text-[var(--ink)]">
                {EXPERIENCE.bullets.map((bullet) => (
                  <li key={bullet} className="relative pl-4">
                    <span
                      aria-hidden="true"
                      className="absolute top-[0.58rem] left-0 h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>

              <p className="font-mono-tech m-0 border-t border-[var(--rule)]/80 pt-3 text-[12px] leading-relaxed text-[var(--ink-muted)]">
                {EXPERIENCE.stack.join(" · ")}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <ArchitectureDiagram id={EXPERIENCE.diagram} />
              <p className="font-mono-tech m-0 text-right text-[11.5px] text-[var(--ink-faint)]">
                System sketch · 45 s nearest-first chain dispatch
              </p>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
