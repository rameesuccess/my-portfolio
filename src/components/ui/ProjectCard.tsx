import { ArrowUpRight } from "lucide-react";
import type { Project } from "../../types";
import ProjectLinks from "./ProjectLinks";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative flex flex-col rounded-3xl bg-gradient-to-br from-slate-800/60 to-slate-950/90 border border-slate-700/60 overflow-hidden shadow-xl shadow-black/10 transition-all duration-500 hover:-translate-y-2 hover:border-blue-400/40 hover:shadow-2xl hover:shadow-blue-950/20">
      {/* Subtle Card Glow */}
      <div className="absolute -top-24 -right-24 w-56 h-56 rounded-full bg-blue-500/[0.06] blur-[70px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Project Image */}
      <div className="relative overflow-hidden aspect-[35/16] bg-slate-950">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1400}
          height={640}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />

        <div className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center bg-black/50 backdrop-blur-md border border-white/10 text-white opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <ArrowUpRight size={17} />
        </div>
      </div>

      {/* Project Information */}
      <div className="relative flex flex-col flex-1 p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors duration-300">
            {project.title}
          </h3>

          {project.badge && (
            <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-400/20">
              {project.badge}
            </span>
          )}
        </div>

        <p className="text-sm text-slate-400 leading-relaxed mb-6">
          {project.summary}
        </p>

        {/* Technologies */}
        <ul
          className="flex flex-wrap gap-2 mb-7"
          aria-label={`Technologies used in ${project.title}`}
        >
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="px-2.5 py-1.5 text-[11px] font-mono rounded-lg bg-slate-950/70 border border-slate-700/70 text-slate-300"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Project Links */}
        <div className="mt-auto pt-5 border-t border-slate-700/60">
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
