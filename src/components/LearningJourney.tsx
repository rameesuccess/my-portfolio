import React from "react";
import { CheckCircle2, Clock, Target } from "lucide-react";

export default function LearningJourney() {
  const steps = [
    {
      number: "01",
      title: "HTML & CSS Fundamentals",
      state: "completed",
      description:
        "Learned semantic document layout, modern box model, flexbox, CSS grid, and responsive styling techniques.",
      skills: ["HTML5 Semantics", "CSS Flexbox/Grid", "Responsive Breakpoints"],
    },
    {
      number: "02",
      title: "JavaScript & DOM Manipulation",
      state: "completed",
      description:
        "Built interactive dynamic web logic, event handling, browser storage, arrays, and ES6+ modern features.",
      skills: ["ES6+ Syntax", "DOM Events", "Local Storage", "Array Methods"],
    },
    {
      number: "03",
      title: "Java Object-Oriented Programming",
      state: "completed",
      description:
        "Studied classes, objects, attributes, encapsulation, methods, and IDE workflows in NetBeans.",
      skills: [
        "OOP Principles",
        "Encapsulation",
        "Classes & Objects",
        "NetBeans",
      ],
    },
    {
      number: "04",
      title: "Git & GitHub Version Control",
      state: "completed",
      description:
        "Practiced Git commits, branch management, remote repository syncing, and project versioning.",
      skills: ["Git CLI", "GitHub Repositories", "Version Tracking"],
    },
    {
      number: "05",
      title: "MySQL & Database Design",
      state: "current",
      description:
        "Exploring relational schema design, primary and foreign keys, SQL querying fundamentals, and data integrity.",
      skills: ["Relational Schemas", "SQL Queries", "Data Modeling"],
    },
    {
      number: "06",
      title: "React & Component Architecture",
      state: "completed",
      description:
        "Developing single-page applications, component hierarchies, state management with hooks, and modern frontend tooling.",
      skills: ["React", "TypeScript", "TSX", "React Hooks"],
    },
    {
      number: "07",
      title: "Node.js & Express.js",
      state: "upcoming",
      description:
        "Learning server-side JavaScript, RESTful API design, HTTP request lifecycles, and backend route handling.",
      skills: ["Node.js Runtime", "Express Routing", "REST APIs"],
    },
    {
      number: "08",
      title: "Full-Stack Application Development",
      state: "upcoming",
      description:
        "Connecting React frontends to Express APIs and relational databases for end-to-end full-stack applications.",
      skills: [
        "Client-Server Integration",
        "Authentication Flow",
        "Full Deployment",
      ],
    },
  ];

  // Duplicate the steps to create a seamless infinite animation.
  const movingSteps = [...steps, ...steps];

  return (
    <section
      id="journey"
      className="py-10 sm:py-12 bg-[#090d16] border-y border-slate-800/60 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Heading */}
        <div className="text-center max-w-xl mx-auto mb-7">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-400 mb-2">
            PROGRESSION & GROWTH
          </p>

          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2">
            My Learning Journey
          </h2>

          <div className="w-9 h-0.5 bg-blue-500 mx-auto rounded-full mb-3" />

          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            My progression from web fundamentals to modern frontend development
            and full-stack engineering.
          </p>
        </div>
      </div>

      {/* Continuous Moving Timeline */}
      <div className="journey-marquee w-full overflow-hidden">
        <div className="journey-marquee-track flex w-max gap-3 px-1">
          {movingSteps.map((step, index) => {
            const isCompleted = step.state === "completed";
            const isCurrent = step.state === "current";

            return (
              <article
                key={`${step.number}-${index}`}
                aria-hidden={index >= steps.length ? true : undefined}
                className={`w-[245px] sm:w-[260px] shrink-0 rounded-xl p-3.5 border transition-all duration-300 ${
                  isCurrent
                    ? "bg-blue-950/30 border-blue-500/50"
                    : isCompleted
                      ? "bg-slate-900/70 border-slate-800 hover:border-slate-600"
                      : "bg-slate-950/50 border-slate-800/60 opacity-80"
                }`}
              >
                {/* Card Header */}
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[9px] font-mono font-bold tracking-wider text-slate-500">
                    PHASE {step.number}
                  </span>

                  {isCompleted && (
                    <span className="flex items-center gap-1 text-[9px] text-emerald-400">
                      <CheckCircle2 className="w-3 h-3" />
                      Completed
                    </span>
                  )}

                  {isCurrent && (
                    <span className="flex items-center gap-1 text-[9px] text-blue-400">
                      <Clock className="w-3 h-3" />
                      Active Focus
                    </span>
                  )}

                  {!isCompleted && !isCurrent && (
                    <span className="flex items-center gap-1 text-[9px] text-slate-400">
                      <Target className="w-3 h-3" />
                      Upcoming
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-[13px] font-semibold text-white leading-snug mb-2 min-h-[34px]">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
                  {step.description}
                </p>

                {/* Skills */}
                <div className="pt-2.5 border-t border-slate-800/70 flex flex-wrap gap-1">
                  {step.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[9px] px-1.5 py-1 rounded bg-slate-950/80 border border-slate-800/70 text-slate-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <p className="mt-5 text-center text-[10px] sm:text-xs text-slate-500 px-4">
        Continuously learning, building, and improving through practical
        projects.
      </p>
    </section>
  );
}
