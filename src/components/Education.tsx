import {
  GraduationCap,
  MapPin,
  Calendar,
  BookOpen,
  CheckCircle,
} from "lucide-react";

export default function Education() {
  const academicFocusAreas = [
    {
      title: "Programming & OOP",
      detail:
        "Object-oriented programming principles with Java, modular structures, and design.",
    },
    {
      title: "Web Development",
      detail:
        "HTML5, CSS3, modern JavaScript, responsive interfaces, and React workflows.",
    },
    {
      title: "Database Concepts",
      detail:
        "Relational data modeling, MySQL fundamentals, and database normalization.",
    },
    {
      title: "CS Fundamentals",
      detail:
        "Algorithms, data structures, and computer science problem-solving.",
    },
  ];

  return (
    <section
      id="education"
      className="relative overflow-hidden border-y border-[var(--border-color)] bg-[var(--page-bg)] py-14 transition-colors duration-300 sm:py-16"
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

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-9 max-w-2xl text-center">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
            Academic Background
          </p>

          <h2 className="mb-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Education
          </h2>

          <div className="mx-auto h-1 w-12 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
        </div>

        {/* Main Education Card */}
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5 shadow-lg transition-all duration-300 hover:border-orange-500/30 sm:p-7">
            {/* University Information */}
            <div className="flex flex-col justify-between gap-5 border-b border-[var(--border-color)] pb-6 md:flex-row md:items-start">
              <div className="flex items-start gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10">
                  <GraduationCap className="h-6 w-6 text-[var(--accent)]" />
                </div>

                <div>
                  <h3 className="mb-1 text-base font-bold leading-snug text-[var(--text-primary)] sm:text-xl">
                    Bachelor of Science in Computer Science
                  </h3>

                  <p className="mb-3 text-sm font-semibold text-[var(--accent)]">
                    Haramaya University
                  </p>

                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[var(--text-secondary)]">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                      Haramaya, Ethiopia
                    </span>

                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" />
                      Expected Graduation: 2028
                    </span>
                  </div>
                </div>
              </div>

              {/* Enrollment Status */}
              <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1.5 text-[10px] font-semibold text-[var(--accent)]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-500" />
                Currently Enrolled
              </span>
            </div>

            {/* Description */}
            <div className="border-b border-[var(--border-color)] py-5">
              <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                Studying Computer Science while developing practical skills in
                programming, web development, database concepts, and
                object-oriented software design.
              </p>
            </div>

            {/* Academic Focus Areas */}
            <div className="pt-5">
              <h4 className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                <BookOpen className="h-4 w-4 text-[var(--accent)]" />
                Key Areas of Academic & Practical Exploration
              </h4>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {academicFocusAreas.map((area) => (
                  <div
                    key={area.title}
                    className="rounded-xl border border-[var(--border-color)] bg-[var(--section-bg)] p-3.5 transition-all duration-300 hover:border-orange-500/40"
                  >
                    <div className="mb-1.5 flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 shrink-0 text-[var(--accent)]" />

                      <span className="text-xs font-bold text-[var(--text-primary)]">
                        {area.title}
                      </span>
                    </div>

                    <p className="pl-6 text-[10px] leading-relaxed text-[var(--text-secondary)] sm:text-xs">
                      {area.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
