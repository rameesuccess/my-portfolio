import { ArrowUpRight } from "lucide-react";
import type { Project } from "../../types";
import ProjectLinks from "./ProjectLinks";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-xl">
      {/* Project Image */}
      <div className="relative aspect-[35/16] overflow-hidden bg-slate-950">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1400}
          height={640}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        <div className="absolute right-3 top-3 flex h-8 w-8 translate-y-2 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={16} />
        </div>
      </div>

      {/* Project Information */}
      <div className="relative flex flex-1 flex-col p-5 sm:p-6">
        {/* Title and Badge */}
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-bold text-[var(--text-primary)] transition-colors duration-300 group-hover:text-[var(--accent)]">
            {project.title}
          </h3>

          {project.badge && (
            <span className="rounded-full border border-orange-500/20 bg-orange-500/10 px-2.5 py-1 text-[9px] font-semibold text-[var(--accent)]">
              {project.badge}
            </span>
          )}
        </div>

        {/* Summary */}
        <p className="mb-5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
          {project.summary}
        </p>

        {/* Technologies */}
        <ul
          className="mb-6 flex flex-wrap gap-1.5"
          aria-label={`Technologies used in ${project.title}`}
        >
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-[var(--border-color)] bg-[var(--section-bg)] px-2.5 py-1.5 font-mono text-[10px] text-[var(--text-secondary)]"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Project Links */}
        <div className="mt-auto border-t border-[var(--border-color)] pt-4">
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
