import { CheckCircle2, Clock, Target } from "lucide-react";
import useAutoScroll from "../hooks/useAutoScroll";

type StepState = "completed" | "current" | "upcoming";

interface LearningStep {
  number: string;
  title: string;
  state: StepState;
  description: string;
  skills: string[];
}

const steps: LearningStep[] = [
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

const statusStyles: Record<StepState, string> = {
  completed: "border-orange-500/20 bg-orange-500/10 text-[var(--accent)]",
  current:
    "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400",
  upcoming:
    "border-[var(--border-color)] bg-[var(--section-bg)] text-[var(--text-muted)]",
};

const statusLabels: Record<StepState, string> = {
  completed: "Completed",
  current: "Active Focus",
  upcoming: "Upcoming",
};

export default function LearningJourney() {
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

  // Render the cards
  const renderCards = (duplicate = false) =>
    steps.map((step) => {
      const isCompleted = step.state === "completed";
      const isCurrent = step.state === "current";

      const StatusIcon = isCompleted
        ? CheckCircle2
        : isCurrent
          ? Clock
          : Target;

      return (
        <article
          key={`${duplicate ? "duplicate-" : ""}${step.number}`}
          className={`w-[245px] shrink-0 rounded-xl border p-3.5 transition-all duration-300 sm:w-[260px] ${
            isCurrent
              ? "border-amber-500/40 bg-[var(--card-bg)] shadow-md shadow-amber-500/5"
              : isCompleted
                ? "border-[var(--border-color)] bg-[var(--card-bg)] hover:border-orange-500/40"
                : "border-[var(--border-color)] bg-[var(--card-bg)] opacity-75 hover:opacity-100"
          }`}
        >
          {/* Card Header */}
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <span className="font-mono text-[9px] font-bold tracking-wider text-[var(--text-muted)]">
              PHASE {step.number}
            </span>

            <span
              className={`flex items-center gap-1 rounded-md border px-1.5 py-1 text-[9px] ${statusStyles[step.state]}`}
            >
              <StatusIcon className="h-3 w-3" />
              {statusLabels[step.state]}
            </span>
          </div>

          {/* Title */}
          <h3 className="mb-2 min-h-[34px] text-[13px] font-bold leading-snug text-[var(--text-primary)]">
            {step.title}
          </h3>

          {/* Description */}
          <p className="mb-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
            {step.description}
          </p>

          {/* Skills */}
          <div className="flex flex-wrap gap-1 border-t border-[var(--border-color)] pt-2.5">
            {step.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-[var(--border-color)] bg-[var(--section-bg)] px-1.5 py-1 text-[9px] text-[var(--text-secondary)]"
              >
                {skill}
              </span>
            ))}
          </div>
        </article>
      );
    });

  return (
    <section
      id="journey"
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

      {/* Section Heading */}
      <div className="relative z-10 mx-auto mb-7 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
            Progression & Growth
          </p>

          <h2 className="mb-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            My Learning Journey
          </h2>

          <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />

          <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            My progression from web fundamentals to modern frontend development
            and full-stack engineering.
          </p>
        </div>
      </div>

      {/* Continuous Moving Timeline */}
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
        onTouchCancel={handleTouchEnd}
      >
        <div className="flex w-max">
          {/* Original Cards */}
          <div className="flex shrink-0 gap-3 px-1">{renderCards()}</div>

          {/* Duplicate Cards */}
          <div className="flex shrink-0 gap-3 px-1" aria-hidden="true">
            {renderCards(true)}
          </div>
        </div>
      </div>

      {/* Footer */}
      <p className="relative z-10 mt-5 px-4 text-center text-[10px] text-[var(--text-muted)] sm:text-xs">
        Continuously learning, building, and improving through practical
        projects.
      </p>
    </section>
  );
}
