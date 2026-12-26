"use client";

import { useEffect, useRef, useState } from "react";
import Container from "../components/Container";
import { getPublicSettings } from "../services/settingsService";
import { getFeaturedCV } from "../services/cvService";

function getBackendBaseUrl() {
  const rawApiBaseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

  const cleanApiBaseUrl = rawApiBaseUrl.replace(/\/$/, "");

  if (cleanApiBaseUrl.endsWith("/api")) {
    return cleanApiBaseUrl.replace(/\/api$/, "");
  }

  return cleanApiBaseUrl;
}

const BACKEND_BASE_URL = getBackendBaseUrl();

function renderHighlightedText(text, highlights, colorClass) {
  const phrases = highlights
    .filter((item) => typeof item === "string" && item.trim())
    .sort((a, b) => b.length - a.length);

  if (!phrases.length) return text;

  const escaped = phrases.map((phrase) =>
    phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );

  const regex = new RegExp(`(${escaped.join("|")})`, "gi");

  return text.split(regex).map((part, index) => {
    const matched = phrases.some(
      (phrase) => phrase.toLowerCase() === part.toLowerCase()
    );

    return matched ? (
      <span key={index} className={`font-semibold ${colorClass}`}>
        {part}
      </span>
    ) : (
      part
    );
  });
}


function getCVDownloadUrl(fileUrl) {
  if (!fileUrl) return "#";

  if (fileUrl.startsWith("http://") || fileUrl.startsWith("https://")) {
    return fileUrl;
  }

  if (fileUrl.startsWith("/uploads")) {
    return `${BACKEND_BASE_URL}${fileUrl}`;
  }

  return fileUrl;
}

export default function About() {
  const [settings, setSettings] = useState({});
  const [featuredCV, setFeaturedCV] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const aboutRef = useRef(null);

  useEffect(() => {
    const loadSettings = async () => {
      const res = await getPublicSettings();

      if (res.success && res.data) {
        setSettings(res.data);
      }
    };

    const loadFeaturedCV = async () => {
      const res = await getFeaturedCV();

      if (res.success && res.data) {
        setFeaturedCV(res.data);
      }
    };

    loadSettings();
    loadFeaturedCV();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const aboutLabel = settings.about_label || "About Me";

  const aboutTitle =
    settings.about_title || "I build, support & improve digital products";

  const cvDownloadUrl = getCVDownloadUrl(featuredCV?.fileUrl);

  const cvButtonText = featuredCV ? "Download My CV" : "CV Not Available";

  const stats = [
    {
      value: settings.about_stat_1_value || "2+",
      label: settings.about_stat_1_label || "Years Experience",
      description:
        settings.about_stat_1_description ||
        "SaaS support & product understanding",
    },
    {
      value: settings.about_stat_2_value || "1000+",
      label: settings.about_stat_2_label || "Users Supported",
      description:
        settings.about_stat_2_description ||
        "Real user issue handling experience",
    },
    {
      value: settings.about_stat_3_value || "SaaS",
      label: settings.about_stat_3_label || "Core Experience",
      description:
        settings.about_stat_3_description ||
        "Support, troubleshooting & workflow analysis",
    },
    {
      value: settings.about_stat_4_value || "Tech",
      label: settings.about_stat_4_label || "Support + Dev",
      description:
        settings.about_stat_4_description ||
        "Product issue analysis with technical mindset",
    },
  ];

  return (
    <section
      id="about"
      ref={aboutRef}
      className="relative overflow-hidden bg-slate-950 py-24"
    >
      <div className="absolute -right-24 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl"></div>
      <div className="absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"></div>

      <Container>
        <div
          className={`relative grid items-center gap-14 transition-all duration-1000 ease-out lg:grid-cols-[1.05fr_0.95fr] ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {/* LEFT */}
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
              {aboutLabel}
            </p>

            <h2 className="mt-5 max-w-3xl text-4xl font-black leading-tight tracking-tight text-white md:text-6xl">
              {aboutTitle}
            </h2>

            <div className="mt-8 rounded-3xl border border-cyan-400/20 bg-white/[0.06] p-7 shadow-2xl shadow-cyan-950/20 backdrop-blur">
              <p className="text-lg leading-9 text-slate-200 whitespace-pre-line">
                {renderHighlightedText(
                  settings.about_description_1 ||
                    `আমি একজন ${settings.about_highlight_1 || "Technical Support Engineer"}, যার ${settings.about_highlight_2 || "২+ বছরের SaaS experience"} আছে। আমি real user problem solve করি, system analyze করি, এবং product improve করার জন্য dev team এর সাথে কাজ করি।`,
                  [
                    settings.about_highlight_1 || "Technical Support Engineer",
                    settings.about_highlight_2 || "২+ বছরের SaaS experience",
                  ],
                  "text-white"
                )}
              </p>

              <p className="mt-5 text-lg leading-9 text-slate-200 whitespace-pre-line">
                {renderHighlightedText(
                  settings.about_description_2 ||
                    `এখন আমি ${settings.about_highlight_3 || "Business Analysis, Product Thinking"} এবং ${settings.about_highlight_4 || "System Design"} এর দিকে focus করছি — যাতে শুধু problem solve না, বরং product better করা যায়।`,
                  [
                    settings.about_highlight_3 || "Business Analysis, Product Thinking",
                    settings.about_highlight_4 || "System Design",
                  ],
                  "text-cyan-300"
                )}
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="grid gap-5 sm:grid-cols-2">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl border border-white/10 bg-white/[0.05] p-6 shadow-lg shadow-slate-950/30 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-cyan-400/[0.06]"
              >
                <h3 className="text-4xl font-black text-white">
                  {item.value}
                </h3>

                <p className="mt-4 text-base font-semibold text-cyan-200">
                  {item.label}
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}

            {/* CV DOWNLOAD FULL WIDTH */}
            <a
              href={cvDownloadUrl}
              target={featuredCV ? "_blank" : undefined}
              rel={featuredCV ? "noopener noreferrer" : undefined}
              aria-disabled={!featuredCV}
              className={`group mt-3 flex items-center justify-between rounded-3xl border border-cyan-400/30 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-6 shadow-xl backdrop-blur transition-all duration-300 sm:col-span-2 ${
                featuredCV
                  ? "hover:-translate-y-1 hover:border-cyan-300 hover:shadow-cyan-500/20"
                  : "cursor-not-allowed opacity-60"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/20 text-xl text-cyan-300">
                  ↓
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-white">
                    {cvButtonText}
                  </h4>
                  <p className="text-sm text-slate-400">
                    {featuredCV
                      ? "View or download my professional CV"
                      : "Featured CV will be available soon"}
                  </p>
                </div>
              </div>

              <span className="text-xl text-cyan-300 transition group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}