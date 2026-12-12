import { useEffect, useState } from "react";
import { Menu, X, Download, ArrowRight, Sun, Moon } from "lucide-react";

import { downloadCVFile } from "../utils/cvDownload";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Education", id: "education" },
  { name: "Learning Journey", id: "journey" },
  { name: "Contact", id: "contact" },
];

interface NavbarProps {
  onOpenCv?: () => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export default function Navbar({
  onOpenCv,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  const isDark = theme === "dark";

  // Observe the active section instead of reading every section on each scroll.
  useEffect(() => {
    let hasScrolled = window.scrollY > 30;
    const sections = navLinks
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          );
        const activeId = visibleSections[0]?.target.id;

        if (activeId) setActiveSection(activeId);
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );

    sections.forEach((section) => sectionObserver.observe(section));

    const handleScroll = () => {
      const nextHasScrolled = window.scrollY > 30;
      if (nextHasScrolled === hasScrolled) return;

      hasScrolled = nextHasScrolled;
      setIsScrolled(nextHasScrolled);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    setIsScrolled(hasScrolled);

    return () => {
      sectionObserver.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close mobile menu when screen becomes large
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNavClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    setActiveSection(id);
    setIsOpen(false);
  };

  const handleCvClick = () => {
    downloadCVFile();
    onOpenCv?.();
    setIsOpen(false);
  };

  const headerStyle = isDark
    ? isScrolled
      ? "border-slate-800 bg-[#080b12]/95 shadow-lg"
      : "border-slate-800/70 bg-[#080b12]/75"
    : isScrolled
      ? "border-slate-200 bg-white/95 shadow-md"
      : "border-slate-200/80 bg-white/85";

  const linkStyle = (id: string) => {
    if (activeSection === id) {
      return "text-orange-500";
    }

    return isDark
      ? "text-slate-300 hover:text-orange-400"
      : "text-slate-600 hover:text-orange-600";
  };

  const themeButtonStyle = isDark
    ? "border-slate-700 text-amber-400 hover:border-orange-500 hover:bg-slate-800"
    : "border-slate-200 text-orange-600 hover:border-orange-400 hover:bg-orange-50";

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full border-b backdrop-blur-sm transition-all duration-300 ${headerStyle}`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          aria-label="Go to homepage"
          className="flex items-center gap-2"
        >
          <span className="text-2xl font-black tracking-tight">
            <span className={isDark ? "text-white" : "text-slate-900"}>R</span>
            <span className="text-orange-500">U</span>
            <span className="ml-1 text-sm text-orange-500">.</span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 xl:flex">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              aria-current={activeSection === link.id ? "location" : undefined}
              className={`relative whitespace-nowrap text-sm font-medium transition-colors duration-200 ${linkStyle(link.id)}`}
            >
              {link.name}

              {activeSection === link.id && (
                <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
              )}
            </button>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 xl:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            title={`Switch to ${isDark ? "light" : "dark"} mode`}
            className={`rounded-full border p-2.5 transition-all duration-200 ${themeButtonStyle}`}
          >
            {isDark ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={handleCvClick}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-orange-600 hover:to-amber-600"
          >
            <Download className="h-4 w-4" />
            Download CV
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-3 xl:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            className={`rounded-full border p-2.5 transition-colors ${themeButtonStyle}`}
          >
            {isDark ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={
              isOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isOpen}
            className={`rounded-lg p-2 transition-colors ${
              isDark
                ? "text-white hover:bg-slate-800"
                : "text-slate-900 hover:bg-slate-100"
            }`}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div
          className={`absolute left-0 top-full w-full border-b px-6 pb-7 pt-4 shadow-2xl xl:hidden ${
            isDark
              ? "border-slate-800 bg-[#080b12]"
              : "border-slate-200 bg-white"
          }`}
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`flex items-center justify-between rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? "bg-orange-500/10 text-orange-500"
                    : isDark
                      ? "text-slate-300 hover:bg-slate-800"
                      : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {link.name}

                {activeSection === link.id && (
                  <ArrowRight className="h-4 w-4 text-orange-500" />
                )}
              </button>
            ))}

            <button
              type="button"
              onClick={handleCvClick}
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-3 text-sm font-bold text-white transition-all hover:from-orange-600 hover:to-amber-600"
            >
              <Download className="h-4 w-4" />
              Download CV
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
