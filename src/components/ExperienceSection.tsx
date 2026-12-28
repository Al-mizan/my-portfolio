import { motion } from "framer-motion";
import { EXPERIENCE } from "../data/portfolio";
import { ArchitectureDiagram } from "./ArchitectureDiagram";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-[var(--rule)] py-16 sm:py-22"
    >
      <div className="editorial-container">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-tech m-0 text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
              Experience
            </p>
            <h2 className="font-serif-display m-0 mt-2 text-[clamp(2rem,3.6vw,2.65rem)] font-medium tracking-tight text-[var(--ink)]">
              Paid client engineering
            </h2>
          </div>
          <p className="font-mono-tech m-0 text-[13.5px] text-[var(--ink-muted)]">
            {EXPERIENCE.period} · {EXPERIENCE.role}
          </p>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="editorial-card rounded-2xl border border-[var(--rule)] bg-[var(--surface-elevated)] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.08fr_1fr] lg:items-center lg:gap-12">
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono-tech inline-flex items-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 text-[13px] font-medium text-[var(--accent)]">
                  {EXPERIENCE.engagement}
                </span>
                <span className="font-mono-tech inline-flex items-center rounded-md border border-[var(--rule)] bg-[var(--status-warn-bg)] px-2.5 py-1 text-[13px] font-medium text-[var(--status-warn)]">
                  {EXPERIENCE.status}
                </span>
              </div>

              <div>
                <h3 className="font-serif-display m-0 text-[1.7rem] font-medium tracking-tight text-[var(--ink)] sm:text-[2.1rem]">
                  {EXPERIENCE.company}{" "}
                  <span className="italic text-[var(--ink-muted)]">
                    — {EXPERIENCE.title}
                  </span>
                </h3>
                <p className="m-0 mt-3 text-base leading-relaxed text-[var(--ink-muted)] sm:text-[17px]">
                  {EXPERIENCE.summary}
                </p>
              </div>

              <ul className="m-0 flex list-none flex-col gap-3 p-0 text-base leading-relaxed text-[var(--ink)]">
                {EXPERIENCE.bullets.map((bullet) => (
                  <li key={bullet} className="relative pl-5">
                    <span
                      aria-hidden="true"
                      className="absolute top-[0.68rem] left-0 h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>

              <p className="font-mono-tech m-0 border-t border-[var(--rule)] pt-4 text-[13.5px] leading-relaxed text-[var(--ink-muted)]">
                {EXPERIENCE.stack.join(" · ")}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <ArchitectureDiagram id={EXPERIENCE.diagram} />
              <p className="font-mono-tech m-0 text-right text-[13px] text-[var(--ink-faint)]">
                System sketch · 45 s nearest-first chain dispatch
              </p>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
