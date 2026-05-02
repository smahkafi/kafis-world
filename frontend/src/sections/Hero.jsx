"use client";

import { useEffect, useState } from "react";
import Container from "../components/Container";
import Button from "../components/Button";
import { getPublicSettings } from "../services/settingsService";

// ✅ FIXED BACKEND URL
function getBackendBaseUrl() {
  const raw =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

  const clean = raw.replace(/\/$/, "");

  if (clean.endsWith("/api")) {
    return clean.replace("/api", "");
  }

  return clean;
}

function getImageUrl(image) {
  const BACKEND_URL = getBackendBaseUrl();

  if (!image) return "/images/hero.png";

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  if (image.startsWith("/uploads")) {
    return `${BACKEND_URL}${image}`;
  }

  return image;
}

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

  const heroTitle = settings.hero_title || "Kafi";

  const heroSubtitle =
    settings.hero_subtitle ||
    "I have 2+ years of experience in SaaS Technical Support, solving real user problems, working closely with developers, and improving product experience.";

  const heroButtonText = settings.hero_button_text || "Explore My Work";

  const heroImage = getImageUrl(
    settings.hero_image_url || settings.hero_image || settings.heroImage
  );

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 py-20 text-white md:py-24"
    >
      <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl animate-pulse"></div>
      <div className="absolute right-0 top-24 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl animate-pulse"></div>

      <Container>
        <div className="relative grid items-center gap-10 md:grid-cols-2">
          <div className="animate-[fadeInUp_0.9s_ease-out_forwards] text-center md:text-left">
            <p className="mb-5 inline-flex rounded-full border border-white/15 bg-white/10 px-5 py-2 text-sm font-semibold text-blue-100 backdrop-blur">
              {heroLabel}
            </p>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl lg:text-7xl">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-blue-300 via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
                {heroTitle}
              </span>{" "}
              👋
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-blue-100/90 md:text-lg">
              {heroSubtitle}
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row md:items-start">
              <Button onClick={handleScroll}>{heroButtonText}</Button>

              <a
                href="#about"
                className="rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-white/90 transition hover:border-blue-300/50 hover:bg-white/10 hover:text-white"
              >
                About Me
              </a>
            </div>
          </div>

          <div className="relative flex justify-center md:justify-end">
            <div className="absolute inset-0 m-auto h-72 w-72 rounded-full bg-blue-500/25 blur-3xl"></div>

            <div className="relative flex h-[440px] w-full max-w-sm items-center justify-center md:h-[520px] md:max-w-md">
              <div className="relative z-10 h-full w-full overflow-hidden rounded-[2rem] border border-blue-400/40 bg-slate-950/40 p-3 shadow-[0_0_70px_rgba(37,99,235,0.35)] backdrop-blur">
                <div className="relative h-full overflow-hidden rounded-[1.5rem] bg-slate-900">
                  <img
                    src={heroImage}
                    alt="Kafi"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}