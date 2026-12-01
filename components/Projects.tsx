"use client";

import { useCallback, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/portfolio";
import ProjectCover from "@/components/ProjectCover";
import ProjectModal from "@/components/ProjectModal";

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const close = useCallback(() => setActive(null), []);

  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="border-t border-border py-20 sm:py-28">
      <div className="page-column">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Selected work
          </h2>
          <p className="max-w-[40ch] text-base text-muted">
            Select a project to read the problem, how it is built and what it
            achieved.
          </p>
        </div>

        <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {featured.map((project, index) => (
            <li key={project.slug} className={index === 0 ? "md:col-span-2" : ""}>
              <button
                type="button"
                onClick={() => setActive(project)}
                className={`group block w-full text-left ${
                  index === 0 ? "md:grid md:grid-cols-5 md:items-center md:gap-10" : ""
                }`}
              >
                <div className={index === 0 ? "md:col-span-3" : ""}>
                  <div className="transition-transform duration-300 group-hover:-translate-y-1">
                    <ProjectCover project={project} />
                  </div>
                </div>
                <div className={index === 0 ? "mt-6 md:col-span-2 md:mt-0" : "mt-6"}>
                  <p className="text-sm text-faint">
                    {project.year}, {project.tagline}
                  </p>
                  <h3
                    className={`mt-2 font-semibold tracking-tight group-hover:text-accent ${
                      index === 0 ? "text-3xl" : "text-2xl"
                    }`}
                  >
                    {project.title}
                  </h3>
                  <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.tech.slice(0, 5).map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-border px-3 py-1 text-sm text-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </button>
            </li>
          ))}
        </ul>

        <h3 className="mt-20 text-xl font-semibold tracking-tight">
          More projects
        </h3>
        <ul className="mt-4 border-t border-border">
          {others.map((project) => (
            <li key={project.slug} className="border-b border-border">
              <button
                type="button"
                onClick={() => setActive(project)}
                className="group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-5 text-left sm:grid-cols-[4rem_1fr_1.4fr_auto]"
              >
                <span className="hidden text-sm tabular-nums text-faint sm:block">
                  {project.year}
                </span>
                <span className="text-lg font-medium group-hover:text-accent">
                  {project.title}
                </span>
                <span className="col-span-2 text-base text-muted sm:col-span-1">
                  {project.tagline}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="col-start-2 row-start-1 h-5 w-5 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:col-start-4"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <ProjectModal project={active} onClose={close} />
    </section>
  );
}
