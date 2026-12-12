import React from "react";
import { Layout, Server, Database, Code, Terminal } from "lucide-react";

type SkillStatus = "practical" | "learning" | "exploring";

interface Skill {
  name: string;
  status: SkillStatus;
  note?: string;
}

interface SkillCategory {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  description: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    icon: Layout,
    color: "text-blue-400",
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
    color: "text-purple-400",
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
    color: "text-emerald-400",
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
    color: "text-orange-400",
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
    color: "text-cyan-400",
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
  practical: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  learning: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  exploring: "bg-slate-500/10 text-slate-400 border-slate-500/20",
};

const statusLabels: Record<SkillStatus, string> = {
  practical: "Practical",
  learning: "Learning",
  exploring: "Exploring",
};

export default function Skills() {
  const movingCategories = [...skillCategories, ...skillCategories];

  return (
    <section
      id="skills"
      className="py-10 sm:py-12 bg-[#090d16] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Section Heading */}
        <div className="text-center max-w-xl mx-auto mb-7">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-400 mb-2">
            MY TECHNICAL EXPERTISE
          </p>

          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2">
            Technical Skills
          </h2>

          <div className="w-9 h-0.5 bg-blue-500 mx-auto rounded-full mb-3" />

          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Technologies and tools I use while building and improving my
            development skills.
          </p>
        </div>

        {/* Compact Status Legend */}
        <div className="flex justify-center flex-wrap gap-3 mb-6">
          {(["practical", "learning", "exploring"] as SkillStatus[]).map(
            (status) => (
              <span
                key={status}
                className={`inline-flex items-center gap-1.5 text-[9px] px-2 py-1 rounded-full border ${statusStyles[status]}`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                {statusLabels[status]}
              </span>
            ),
          )}
        </div>
      </div>

      {/* Continuous Automatic Skills Animation */}
      <div className="skills-marquee w-full overflow-hidden">
        <div className="skills-marquee-track flex w-max gap-3 px-1">
          {movingCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <article
                key={`${category.id}-${index}`}
                aria-hidden={index >= skillCategories.length ? true : undefined}
                className="w-[245px] sm:w-[260px] shrink-0 rounded-xl p-3.5 bg-slate-900/70 border border-slate-800 hover:border-slate-600 transition-all duration-300"
              >
                {/* Category Header */}
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-slate-800/80 flex items-center justify-center">
                    <Icon className={`w-4 h-4 ${category.color}`} />
                  </div>

                  <h3 className="text-xs font-semibold text-white leading-snug">
                    {category.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-[10px] text-slate-400 leading-relaxed mb-3">
                  {category.description}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      title={statusLabels[skill.status]}
                      className={`text-[9px] px-1.5 py-1 rounded-md border ${statusStyles[skill.status]}`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>

                {/* Category Footer */}
                <div className="mt-3 pt-2 border-t border-slate-800/70 flex items-center justify-between">
                  <span className="text-[9px] text-slate-500">
                    {category.skills.length} Skills
                  </span>

                  <span className="text-[9px] text-slate-600 uppercase tracking-wider">
                    Technical
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
