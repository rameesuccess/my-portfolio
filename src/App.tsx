import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/sections/Projects";
import Education from "./components/Education";
import LearningJourney from "./components/LearningJourney";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CvModal from "./components/CvModal";
import { FileText } from "lucide-react";

type Theme = "dark" | "light";

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");

    return savedTheme === "light" ? "light" : "dark";
  });

  const [showCvModal, setShowCvModal] = useState(false);

  // Apply and save the selected theme
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  const handleOpenCv = () => {
    setShowCvModal(true);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-300">
      <Navbar
        onOpenCv={handleOpenCv}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1">
        <Hero onOpenCv={handleOpenCv} />
        <About />
        <Skills />
        <Projects />
        <Education />
        <LearningJourney />
        <Contact />
      </main>

      <Footer />

      {/* Floating CV Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          type="button"
          onClick={handleOpenCv}
          className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white shadow-xl transition-all duration-200 hover:-translate-y-1 hover:border-orange-400 hover:bg-slate-900"
          title="Preview or Download CV"
        >
          <FileText className="h-4 w-4 text-orange-400" />
          <span>Curriculum Vitae</span>
        </button>
      </div>

      <CvModal isOpen={showCvModal} onClose={() => setShowCvModal(false)} />
    </div>
  );
}
