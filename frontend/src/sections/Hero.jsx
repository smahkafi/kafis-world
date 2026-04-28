"use client";

import { useEffect, useState } from "react";
import Container from "../components/Container";
import Button from "../components/Button";
import { getPublicSettings } from "../services/settingsService";

export default function Hero() {
  const [settings, setSettings] = useState({});

  const handleScroll = () => {
    const section = document.getElementById("projects");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const loadSettings = async () => {
      const res = await getPublicSettings();

      if (res.success && res.data) {
        setSettings(res.data);
      }
    };

    loadSettings();
  }, []);

  const heroLabel =
    settings.hero_label ||
    "Technical Support Engineer • Future Product Analyst";

  const heroSubtitle =
    settings.hero_subtitle ||
    "I have 2+ years of experience in SaaS Technical Support, solving real user problems, working closely with developers, and improving product experience.";

  const heroButtonText = settings.hero_button_text || "Explore My Work";

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 py-28 text-white md:py-32"
    >
      <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl animate-pulse"></div>
      <div className="absolute right-0 top-24 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl animate-pulse"></div>

      <Container>
        <div className="relative mx-auto max-w-4xl text-center animate-[fadeInUp_0.9s_ease-out_forwards]">
          <p className="mb-6 inline-flex rounded-full border border-white/15 bg-white/10 px-5 py-2 text-sm font-semibold text-blue-100 shadow-lg shadow-blue-950/30 backdrop-blur">
            {heroLabel}
          </p>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-blue-300 via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
              {settings.hero_title || "Kafi"}
            </span>{" "}
            👋
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-blue-100/90 md:text-lg">
            {heroSubtitle}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button onClick={handleScroll}>{heroButtonText}</Button>

            <a
              href="#about"
              className="rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-white/90 transition duration-300 hover:border-blue-300/50 hover:bg-white/10 hover:text-white"
            >
              About Me
            </a>
          </div>
        </div>
      </Container>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}