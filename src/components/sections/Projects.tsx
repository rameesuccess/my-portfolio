import { useState } from "react";
import { projects } from "../../data/projects";
import type { ProjectCategory } from "../../types";

import FeaturedProjectCard from "../ui/FeaturedProjectCard";
import ProjectCard from "../ui/ProjectCard";

import { ArrowUpRight, Sparkles } from "lucide-react";

const categories = [
  "All Projects",
  "Web Development",
  "Mobile Application Development",
  "UI/UX Design",
  "Telegram Bot Development",
] as const;

type CategoryFilter = (typeof categories)[number];

export default function Projects() {
  const [activeCategory, setActiveCategory] =
    useState<CategoryFilter>("All Projects");

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === (activeCategory as ProjectCategory),
        );

  const showFeatured = activeCategory === "All Projects";

  return (
    <section
      id="projects"
      className="relative isolate overflow-hidden py-24 sm:py-32 bg-[#080808] border-y border-white/[0.07]"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.12]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
          maskImage:
            "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
        }}
      />

      {/* Blue ambient lighting */}
      <div className="absolute -top-40 -left-40 -z-10 w-[450px] h-[450px] rounded-full bg-blue-600/[0.08] blur-[140px]" />

      <div className="absolute bottom-0 -right-40 -z-10 w-[450px] h-[450px] rounded-full bg-cyan-500/[0.05] blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section heading */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/[0.06] text-blue-400 text-xs font-semibold uppercase tracking-[0.18em] mb-6">
            <Sparkles size={14} />
            Portfolio
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-5">
            Selected <span className="text-blue-400">Projects.</span>
          </h2>

          <p className="max-w-2xl text-base sm:text-lg text-slate-400 leading-relaxed">
            A collection of projects, experiments and applications built through
            learning, creativity and problem solving.
          </p>
        </div>

        {/* Project category navigation */}
        <div className="mb-12">
          <div className="flex flex-wrap items-center gap-3">
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`
                    px-5 py-3
                    rounded-full
                    text-sm
                    font-semibold
                    whitespace-nowrap
                    border
                    transition-all
                    duration-300
                    cursor-pointer

                    ${
                      isActive
                        ? "bg-white text-black border-white shadow-[0_0_25px_rgba(59,130,246,0.15)]"
                        : "bg-[#111111] text-slate-400 border-white/[0.09] hover:text-white hover:border-blue-500/50 hover:bg-blue-500/[0.06]"
                    }
                  `}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects display */}
        {filteredProjects.length > 0 ? (
          <div key={activeCategory} className="animate-projects">
            {/* Featured project: only in All Projects */}
            {showFeatured && filteredProjects[0] && (
              <div className="mb-8">
                <FeaturedProjectCard project={filteredProjects[0]} />
              </div>
            )}

            {/* Remaining projects */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {(showFeatured
                ? filteredProjects.slice(1)
                : filteredProjects
              ).map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        ) : (
          /* Empty category state */
          <div className="py-24 text-center rounded-3xl border border-white/[0.08] bg-white/[0.02]">
            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <ArrowUpRight className="w-7 h-7 text-blue-400" />
            </div>

            <h3 className="text-xl font-bold text-white mb-3">
              Projects Coming Soon
            </h3>

            <p className="text-slate-400 text-sm">
              I'm currently working on projects in this category. Check back
              soon!
            </p>
          </div>
        )}

        {/* Bottom decoration */}
        <div className="mt-16 flex items-center justify-center gap-3">
          <span className="w-12 h-px bg-gradient-to-r from-transparent to-blue-500/50" />

          <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />

          <span className="w-12 h-px bg-gradient-to-l from-transparent to-blue-500/50" />
        </div>
      </div>
    </section>
  );
}
