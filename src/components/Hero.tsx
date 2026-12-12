import type { MouseEvent } from "react";
import { ArrowDown, Download, Mail } from "lucide-react";

import NeuralNetwork from "./NeuralNetwork";
import { downloadCVFile } from "../utils/cvDownload";

interface HeroProps {
  onOpenCv?: () => void;
}

export default function Hero({ onOpenCv }: HeroProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleDownloadCv = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    downloadCVFile();
    onOpenCv?.();
  };

  return (
    <section
      id="home"
      className="hero-section relative min-h-screen flex items-center overflow-hidden pt-28 pb-16"
    >
      {/* =================================
          ANIMATED AI NEURAL NETWORK
      ================================== */}

      <div className="hero-background" aria-hidden="true">
        <NeuralNetwork />

        {/* Dark overlay for readable content */}
        <div className="hero-overlay" />

        {/* Background glow */}
        <div className="hero-background-glow" />

        {/* Bottom fade */}
        <div className="hero-bottom-fade" />
      </div>

      {/* =================================
          MAIN HERO CONTENT
      ================================== */}

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
          {/* LEFT SIDE: INTRODUCTION */}

          <div className="lg:col-span-7 text-center lg:text-left hero-content">
            <p className="text-sm sm:text-base font-semibold tracking-[0.3em] text-orange-400 uppercase mb-5">
              Hello, I'm
            </p>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold tracking-tight text-white leading-tight mb-5">
              Remedan
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500">
                Usleyman.
              </span>
            </h1>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-200 mb-6">
              Aspiring Full-Stack Developer
              <span className="text-orange-400 animate-pulse">_</span>
            </h2>

            <p className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-400 leading-relaxed mb-9">
              I build modern web experiences with creativity and code. Exploring
              technology, solving problems, and turning ideas into useful
              digital products.
            </p>

            {/* ACTION BUTTONS */}

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              {/* Projects */}

              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="hero-primary-button inline-flex items-center gap-2 px-7 py-4 rounded-xl font-semibold text-sm text-white cursor-pointer"
              >
                Explore My Work
                <ArrowDown className="w-4 h-4" />
              </button>

              {/* Contact */}

              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="hero-secondary-button inline-flex items-center gap-2 px-7 py-4 rounded-xl font-semibold text-sm text-slate-200 cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </button>

              {/* Download CV */}

              <button
                type="button"
                onClick={handleDownloadCv}
                className="hero-cv-button inline-flex items-center gap-2 px-7 py-4 rounded-xl font-semibold text-sm cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download CV
              </button>
            </div>
          </div>

          {/* =================================
              RIGHT SIDE: PROFILE PHOTO
          ================================== */}

          <div className="lg:col-span-5 flex justify-center lg:justify-end hero-image-container">
            <div className="profile-visual">
              {/* Animated outer rings */}

              <div className="profile-ring profile-ring-one" />
              <div className="profile-ring profile-ring-two" />

              {/* Profile photo */}

              <div className="profile-photo-frame">
                <img
                  src="/profile-photo.jpg"
                  alt="Remedan Usleyman - Aspiring Full-Stack Developer"
                  className="profile-photo"
                  loading="eager"
                />
              </div>

              {/* Photo caption */}

              <div className="profile-caption">
                <span className="profile-status-dot" />

                <span>Building digital experiences</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
