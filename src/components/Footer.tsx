import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/rameesuccess",
      icon: Github,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/remedan-usleyman-b79656412",
      icon: Linkedin,
    },
    {
      name: "Email",
      href: "mailto:remedanusuleyman@gmail.com",
      icon: Mail,
    },
  ];

  return (
    <footer
      className="relative border-t py-10 sm:py-12"
      style={{
        backgroundColor: "var(--page-bg)",
        borderColor: "var(--border-color)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-7 pb-8 border-b"
          style={{ borderColor: "var(--border-color)" }}
        >
          {/* Brand */}
          <div className="text-center md:text-left">
            <a
              href="#home"
              className="text-lg font-bold tracking-tight text-[var(--text-primary)] hover:text-orange-500 transition-colors"
            >
              Remedan <span className="text-orange-500">Usleyman</span>
            </a>

            <p className="text-xs font-medium text-orange-500 mt-1">
              Aspiring Full-Stack Developer · Computer Science Student
            </p>

            <p className="text-xs text-[var(--text-muted)] mt-1">
              Haramaya University · Haramaya, Ethiopia
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-3 text-xs font-medium">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[var(--text-secondary)] hover:text-orange-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-2">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target={name !== "Email" ? "_blank" : undefined}
                rel={name !== "Email" ? "noopener noreferrer" : undefined}
                className="w-9 h-9 rounded-lg border flex items-center justify-center text-[var(--text-secondary)] hover:text-orange-500 hover:border-orange-500/50 hover:bg-orange-500/5 transition-all duration-200"
                title={name}
                aria-label={name}
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}

            <button
              type="button"
              onClick={scrollToTop}
              className="w-9 h-9 rounded-lg border border-orange-500/30 bg-orange-500/10 flex items-center justify-center text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-200 ml-1 cursor-pointer"
              title="Scroll to top"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between text-xs text-[var(--text-muted)] gap-3">
          <p className="text-center">
            © {currentYear} Remedan Usleyman. All rights reserved.
          </p>

          <p className="text-center">
            Built with <span className="text-orange-500">React</span> &{" "}
            <span className="text-orange-500">Vite</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
