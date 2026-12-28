import { SKILL_GROUPS } from "../data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-[var(--rule)] py-16 sm:py-22"
    >
      <div className="editorial-container">
        <div className="mb-10 max-w-xl">
          <p className="font-mono-tech m-0 text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
            Technical Stack
          </p>
          <h2 className="font-serif-display m-0 mt-2 text-[clamp(2rem,3.6vw,2.65rem)] font-medium tracking-tight text-[var(--ink)]">
            Tools I work with regularly
          </h2>
        </div>

        <dl className="m-0 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[240px_1fr] sm:items-baseline sm:gap-8"
            >
              <dt className="font-mono-tech text-[13px] font-medium uppercase tracking-[0.09em] text-[var(--ink-faint)]">
                {group.title}
              </dt>
              <dd className="m-0 text-[16.5px] leading-relaxed text-[var(--ink)]">
                {group.items.join(" · ")}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
