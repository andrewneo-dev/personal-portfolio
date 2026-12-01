"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import type { Project } from "@/data/portfolio";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Escape to close, lock page scroll and move focus into the dialog
  useEffect(() => {
    if (!project) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-foreground/40 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
        >
          <motion.div
            className="max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-background shadow-2xl sm:rounded-2xl"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-border bg-background px-6 py-5 sm:px-8">
              <div>
                <p className="text-sm text-faint">
                  {project.year}, {project.tagline}
                </p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                  {project.title}
                </h3>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="rounded-full p-2 text-muted transition-colors hover:bg-wash hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-8 px-6 py-7 sm:px-8">
              <section>
                <h4 className="text-base font-semibold">The problem</h4>
                <p className="mt-2 text-base leading-relaxed text-muted">
                  {project.problem}
                </p>
              </section>

              <section>
                <h4 className="text-base font-semibold">How it is built</h4>
                <p className="mt-2 text-base leading-relaxed text-muted">
                  {project.architecture}
                </p>
              </section>

              <section>
                <h4 className="text-base font-semibold">Results</h4>
                <ul className="mt-3 space-y-2">
                  {project.results.map((result) => (
                    <li
                      key={result.slice(0, 32)}
                      className="flex gap-3 text-base leading-relaxed text-muted"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {result}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="border-t border-border pt-6">
                <ul className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-border px-3 py-1 text-sm text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                {(project.demoUrl || project.sourceUrl) && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-foreground"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        Open live site
                      </a>
                    )}
                    {project.sourceUrl && (
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-foreground"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        View source
                      </a>
                    )}
                  </div>
                )}
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
