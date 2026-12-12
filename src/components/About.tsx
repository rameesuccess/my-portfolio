import {
  GraduationCap,
  FolderGit2,
  Calendar,
  Briefcase,
  Languages,
  MapPin,
} from "lucide-react";

export default function About() {
  const infoCards = [
    {
      title: "Computer Science Student",
      subtitle: "Haramaya University",
      description:
        "Undergraduate studies in algorithms, database design, and object-oriented software engineering.",
      icon: GraduationCap,
    },
    {
      title: "5+ Projects",
      subtitle: "Personal & Academic",
      description:
        "Built hands-on web applications, utilities, and OOP exercises exploring real user workflows.",
      icon: FolderGit2,
    },
    {
      title: "Expected Graduation: 2028",
      subtitle: "B.Sc. in Computer Science",
      description:
        "Committed to steady four-year academic rigor and parallel practical software craftsmanship.",
      icon: Calendar,
    },
    {
      title: "Open to Opportunities",
      subtitle: "Internships & Junior Roles",
      description:
        "Eager to collaborate, contribute to real-world development teams, and learn from experienced mentors.",
      icon: Briefcase,
    },
  ];

  const languages = [
    {
      name: "English",
      level: "Professional & Technical Proficiency",
    },
    {
      name: "Afaan Oromoo",
      level: "Native / Bilingual",
    },
    {
      name: "Amharic",
      level: "Professional Fluency",
    },
  ];

  return (
    <section
      id="about"
      className="relative border-y border-[var(--border-color)] bg-[var(--section-bg)] py-16 sm:py-20 transition-colors duration-300"
    >
      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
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
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
            Background & Objectives
          </p>

          <h2 className="mb-4 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            About Me
          </h2>

          <div className="mx-auto h-1 w-14 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
        </div>

        {/* Introduction */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
            I'm a Computer Science student at Haramaya University working toward
            becoming a Full-Stack Developer. I enjoy building web applications,
            practicing problem-solving, and learning how frontend interfaces
            connect with backend services and databases. Through personal and
            academic projects, I'm developing my skills in JavaScript, React,
            Java, and web development fundamentals.
          </p>
        </div>

        {/* Information Cards */}
        <div className="mb-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {infoCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="group flex flex-col justify-between rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:shadow-lg hover:shadow-orange-500/5"
              >
                <div>
                  {/* Icon */}
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-orange-500/20 bg-orange-500/10 transition-colors duration-300 group-hover:bg-orange-500/15">
                    <Icon className="h-5 w-5 text-[var(--accent)]" />
                  </div>

                  {/* Title */}
                  <h3 className="mb-1 text-sm font-bold leading-snug text-[var(--text-primary)]">
                    {card.title}
                  </h3>

                  {/* Subtitle */}
                  <p className="mb-3 text-xs font-semibold text-[var(--accent)]">
                    {card.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Languages and Location */}
        <div className="flex flex-col justify-between gap-6 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5 shadow-sm sm:p-7 md:flex-row md:items-center">
          {/* Languages */}
          <div className="min-w-0">
            <div className="mb-4 flex items-center gap-2">
              <Languages className="h-5 w-5 text-[var(--accent)]" />

              <h3 className="text-sm font-bold text-[var(--text-primary)]">
                Languages Spoken
              </h3>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-3">
              {languages.map((lang) => (
                <div key={lang.name} className="flex flex-col gap-1">
                  <span className="text-sm font-semibold text-[var(--text-primary)]">
                    {lang.name}
                  </span>

                  <span className="text-xs text-[var(--text-muted)]">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-3 border-t border-[var(--border-color)] pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-500/10">
              <MapPin className="h-4 w-4 text-[var(--accent)]" />
            </div>

            <div>
              <p className="mb-1 text-xs font-semibold text-[var(--text-muted)]">
                Location
              </p>

              <p className="text-sm font-medium text-[var(--text-primary)]">
                Haramaya, Oromia, Ethiopia
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
