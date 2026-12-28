import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Copy, FileText, Mail, MapPin, Calendar } from "lucide-react";
import { SITE } from "../data/portfolio";

let lastCopyMessage = "";

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = Object.assign(document.createElement("textarea"), { value: text });
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

export function ContactSection() {
  const [copiedState, setCopiedState] = useState<"idle" | "copied" | "failed">("idle");
  const [draftLink, setDraftLink] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const copyBtnRef = useRef<HTMLButtonElement>(null);
  const copyTipRef = useRef<HTMLSpanElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const form = formRef.current;
    const announcer = announcerRef.current;
    if (!form || !announcer) return;

    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let timer: number | undefined;
    let announcedEl: Element | null = null;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const syncAria = (target: EventTarget | null, announce = false) => {
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement)) {
        return;
      }
      const invalid = target.matches(":user-invalid");
      if (invalid) {
        if (announce && !announced.has(target)) {
          const errorEl = target.dataset.error ? document.getElementById(target.dataset.error) : null;
          if (errorEl) {
            const labelText = target.labels?.[0]?.textContent?.replace("*", "").trim() || "Field";
            window.clearTimeout(timer);
            announcer.textContent = "";
            announcedEl = target;
            timer = window.setTimeout(() => {
              announcer.textContent = `${labelText}: ${errorEl.textContent?.trim() ?? ""}`;
            }, 400);
          }
          announced.add(target);
        }
        target.setAttribute("aria-invalid", "true");
        linkError(target, true);
        flagged.add(target);
      } else if (flagged.has(target) || target.getAttribute("aria-invalid") !== "true") {
        target.setAttribute("aria-invalid", "false");
        linkError(target, false);
        flagged.delete(target);
        announced.delete(target);
        if (announcedEl === target) {
          window.clearTimeout(timer);
          announcer.textContent = "";
        }
      }
    };

    form.querySelectorAll("input, select, textarea").forEach((el) => syncAria(el));

    const onBlur = (e: Event) => syncAria(e.target, true);
    const onInput = (e: Event) => {
      if (e.target instanceof HTMLElement && e.target.hasAttribute("aria-invalid")) {
        syncAria(e.target);
      }
    };
    const onChange = (e: Event) => syncAria(e.target, true);
    const onInvalid = (e: Event) => {
      if (e.target instanceof Element) {
        announced.add(e.target);
        syncAria(e.target);
      }
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onChange, true);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      window.clearTimeout(timer);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onChange, true);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    const btn = copyBtnRef.current;
    const tip = copyTipRef.current;
    if (!btn || !tip) return;

    let ok = false;
    try {
      await navigator.clipboard.writeText(SITE.email);
      ok = true;
    } catch {
      ok = legacyCopy(SITE.email);
    }

    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    btn.removeAttribute("data-copied");
    btn.removeAttribute("data-failed");

    let message = ok ? "Copied" : "Copy failed";
    if (message === lastCopyMessage) message += "\u00A0";
    lastCopyMessage = message;

    tip.textContent = "";
    void btn.offsetWidth;
    btn.setAttribute(ok ? "data-copied" : "data-failed", "");
    setCopiedState(ok ? "copied" : "failed");
    requestAnimationFrame(() => {
      tip.textContent = message;
    });

    copyTimerRef.current = window.setTimeout(() => {
      btn.removeAttribute("data-copied");
      btn.removeAttribute("data-failed");
      setCopiedState("idle");
      tip.textContent = "";
    }, 2200);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const company = String(data.get("company") || "").trim();
    const focus = String(data.get("focus") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = `[Portfolio] ${focus} — ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Team / Company: ${company}` : null,
      `Focus: ${focus}`,
      "",
      message,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    const mailtoUrl = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraftLink(mailtoUrl);

    const anchor = document.createElement("a");
    anchor.href = mailtoUrl;
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  return (
    <section id="contact" className="py-16 sm:py-22">
      <div className="editorial-container">
        <div className="mb-10 max-w-xl">
          <p className="font-mono-tech m-0 text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
            Contact
          </p>
          <h2 className="font-serif-display m-0 mt-2 text-[clamp(2rem,3.6vw,2.65rem)] font-medium tracking-tight text-[var(--ink)]">
            Start a conversation
          </h2>
          <p className="m-0 mt-2.5 text-base leading-relaxed text-[var(--ink-muted)] sm:text-[17px]">
            Open to AI evaluation, backend/distributed systems, and full-stack or mobile roles.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-12">
          <div className="flex flex-col gap-6 rounded-2xl border border-[var(--rule)] bg-[var(--surface-elevated)] p-6 shadow-[var(--shadow-card)] sm:p-8">
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <span className="font-mono-tech block text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--ink-faint)]">
                    Direct Email
                  </span>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${SITE.email}`}
                      className="break-all text-[15.5px] font-semibold text-[var(--ink)] no-underline hover:text-[var(--accent)]"
                    >
                      {SITE.email}
                    </a>
                    <span className="relative inline-flex items-center">
                      <button
                        ref={copyBtnRef}
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="copy-trigger inline-flex min-h-[32px] min-w-[32px] cursor-pointer items-center justify-center rounded-md border border-[var(--rule)] bg-[var(--surface)] px-2 py-1 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
                      >
                        {copiedState === "copied" ? (
                          <Check className="h-4 w-4 text-[var(--status-ok)]" aria-hidden="true" />
                        ) : (
                          <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                      <span
                        ref={copyTipRef}
                        role="status"
                        className="copy-tip font-mono-tech ml-2 text-[13px] text-[var(--ink-muted)]"
                      />
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <div>
                  <span className="font-mono-tech block text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--ink-faint)]">
                    Location
                  </span>
                  <p className="m-0 mt-0.5 text-[15.5px] font-medium text-[var(--ink)]">
                    {SITE.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <div>
                  <span className="font-mono-tech block text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--ink-faint)]">
                    Availability
                  </span>
                  <p className="m-0 mt-0.5 text-[15.5px] font-medium text-[var(--ink)]">
                    {SITE.status}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--rule)] pt-5">
              <p className="font-mono-tech m-0 text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--ink-faint)]">
                Where I contribute best
              </p>
              <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0 text-[15.5px] text-[var(--ink-muted)]">
                <li>English/Bangla RAG, LLM evaluation, and safety harnesses</li>
                <li>Concurrent Go and TypeScript APIs with PostgreSQL &amp; Redis</li>
                <li>Flutter, Kotlin Multiplatform, and Next.js applications</li>
              </ul>
            </div>

            <a
              href={SITE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-lg border border-[var(--rule-strong)] bg-[var(--surface)] px-4 py-2.5 text-[15px] font-semibold text-[var(--ink)] no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Download Resume PDF
            </a>
          </div>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 rounded-2xl border border-[var(--rule)] bg-[var(--surface-elevated)] p-6 shadow-[var(--shadow-card)] sm:p-8"
            aria-label="Send an email draft"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="c-name" className="text-sm font-semibold text-[var(--ink)]">
                  Your Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="c-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  data-error="c-name-error"
                  className="field-input"
                />
                <span id="c-name-error" className="field-error">
                  Error: Please enter your name.
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="c-email" className="text-sm font-semibold text-[var(--ink)]">
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="you@example.com"
                  data-error="c-email-error"
                  className="field-input"
                />
                <span id="c-email-error" className="field-error">
                  Error: Enter an email address like you@example.com.
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="c-company" className="text-sm font-semibold text-[var(--ink)]">
                  Team / Company
                </label>
                <input
                  id="c-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="Optional"
                  className="field-input"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="c-focus" className="text-sm font-semibold text-[var(--ink)]">
                  Focus Area <span aria-hidden="true">*</span>
                </label>
                <select
                  id="c-focus"
                  name="focus"
                  required
                  defaultValue=""
                  data-error="c-focus-error"
                  className="field-input"
                >
                  <option value="" disabled>
                    Select an area
                  </option>
                  <option value="AI / LLM Evaluation">AI / LLM Evaluation</option>
                  <option value="Backend / API Systems">Backend / API Systems</option>
                  <option value="Web or Mobile Engineering">Web or Mobile Engineering</option>
                  <option value="Research Collaboration">Research Collaboration</option>
                  <option value="Something else">Something else</option>
                </select>
                <span id="c-focus-error" className="field-error">
                  Error: Choose a focus area.
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="c-message" className="text-sm font-semibold text-[var(--ink)]">
                Message <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="c-message"
                name="message"
                rows={4}
                required
                placeholder="Share the role, timeline, or problem you are working on."
                data-error="c-message-error"
                className="field-input resize-y"
              />
              <span id="c-message-error" className="field-error">
                Error: Please include a short message.
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-lg bg-[var(--accent-button)] px-5 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-[var(--accent-button-hover)]"
              >
                Open Email Draft
              </button>
              <span className="font-mono-tech text-[13px] text-[var(--ink-faint)]">
                Opens your local mail app · no server storage
              </span>
            </div>

            {draftLink && (
              <p
                role="status"
                className="m-0 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3 text-[15px] text-[var(--ink)]"
              >
                Draft ready. If your email app did not open,{" "}
                <a
                  href={draftLink}
                  className="font-semibold text-[var(--accent)] underline underline-offset-4"
                >
                  click here to compose
                </a>
                .
              </p>
            )}
          </form>
        </div>

        <div ref={announcerRef} aria-live="polite" className="visually-hidden" />
      </div>
    </section>
  );
}
