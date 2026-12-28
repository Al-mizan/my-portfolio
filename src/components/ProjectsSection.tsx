import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "../data/portfolio";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { CaseStudyDialog } from "./CaseStudyDialog";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "AI & Research",
  "Backend & APIs",
  "Full-Stack & Mobile",
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.tags.includes(activeCategory));
  }, [activeCategory]);

  const featured = filtered.find((p) => p.featured);
  const rest = featured ? filtered.filter((p) => p.id !== featured.id) : filtered;

  return (
    <section
      id="projects"
      className="border-b border-[var(--rule)] bg-[var(--surface-subtle)]/40 py-12 sm:py-16"
    >
      <div className="editorial-container">
        <div className="mb-7 flex flex-col gap-5 sm:mb-8">
          <div className="max-w-xl">
            <p className="font-mono-tech m-0 text-[11.5px] font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
              Selected Work
            </p>
            <h2 className="font-serif-display m-0 mt-1.5 text-[clamp(1.55rem,2.6vw,2rem)] leading-[1.15] font-medium tracking-[-0.02em] text-[var(--ink)]">
              Systems built around real failure modes
            </h2>
            <p className="m-0 mt-1.5 text-[14.5px] leading-relaxed text-[var(--ink-muted)] sm:text-[15px]">
              Open any project for the architecture sketch, design trade-offs, and measured results.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-[var(--rule)] sm:gap-x-6"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={active}
                  className={`relative cursor-pointer whitespace-nowrap bg-transparent pb-2.5 pt-1 text-[13.5px] font-medium transition-colors sm:text-[14px] ${
                    active
                      ? "text-[var(--ink)]"
                      : "text-[var(--ink-faint)] hover:text-[var(--ink)]"
                  }`}
                >
                  {category}
                  {active && (
                    <motion.span
                      layoutId="project-filter-underline"
                      transition={{ type: "spring", stiffness: 460, damping: 36 }}
                      className="absolute right-0 -bottom-px left-0 h-[2px] rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          <div className="flex flex-col gap-5">
            {featured && (
              <motion.article
                key={featured.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="editorial-card rounded-xl border border-[var(--accent-border)] border-t-2 border-t-[var(--accent)] bg-[var(--surface-elevated)] p-5 shadow-[var(--shadow-card)] sm:p-6"
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.08fr_1fr] lg:items-center lg:gap-8">
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech inline-flex items-center rounded bg-[var(--accent-soft)] px-2 py-0.5 text-[11.5px] font-medium text-[var(--accent)]">
                        {featured.badge}
                      </span>
                      <span className="font-mono-tech text-[11.5px] text-[var(--ink-faint)]">
                        {featured.year} · {featured.visibility}
                      </span>
                    </div>

                    <h3 className="font-serif-display m-0 text-[1.4rem] leading-snug font-medium tracking-[-0.015em] text-[var(--ink)] sm:text-[1.65rem]">
                      {featured.title}
                    </h3>

                    <p className="m-0 text-[14.5px] leading-[1.6] text-[var(--ink-muted)] sm:text-[15px]">
                      {featured.summary}
                    </p>

                    {featured.metrics && (
                      <dl className="m-0 grid grid-cols-2 gap-x-4 gap-y-2 border-y border-[var(--rule)]/80 py-3 sm:grid-cols-4">
                        {featured.metrics.map((metric) => (
                          <div key={metric.label} className="flex flex-col gap-0.5">
                            <dt className="font-mono-tech text-[16px] font-semibold text-[var(--ink)]">
                              {metric.value}
                            </dt>
                            <dd className="m-0 text-[11.5px] leading-snug text-[var(--ink-muted)]">
                              {metric.label}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(featured)}
                        className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-md bg-[var(--ink)] px-3.5 py-1.5 text-[13.5px] font-medium text-[var(--surface)] transition-opacity hover:opacity-90"
                      >
                        Read Case Study
                      </button>
                      {featured.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1 text-[13.5px] font-medium text-[var(--accent)] underline decoration-[var(--accent-border)] underline-offset-4 transition-colors hover:decoration-[var(--accent)]"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>

                  <ArchitectureDiagram id={featured.diagram} />
                </div>
              </motion.article>
            )}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
              {rest.map((project) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="editorial-card group flex flex-col gap-3 rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)] p-4 shadow-[var(--shadow-card)] transition-all hover:-translate-y-px hover:border-[var(--rule-strong)] hover:shadow-[var(--shadow-lift)] sm:p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11.5px] font-medium uppercase tracking-[0.06em] text-[var(--ink-faint)]">
                      {project.badge}
                    </span>
                    <span className="font-mono-tech text-[11.5px] text-[var(--ink-faint)]">
                      {project.year}
                    </span>
                  </div>

                  <ArchitectureDiagram id={project.diagram} compact />

                  <div className="flex flex-1 flex-col gap-1.5">
                    <h3 className="font-serif-display m-0 text-[1.22rem] leading-snug font-medium tracking-[-0.015em] text-[var(--ink)] sm:text-[1.3rem]">
                      {project.title}
                    </h3>
                    <p className="m-0 text-[13.5px] leading-[1.6] text-[var(--ink-muted)] sm:text-[14px]">
                      {project.summary}
                    </p>
                  </div>

                  {project.metrics && project.metrics.length > 0 && (
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 border-t border-[var(--rule)]/80 pt-2.5">
                      {project.metrics.map((metric) => (
                        <span
                          key={metric.label}
                          className="font-mono-tech text-[11.5px] text-[var(--ink-muted)]"
                        >
                          <strong className="font-semibold text-[var(--ink)]">
                            {metric.value}
                          </strong>{" "}
                          {metric.label}
                        </span>
                      ))}
                    </div>
                  )}

                  <footer className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[var(--rule)]/80 pt-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="cursor-pointer rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-1.5 text-[13px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      Case Study
                    </button>

                    <div className="flex flex-wrap items-center gap-3">
                      {project.links.length > 0 ? (
                        project.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--accent)] no-underline hover:underline hover:underline-offset-4"
                          >
                            {link.label.replace("Repository", "Repo")}
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ))
                      ) : (
                        <span className="font-mono-tech inline-flex items-center gap-1 text-[11.5px] text-[var(--ink-faint)]">
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          Private
                        </span>
                      )}
                    </div>
                  </footer>
                </motion.article>
              ))}
            </div>
          </div>
        </AnimatePresence>
      </div>

      <CaseStudyDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
