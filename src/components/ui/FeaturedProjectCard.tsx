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
    <article className="group relative grid grid-cols-1 lg:grid-cols-2 rounded-3xl bg-gradient-to-br from-slate-800/80 via-slate-900/95 to-[#080d18] border border-blue-500/25 overflow-hidden shadow-2xl shadow-blue-950/20 transition-all duration-500 hover:border-blue-400/50 hover:shadow-blue-900/20">
      {/* Card Ambient Glow */}
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Project Image */}
      <div className="relative min-h-[250px] lg:min-h-[420px] overflow-hidden bg-slate-950">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1400}
          height={640}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />

        <div className="absolute inset-0 border-b lg:border-b-0 lg:border-r border-white/5 pointer-events-none" />

        <div className="absolute bottom-5 left-5 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-xs font-medium text-white">
          Featured Project
        </div>
      </div>

      {/* Project Information */}
      <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:p-12">
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {project.badge && (
            <span className="text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-400/20">
              {project.badge}
            </span>
          )}

          {project.stack && (
            <span className="text-[11px] font-medium px-3 py-1.5 rounded-full bg-slate-800/80 text-slate-300 border border-slate-700/80">
              {project.stack}
            </span>
          )}
        </div>

        <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-5">
          {project.title}
          <ArrowUpRight className="inline-block ml-2 w-6 h-6 text-blue-400 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300" />
        </h3>

        <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-7">
          {project.summary}
        </p>

        {project.highlights && (
          <ul className="space-y-3 mb-8">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-slate-300"
              >
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-500/10 border border-blue-400/20 shrink-0">
                  <Check className="w-3 h-3 text-cyan-400" />
                </span>

                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-2 mb-8">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 text-xs font-mono rounded-lg bg-slate-950/70 border border-slate-700/70 text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-6 border-t border-slate-700/60">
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
