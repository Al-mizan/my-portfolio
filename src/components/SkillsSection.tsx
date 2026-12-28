import { SKILL_GROUPS } from "../data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-[var(--rule)] py-12 sm:py-16"
    >
      <div className="editorial-container">
        <div className="mb-7 max-w-xl sm:mb-8">
          <p className="font-mono-tech m-0 text-[11.5px] font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
            Technical Stack
          </p>
          <h2 className="font-serif-display m-0 mt-1.5 text-[clamp(1.55rem,2.6vw,2rem)] leading-[1.15] font-medium tracking-[-0.02em] text-[var(--ink)]">
            Tools I work with regularly
          </h2>
        </div>

        <dl className="m-0 divide-y divide-[var(--rule)]/85 border-y border-[var(--rule)]">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-[200px_1fr] sm:items-baseline sm:gap-8"
            >
              <dt className="font-mono-tech text-[11.5px] font-medium uppercase tracking-[0.09em] text-[var(--ink-faint)]">
                {group.title}
              </dt>
              <dd className="m-0 text-[14.5px] leading-relaxed text-[var(--ink)]">
                {group.items.join(" · ")}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
