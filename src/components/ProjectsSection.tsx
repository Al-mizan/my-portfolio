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
      className="border-b border-[var(--rule)] bg-[var(--surface-subtle)]/45 py-16 sm:py-22"
    >
      <div className="editorial-container">
        <div className="mb-10 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-xl">
            <p className="font-mono-tech m-0 text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
              Selected Work
            </p>
            <h2 className="font-serif-display m-0 mt-2 text-[clamp(2rem,3.6vw,2.65rem)] font-medium tracking-tight text-[var(--ink)]">
              Systems built around real failure modes
            </h2>
            <p className="m-0 mt-2.5 text-base leading-relaxed text-[var(--ink-muted)] sm:text-[17px]">
              Open any project for the architecture sketch, design trade-offs, and measured results.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="grid w-full shrink-0 grid-cols-2 gap-1.5 rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)] p-1.5 sm:inline-flex sm:w-auto sm:flex-wrap"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={active}
                  className={`relative min-h-[44px] cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-2.5 text-center text-[14.5px] font-semibold transition-colors sm:px-4.5 sm:text-[16px] ${
                    active
                      ? "text-white"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[var(--accent-button)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          <div className="flex flex-col gap-6">
            {featured && (
              <motion.article
                key={featured.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="editorial-card rounded-2xl border border-[var(--accent-border)] border-t-[3px] border-t-[var(--accent)] bg-[var(--surface-elevated)] p-6 shadow-[var(--shadow-card)] sm:p-8"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.08fr_1fr] lg:items-center lg:gap-10">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech inline-flex items-center rounded-md bg-[var(--accent-soft)] px-2.5 py-1 text-[13px] font-medium text-[var(--accent)]">
                        {featured.badge}
                      </span>
                      <span className="font-mono-tech text-[13px] text-[var(--ink-faint)]">
                        {featured.year} · {featured.visibility}
                      </span>
                    </div>

                    <h3 className="font-serif-display m-0 text-[1.75rem] font-medium tracking-tight text-[var(--ink)] sm:text-[2.1rem]">
                      {featured.title}
                    </h3>

                    <p className="m-0 text-base leading-relaxed text-[var(--ink-muted)] sm:text-[17px]">
                      {featured.summary}
                    </p>

                    {featured.metrics && (
                      <dl className="m-0 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-[var(--rule)] py-4 sm:grid-cols-4">
                        {featured.metrics.map((metric) => (
                          <div key={metric.label} className="flex flex-col gap-0.5">
                            <dt className="font-mono-tech text-xl font-semibold text-[var(--ink)]">
                              {metric.value}
                            </dt>
                            <dd className="m-0 text-[13px] leading-snug text-[var(--ink-muted)]">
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
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--ink)] px-4.5 py-2.5 text-[15px] font-semibold text-[var(--surface)] transition-opacity hover:opacity-90"
                      >
                        Read Case Study
                      </button>
                      {featured.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1 text-[15px] font-semibold text-[var(--accent)] underline decoration-[var(--accent-border)] underline-offset-4 transition-colors hover:decoration-[var(--accent)]"
                        >
                          {link.label}
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>

                  <ArchitectureDiagram id={featured.diagram} />
                </div>
              </motion.article>
            )}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {rest.map((project) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="editorial-card group flex flex-col gap-4 rounded-2xl border border-[var(--rule)] bg-[var(--surface-elevated)] p-5 shadow-[var(--shadow-card)] transition-shadow hover:border-[var(--rule-strong)] hover:shadow-[var(--shadow-lift)] sm:p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[13px] font-medium uppercase tracking-[0.06em] text-[var(--ink-faint)]">
                      {project.badge}
                    </span>
                    <span className="font-mono-tech text-[13px] text-[var(--ink-faint)]">
                      {project.year}
                    </span>
                  </div>

                  <ArchitectureDiagram id={project.diagram} compact />

                  <div className="flex flex-1 flex-col gap-2">
                    <h3 className="font-serif-display m-0 text-[1.55rem] leading-snug font-medium tracking-tight text-[var(--ink)]">
                      {project.title}
                    </h3>
                    <p className="m-0 text-[15.5px] leading-relaxed text-[var(--ink-muted)]">
                      {project.summary}
                    </p>
                  </div>

                  {project.metrics && project.metrics.length > 0 && (
                    <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[var(--rule)] pt-3.5">
                      {project.metrics.map((metric) => (
                        <span
                          key={metric.label}
                          className="font-mono-tech text-[13px] text-[var(--ink-muted)]"
                        >
                          <strong className="font-semibold text-[var(--ink)]">
                            {metric.value}
                          </strong>{" "}
                          {metric.label}
                        </span>
                      ))}
                    </div>
                  )}

                  <footer className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[var(--rule)] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="cursor-pointer rounded-md border border-[var(--rule-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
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
                            className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)] no-underline hover:underline hover:underline-offset-4"
                          >
                            {link.label.replace("Repository", "Repo")}
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ))
                      ) : (
                        <span className="font-mono-tech inline-flex items-center gap-1.5 text-[13px] text-[var(--ink-faint)]">
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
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
