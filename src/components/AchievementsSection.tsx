import { ArrowUpRight } from "lucide-react";
import {
  CERTIFICATIONS,
  CP_STATS,
  HACKATHONS,
  SITE,
} from "../data/portfolio";

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="border-b border-[var(--rule)] bg-[var(--surface-subtle)]/45 py-16 sm:py-22"
    >
      <div className="editorial-container flex flex-col gap-16">
        {/* Hackathons */}
        <div>
          <div className="mb-8 max-w-xl">
            <p className="font-mono-tech m-0 text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
              Hackathons
            </p>
            <h2 className="font-serif-display m-0 mt-2 text-[clamp(2rem,3.6vw,2.65rem)] font-medium tracking-tight text-[var(--ink)]">
              Competitions &amp; finalist rounds
            </h2>
          </div>

          <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
            {HACKATHONS.map((hack) => (
              <article
                key={hack.name}
                className="grid grid-cols-1 gap-3 py-6 md:grid-cols-[280px_1fr] md:gap-10"
              >
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono-tech inline-flex w-fit items-center rounded-md bg-[var(--accent-soft)] px-2.5 py-1 text-[13px] font-medium text-[var(--accent)]">
                    {hack.result}
                  </span>
                  <p className="font-mono-tech m-0 mt-1 text-[13px] text-[var(--ink-faint)]">
                    {hack.meta}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif-display m-0 text-[1.45rem] font-medium text-[var(--ink)]">
                    {hack.name}
                  </h3>
                  <p className="m-0 max-w-[66ch] text-base leading-relaxed text-[var(--ink-muted)]">
                    {hack.detail}
                  </p>
                  {hack.certificateUrl && (
                    <a
                      href={hack.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-1 pt-0.5 text-[15px] font-semibold text-[var(--accent)] no-underline hover:underline hover:underline-offset-4"
                    >
                      View Certificate
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Competitive Programming */}
        <div>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech m-0 text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
                Competitive Programming
              </p>
              <h2 className="font-serif-display m-0 mt-2 text-[clamp(1.75rem,3vw,2.15rem)] font-medium tracking-tight text-[var(--ink)]">
                Problem solving &amp; contest record
              </h2>
            </div>
            <a
              href={SITE.socials.cpRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[15px] font-semibold text-[var(--accent)] no-underline hover:underline hover:underline-offset-4"
            >
              C++ Solutions Repo
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <dl className="m-0 grid grid-cols-1 gap-5 rounded-2xl border border-[var(--rule)] bg-[var(--surface-elevated)] p-6 sm:grid-cols-2 lg:grid-cols-4">
            {CP_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <dt className="font-mono-tech text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--ink-faint)]">
                  {stat.label}
                </dt>
                <dd className="m-0 text-[16.5px] font-semibold text-[var(--ink)]">
                  {"href" in stat ? (
                    <a
                      href={stat.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--ink)] no-underline transition-colors hover:text-[var(--accent)]"
                    >
                      {stat.value}
                      <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    </a>
                  ) : (
                    stat.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Certifications */}
        <div>
          <div className="mb-8 max-w-xl">
            <p className="font-mono-tech m-0 text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
              Certifications
            </p>
            <h2 className="font-serif-display m-0 mt-2 text-[clamp(1.75rem,3vw,2.15rem)] font-medium tracking-tight text-[var(--ink)]">
              Verified training &amp; credentials
            </h2>
          </div>

          <ul className="m-0 list-none divide-y divide-[var(--rule)] border-y border-[var(--rule)] p-0">
            {CERTIFICATIONS.map((cert) => (
              <li
                key={cert.title}
                className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center sm:gap-6"
              >
                <div className="min-w-0">
                  <h3 className="m-0 text-[16.5px] font-semibold text-[var(--ink)]">
                    {cert.title}
                  </h3>
                  <p className="m-0 mt-0.5 text-[15px] text-[var(--ink-muted)]">
                    {cert.issuer}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <span className="font-mono-tech text-[13px] text-[var(--ink-faint)]">
                    {cert.date}
                  </span>
                  <a
                    href={cert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[15px] font-semibold text-[var(--accent)] no-underline hover:underline hover:underline-offset-4"
                  >
                    Certificate
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
