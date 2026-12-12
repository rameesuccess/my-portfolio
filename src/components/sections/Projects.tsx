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
      className="relative isolate overflow-hidden border-y border-[var(--border-color)] bg-[var(--page-bg)] py-14 transition-colors duration-300 sm:py-16"
    >
      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-50"
        style={{
          backgroundImage: `
            linear-gradient(var(--grid-line) 1px, transparent 1px),
            linear-gradient(90deg, var(--grid-line) 1px, transparent 1px),
            radial-gradient(circle, var(--grid-dot) 1px, transparent 1.5px)
          `,
          backgroundSize: "36px 36px",
          backgroundPosition: "center",
          maskImage:
            "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
        }}
      />

      {/* Orange Ambient Lighting */}
      <div
        className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[350px] w-[350px]"
        style={{
          background:
            "radial-gradient(circle, rgba(249, 115, 22, 0.07), transparent 70%)",
        }}
      />

      <div
        className="pointer-events-none absolute -bottom-40 -right-40 -z-10 h-[350px] w-[350px]"
        style={{
          background:
            "radial-gradient(circle, rgba(245, 158, 11, 0.05), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-9">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
            <Sparkles size={13} />
            Portfolio
          </div>

          <h2 className="mb-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            Selected <span className="text-[var(--accent)]">Projects.</span>
          </h2>

          <p className="max-w-2xl text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            A collection of projects, experiments and applications built through
            learning, creativity and problem solving.
          </p>
        </div>

        {/* Project Category Navigation */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-2 text-[10px] font-semibold transition-all duration-300 sm:px-4 sm:text-xs ${
                    isActive
                      ? "border-orange-500 bg-orange-500 text-white shadow-md shadow-orange-500/20"
                      : "border-[var(--border-color)] bg-[var(--card-bg)] text-[var(--text-secondary)] hover:border-orange-500/50 hover:text-[var(--accent)]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Display */}
        {filteredProjects.length > 0 ? (
          <div key={activeCategory} className="animate-projects">
            {/* Featured Project */}
            {showFeatured && filteredProjects[0] && (
              <div className="mb-6">
                <FeaturedProjectCard project={filteredProjects[0]} />
              </div>
            )}

            {/* Remaining Projects */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {(showFeatured
                ? filteredProjects.slice(1)
                : filteredProjects
              ).map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        ) : (
          /* Empty Category State */
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] py-16 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10">
              <ArrowUpRight className="h-6 w-6 text-[var(--accent)]" />
            </div>

            <h3 className="mb-2 text-lg font-bold text-[var(--text-primary)]">
              Projects Coming Soon
            </h3>

            <p className="mx-auto max-w-md px-4 text-xs leading-relaxed text-[var(--text-secondary)]">
              I'm currently working on projects in this category. Check back
              soon!
            </p>
          </div>
        )}

        {/* Bottom Decoration */}
        <div className="mt-12 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-orange-500/50" />

          <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />

          <span className="h-px w-12 bg-gradient-to-l from-transparent to-orange-500/50" />
        </div>
      </div>
    </section>
  );
}
