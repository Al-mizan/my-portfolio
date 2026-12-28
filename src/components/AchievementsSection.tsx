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
      className="border-b border-[var(--rule)] bg-[var(--surface-subtle)]/40 py-12 sm:py-16"
    >
      <div className="editorial-container flex flex-col gap-12">
        {/* Hackathons */}
        <div>
          <div className="mb-6 max-w-xl">
            <p className="font-mono-tech m-0 text-[11.5px] font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
              Hackathons
            </p>
            <h2 className="font-serif-display m-0 mt-1.5 text-[clamp(1.55rem,2.6vw,2rem)] leading-[1.15] font-medium tracking-[-0.02em] text-[var(--ink)]">
              Competitions &amp; finalist rounds
            </h2>
          </div>

          <div className="divide-y divide-[var(--rule)]/85 border-y border-[var(--rule)]">
            {HACKATHONS.map((hack) => (
              <article
                key={hack.name}
                className="grid grid-cols-1 gap-2.5 py-4.5 md:grid-cols-[230px_1fr] md:gap-8"
              >
                <div className="flex flex-col gap-1">
                  <span className="font-mono-tech inline-flex w-fit items-center rounded bg-[var(--accent-soft)] px-2 py-0.5 text-[11.5px] font-medium text-[var(--accent)]">
                    {hack.result}
                  </span>
                  <p className="font-mono-tech m-0 mt-0.5 text-[11.5px] text-[var(--ink-faint)]">
                    {hack.meta}
                  </p>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-serif-display m-0 text-[1.2rem] font-medium text-[var(--ink)] sm:text-[1.28rem]">
                    {hack.name}
                  </h3>
                  <p className="m-0 max-w-[66ch] text-[14px] leading-[1.6] text-[var(--ink-muted)]">
                    {hack.detail}
                  </p>
                  {hack.certificateUrl && (
                    <a
                      href={hack.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-1 pt-0.5 text-[13px] font-medium text-[var(--accent)] no-underline hover:underline hover:underline-offset-4"
                    >
                      View Certificate
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Competitive Programming */}
        <div>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono-tech m-0 text-[11.5px] font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
                Competitive Programming
              </p>
              <h2 className="font-serif-display m-0 mt-1.5 text-[clamp(1.35rem,2.2vw,1.65rem)] leading-[1.18] font-medium tracking-[-0.02em] text-[var(--ink)]">
                Problem solving &amp; contest record
              </h2>
            </div>
            <a
              href={SITE.socials.cpRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--accent)] no-underline hover:underline hover:underline-offset-4"
            >
              C++ Solutions Repo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <dl className="m-0 grid grid-cols-1 gap-4 rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)] p-4.5 shadow-[var(--shadow-card)] sm:grid-cols-2 sm:p-5 lg:grid-cols-4">
            {CP_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-0.5">
                <dt className="font-mono-tech text-[11.5px] font-medium uppercase tracking-[0.08em] text-[var(--ink-faint)]">
                  {stat.label}
                </dt>
                <dd className="m-0 text-[14.5px] font-semibold text-[var(--ink)]">
                  {"href" in stat ? (
                    <a
                      href={stat.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--ink)] no-underline transition-colors hover:text-[var(--accent)]"
                    >
                      {stat.value}
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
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
          <div className="mb-5 max-w-xl">
            <p className="font-mono-tech m-0 text-[11.5px] font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
              Certifications
            </p>
            <h2 className="font-serif-display m-0 mt-1.5 text-[clamp(1.35rem,2.2vw,1.65rem)] leading-[1.18] font-medium tracking-[-0.02em] text-[var(--ink)]">
              Verified training &amp; credentials
            </h2>
          </div>

          <ul className="m-0 list-none divide-y divide-[var(--rule)]/85 border-y border-[var(--rule)] p-0">
            {CERTIFICATIONS.map((cert) => (
              <li
                key={cert.title}
                className="flex flex-col justify-between gap-1.5 py-3.5 sm:flex-row sm:items-center sm:gap-6"
              >
                <div className="min-w-0">
                  <h3 className="m-0 text-[14.5px] font-semibold text-[var(--ink)]">
                    {cert.title}
                  </h3>
                  <p className="m-0 mt-0.5 text-[13px] text-[var(--ink-muted)]">
                    {cert.issuer}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3.5">
                  <span className="font-mono-tech text-[11.5px] text-[var(--ink-faint)]">
                    {cert.date}
                  </span>
                  <a
                    href={cert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--accent)] no-underline hover:underline hover:underline-offset-4"
                  >
                    Certificate
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
