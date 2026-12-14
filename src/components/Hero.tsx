import type { MouseEvent } from "react";
import { ArrowDown, Download, Mail } from "lucide-react";

import NeuralNetwork from "./NeuralNetwork";
import { downloadCVFile } from "../utils/cvDownload";

interface HeroProps {
  onOpenCv?: () => void;
}

export default function Hero({ onOpenCv }: HeroProps) {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleDownloadCv = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();

    downloadCVFile();
    onOpenCv?.();
  };

  return (
    <section
      id="home"
      className="hero-section relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      {/* Animated background */}
      <div className="hero-background" aria-hidden="true">
        <NeuralNetwork />
        <div className="hero-overlay" />
        <div className="hero-background-glow" />
        <div className="hero-bottom-fade" />
      </div>

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Introduction */}
          <div className="hero-content text-center lg:col-span-7 lg:text-left">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-orange-400 sm:text-base">
              Hello, I'm
            </p>

            <h1 className="mb-5 text-5xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl">
              Remedan
              <span className="block bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 bg-clip-text text-transparent">
                Usleyman.
              </span>
            </h1>

            <h2 className="mb-5 text-xl font-semibold text-slate-200 sm:text-2xl lg:text-3xl">
              Aspiring Full-Stack Developer
              <span className="animate-pulse text-orange-400">_</span>
            </h2>

            <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg lg:mx-0">
              I build modern web experiences with creativity and code. Exploring
              technology, solving problems, and turning ideas into useful
              digital products.
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="hero-primary-button inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white sm:px-7 sm:py-4"
              >
                Explore My Work
                <ArrowDown size={17} />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="hero-secondary-button inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-slate-200 sm:px-7 sm:py-4"
              >
                <Mail size={17} />
                Contact Me
              </button>

              <button
                type="button"
                onClick={handleDownloadCv}
                className="hero-cv-button inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold sm:px-7 sm:py-4"
              >
                <Download size={17} />
                Download CV
              </button>
            </div>
          </div>

          {/* Profile image */}
          <div className="hero-image-container flex justify-center lg:col-span-5 lg:justify-end">
            <div className="profile-visual">
              <div className="profile-ring profile-ring-one" />
              <div className="profile-ring profile-ring-two" />

              <div className="profile-photo-frame">
                <img
                  src={`${import.meta.env.BASE_URL}profile-photo.jpg`}
                  alt="Remedan Usleyman - Aspiring Full-Stack Developer"
                  className="profile-photo"
                  loading="eager"
                />
              </div>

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
