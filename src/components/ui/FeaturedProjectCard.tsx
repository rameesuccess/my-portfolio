import { Check, ArrowUpRight } from "lucide-react";
import type { Project } from "../../types";
import ProjectLinks from "./ProjectLinks";

interface FeaturedProjectCardProps {
  project: Project;
}

export default function FeaturedProjectCard({
  project,
}: FeaturedProjectCardProps) {
  return (
    <article className="group relative grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] shadow-xl transition-all duration-300 hover:border-orange-500/40 lg:grid-cols-2">
      {/* Project Image */}
      <div className="relative min-h-[230px] overflow-hidden bg-slate-950 sm:min-h-[300px] lg:min-h-[390px]">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1400}
          height={640}
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        <div className="absolute bottom-4 left-4 rounded-lg border border-orange-400/20 bg-black/65 px-3 py-1.5 text-[10px] font-semibold text-white backdrop-blur-md">
          Featured Project
        </div>
      </div>

      {/* Project Information */}
      <div className="relative flex flex-col justify-center p-5 sm:p-7 lg:p-9">
        {/* Badges */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {project.badge && (
            <span className="rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
              {project.badge}
            </span>
          )}

          {project.stack && (
            <span className="rounded-full border border-[var(--border-color)] bg-[var(--section-bg)] px-3 py-1 text-[10px] font-medium text-[var(--text-secondary)]">
              {project.stack}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="mb-4 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {project.title}

          <ArrowUpRight className="ml-2 inline-block h-5 w-5 -translate-y-1 text-[var(--accent)] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100" />
        </h3>

        {/* Summary */}
        <p className="mb-6 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
          {project.summary}
        </p>

        {/* Project Highlights */}
        {project.highlights && (
          <ul className="mb-6 space-y-2.5">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)]"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-orange-500/20 bg-orange-500/10">
                  <Check className="h-3 w-3 text-[var(--accent)]" />
                </span>

                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Technologies */}
        <div className="mb-6 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[var(--border-color)] bg-[var(--section-bg)] px-2.5 py-1.5 font-mono text-[10px] text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Project Links */}
        <div className="mt-auto border-t border-[var(--border-color)] pt-5">
          <ProjectLinks
            title={project.title}
            liveUrl={project.liveUrl}
            githubUrl={project.githubUrl}
          />
        </div>
      </div>
    </article>
  );
}
