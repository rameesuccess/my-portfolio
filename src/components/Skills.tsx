import { Layout, Server, Database, Code, Terminal } from "lucide-react";
import useAutoScroll from "../hooks/useAutoScroll";
type SkillStatus = "practical" | "learning" | "exploring";

interface Skill {
  name: string;
  status: SkillStatus;
}

interface SkillCategory {
  id: string;
  title: string;
  icon: React.ElementType;
  description: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    icon: Layout,
    description: "Building responsive and interactive user interfaces.",
    skills: [
      { name: "HTML5", status: "practical" },
      { name: "CSS3", status: "practical" },
      { name: "JavaScript (ES6+)", status: "practical" },
      { name: "DOM Manipulation", status: "practical" },
      { name: "Responsive Web Design", status: "practical" },
      { name: "React", status: "practical" },
      { name: "TypeScript", status: "practical" },
      { name: "Next.js", status: "learning" },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    icon: Server,
    description: "Learning server-side development and API architecture.",
    skills: [
      { name: "Node.js", status: "learning" },
      { name: "Express.js", status: "learning" },
      { name: "REST API Development", status: "learning" },
    ],
  },
  {
    id: "database",
    title: "Databases & Storage",
    icon: Database,
    description: "Working with relational databases and data storage.",
    skills: [
      { name: "MySQL Fundamentals", status: "practical" },
      { name: "Database Schema Design", status: "practical" },
      { name: "Browser Local Storage", status: "practical" },
      { name: "PostgreSQL", status: "exploring" },
      { name: "MongoDB", status: "exploring" },
    ],
  },
  {
    id: "programming",
    title: "Programming & CS Foundations",
    icon: Code,
    description: "Developing programming and computer science fundamentals.",
    skills: [
      { name: "Java", status: "practical" },
      { name: "Object-Oriented Programming", status: "practical" },
      { name: "Classes & Objects", status: "practical" },
      { name: "Encapsulation", status: "practical" },
      { name: "Methods & Getters/Setters", status: "practical" },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools & Workflow",
    icon: Terminal,
    description: "Using modern tools for development and collaboration.",
    skills: [
      { name: "Git", status: "practical" },
      { name: "GitHub", status: "practical" },
      { name: "VS Code", status: "practical" },
      { name: "Apache NetBeans", status: "practical" },
    ],
  },
];

const statusStyles: Record<SkillStatus, string> = {
  practical: "border-orange-500/20 bg-orange-500/10 text-[var(--accent)]",

  learning:
    "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400",

  exploring:
    "border-[var(--border-color)] bg-[var(--section-bg)] text-[var(--text-muted)]",
};

const statusLabels: Record<SkillStatus, string> = {
  practical: "Practical",
  learning: "Learning",
  exploring: "Exploring",
};

export default function Skills() {
  const movingCategories = [...skillCategories, ...skillCategories];

  const {
    containerRef,
    handleMouseEnter,
    handleMouseLeave,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleTouchStart,
    handleTouchEnd,
  } = useAutoScroll(30);
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-y border-[var(--border-color)] bg-[var(--section-bg)] py-12 transition-colors duration-300 sm:py-14"
    >
      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage: `
            linear-gradient(var(--grid-line) 1px, transparent 1px),
            linear-gradient(90deg, var(--grid-line) 1px, transparent 1px),
            radial-gradient(circle, var(--grid-dot) 1px, transparent 1.5px)
          `,
          backgroundSize: "36px 36px",
          backgroundPosition: "center",
        }}
      />

      <div className="relative z-10 mx-auto mb-7 max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-7 max-w-xl text-center">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
            My Technical Expertise
          </p>

          <h2 className="mb-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Technical Skills
          </h2>

          <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />

          <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            Technologies and tools I use while building and improving my
            development skills.
          </p>
        </div>

        {/* Skill Status Legend */}
        <div className="flex flex-wrap justify-center gap-3">
          {(["practical", "learning", "exploring"] as SkillStatus[]).map(
            (status) => (
              <span
                key={status}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] ${statusStyles[status]}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {statusLabels[status]}
              </span>
            ),
          )}
        </div>
      </div>

      {/* Continuous Automatic Skills Animation */}
      <div
        ref={containerRef}
        className="marquee-scroll-container relative z-10 w-full"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="flex w-max">
          <div className="flex shrink-0 gap-3 px-1">
            {movingCategories.map((category, index) => {
              const Icon = category.icon;

              return (
                <article
                  key={`${category.id}-${index}`}
                  aria-hidden={
                    index >= skillCategories.length ? true : undefined
                  }
                  className="w-[245px] shrink-0 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:shadow-lg hover:shadow-orange-500/5 sm:w-[260px]"
                >
                  {/* Category Header */}
                  <div className="mb-2 flex items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-orange-500/20 bg-orange-500/10">
                      <Icon className="h-4 w-4 text-[var(--accent)]" />
                    </div>

                    <h3 className="text-xs font-bold leading-snug text-[var(--text-primary)]">
                      {category.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="mb-3 text-[10px] leading-relaxed text-[var(--text-secondary)]">
                    {category.description}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        title={statusLabels[skill.status]}
                        className={`rounded-md border px-1.5 py-1 text-[9px] font-medium ${statusStyles[skill.status]}`}
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>

                  {/* Category Footer */}
                  <div className="mt-3 flex items-center justify-between border-t border-[var(--border-color)] pt-2">
                    <span className="text-[9px] text-[var(--text-muted)]">
                      {category.skills.length} Skills
                    </span>

                    <span className="text-[9px] font-medium uppercase tracking-wider text-[var(--accent)]">
                      Technical
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="flex shrink-0 gap-3 px-1" aria-hidden="true">
            {skillCategories.map((category) => {
              const Icon = category.icon;

              return (
                <article
                  key={category.id}
                  className="w-[245px] shrink-0 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:shadow-lg hover:shadow-orange-500/5 sm:w-[260px]"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-orange-500/20 bg-orange-500/10">
                      <Icon className="h-4 w-4 text-[var(--accent)]" />
                    </div>

                    <h3 className="text-xs font-bold leading-snug text-[var(--text-primary)]">
                      {category.title}
                    </h3>
                  </div>

                  <p className="mb-3 text-[10px] leading-relaxed text-[var(--text-secondary)]">
                    {category.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        title={statusLabels[skill.status]}
                        className={`rounded-md border px-1.5 py-1 text-[9px] font-medium ${statusStyles[skill.status]}`}
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[var(--border-color)] pt-2">
                    <span className="text-[9px] text-[var(--text-muted)]">
                      {category.skills.length} Skills
                    </span>

                    <span className="text-[9px] font-medium uppercase tracking-wider text-[var(--accent)]">
                      Technical
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
