import { useState } from "react";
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

export default function App() {
  const [showCvModal, setShowCvModal] = useState(false);

  const handleOpenCv = () => {
    setShowCvModal(true);
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Top Navigation */}
      <Navbar onOpenCv={handleOpenCv} />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero onOpenCv={handleOpenCv} />
        <About />
        <Skills />
        <Projects />
        <Education />
        <LearningJourney />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating CV Quick Action Pill (Discreet, bottom-right) */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={handleOpenCv}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold bg-slate-900/95 border border-slate-700/80 text-slate-200 hover:text-white hover:border-blue-500 shadow-xl backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          title="Preview or Download CV"
        >
          <FileText className="w-4 h-4 text-blue-400" />
          <span>Curriculum Vitae</span>
        </button>
      </div>

      {/* High-Resolution Interactive CV Modal */}
      <CvModal isOpen={showCvModal} onClose={() => setShowCvModal(false)} />
    </div>
  );
}
