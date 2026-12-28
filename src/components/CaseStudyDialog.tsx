import { useEffect, useRef } from "react";
import { ArrowUpRight, Lock, X } from "lucide-react";
import type { ProjectItem } from "../data/portfolio";
import { ArchitectureDiagram } from "./ArchitectureDiagram";

interface Props {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyDialog({ project, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };
    dialog.addEventListener("close", handleClose);

    // Safari fallback for closedby="any" light dismiss
    let cleanupPointer = () => {};
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      cleanupPointer = () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupPointer();
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="case-study-title"
      className="case-dialog"
    >
      {project && (
        <>
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[var(--rule)] bg-[var(--surface-elevated)] px-5 py-3.5 sm:px-6">
            <div className="min-w-0">
              <p className="font-mono-tech m-0 text-[11.5px] font-medium text-[var(--accent)]">
                {project.badge} · {project.year}
              </p>
              <h1
                id="case-study-title"
                className="font-serif-display m-0 mt-0.5 text-[1.35rem] font-medium tracking-[-0.015em] text-[var(--ink)] sm:text-[1.55rem]"
              >
                {project.title}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close case study"
              autoFocus
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--rule)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)] hover:bg-[var(--surface-subtle)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col gap-4.5 overflow-y-auto px-5 py-5 sm:px-6">
            <ArchitectureDiagram id={project.diagram} />

            {project.metrics && project.metrics.length > 0 && (
              <dl className="m-0 grid grid-cols-2 gap-3 rounded-lg border border-[var(--rule)] bg-[var(--surface)] p-3.5 sm:grid-cols-4">
                {project.metrics.map((metric) => (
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <h2 className="font-mono-tech m-0 text-[11.5px] font-medium uppercase tracking-[0.1em] text-[var(--ink-faint)]">
                  The Problem
                </h2>
                <p className="m-0 text-[14px] leading-[1.6] text-[var(--ink-muted)]">
                  {project.problem}
                </p>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-mono-tech m-0 text-[11.5px] font-medium uppercase tracking-[0.1em] text-[var(--ink-faint)]">
                  System Design
                </h2>
                <p className="m-0 text-[14px] leading-[1.6] text-[var(--ink-muted)]">
                  {project.approach}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <h2 className="font-mono-tech m-0 text-[11.5px] font-medium uppercase tracking-[0.1em] text-[var(--ink-faint)]">
                Key Implementation Details
              </h2>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[14px] leading-[1.58] text-[var(--ink)]">
                {project.highlights.map((item) => (
                  <li key={item} className="relative pl-4">
                    <span
                      aria-hidden="true"
                      className="absolute top-[0.58rem] left-0 h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--rule)]/80 pt-3">
              <p className="font-mono-tech m-0 text-[12px] leading-relaxed text-[var(--ink-muted)]">
                {project.stack.join(" · ")}
              </p>
              {project.note && (
                <p className="m-0 mt-1.5 text-[12px] text-[var(--ink-faint)]">{project.note}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--rule)]/80 pt-3.5">
              <div className="flex flex-wrap items-center gap-2">
                {project.links.length > 0 ? (
                  project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[var(--accent-button)] px-3.5 py-1.5 text-[13.5px] font-medium text-white no-underline transition-colors hover:bg-[var(--accent-button-hover)]"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))
                ) : (
                  <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-lg border border-[var(--rule)] bg-[var(--surface)] px-3 py-1.5 text-[12px] text-[var(--ink-muted)]">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    Private hackathon repository
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex min-h-[36px] cursor-pointer items-center rounded-lg border border-[var(--rule-strong)] bg-transparent px-3.5 py-1.5 text-[13.5px] font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-subtle)]"
              >
                Close
              </button>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
