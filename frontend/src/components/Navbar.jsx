
"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

const defaultSections = [
  { key: "hero", isVisible: true, order: 1 },
  { key: "about", isVisible: true, order: 2 },
  { key: "experience", isVisible: true, order: 3 },
  { key: "projects", isVisible: true, order: 4 },
  { key: "caseStudies", isVisible: true, order: 5 },
  { key: "blogs", isVisible: true, order: 6 },
  { key: "contact", isVisible: true, order: 7 },
];

function getMergedSections(savedSections) {
  if (!Array.isArray(savedSections) || savedSections.length === 0) {
    return defaultSections;
  }

  const merged = [...savedSections];

  if (!merged.some((section) => section.key === "experience")) {
    const aboutIndex = merged.findIndex(
      (section) => section.key === "about"
    );

    const experienceSection = {
      key: "experience",
      isVisible: true,
      order: 3,
    };

    if (aboutIndex !== -1) {
      merged.splice(aboutIndex + 1, 0, experienceSection);
    } else {
      merged.push(experienceSection);
    }
  }

  if (!merged.some((section) => section.key === "blogs")) {
    const caseStudyIndex = merged.findIndex(
      (section) => section.key === "caseStudies"
    );

    const blogSection = {
      key: "blogs",
      isVisible: true,
      order: 6,
    };

    if (caseStudyIndex !== -1) {
      merged.splice(caseStudyIndex + 1, 0, blogSection);
    } else {
      merged.push(blogSection);
    }
  }

  return merged.map((section, index) => ({
    ...section,
    order: index + 1,
  }));
}

function getMenuLabel(key) {
  const labels = {
    hero: "Hero",
    about: "About",
    experience: "Experience",
    projects: "Projects",
    caseStudies: "Case Studies",
    blogs: "Blogs",
    contact: "Contact",
  };

  return labels[key] || key;
}

export default function Navbar() {
  const [sections, setSections] = useState([]);
  const [logoUrl, setLogoUrl] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    let isActive = true;

    const fetchNavbarData = async () => {
      try {
        const sectionsRes = await fetch(
          `${API_BASE}/settings/public/home_sections`
        );
        const sectionsData = await sectionsRes.json();

        const settingsRes = await fetch(`${API_BASE}/settings/public`);
        const settingsData = await settingsRes.json();

        if (isActive) {
          setSections(
            getMergedSections(sectionsData?.data?.value || [])
          );
          setLogoUrl(settingsData?.data?.logo_url || "");
        }
      } catch {
        if (isActive) {
          setSections(defaultSections);
          setLogoUrl("");
        }
      }
    };

    fetchNavbarData();

    return () => {
      isActive = false;
    };
  }, []);

  const goToHome = () => {
    setIsMenuOpen(false);
    router.push("/");
  };

  const scrollToSection = (id) => {
    setIsMenuOpen(false);

    if (pathname === "/") {
      const section = document.getElementById(id);

      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }

      return;
    }

    router.push(`/#${id}`);
  };

  const navItems = sections
    .filter((section) => section.isVisible)
    .sort((a, b) => a.order - b.order);

  return (
    <nav className="sticky top-0 z-50 w-full overflow-x-hidden border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="flex w-full items-center justify-between gap-4 py-4 md:py-5">
          <button
            type="button"
            onClick={goToHome}
            className="shrink-0 cursor-pointer border-0 bg-transparent p-0 text-left"
          >
            {logoUrl ? (
              <img
                src={logoUrl}
                alt="Kafi's World"
                className="h-10 w-auto object-contain md:h-11"
              />
            ) : (
              <span className="block text-xl font-extrabold tracking-tight text-white md:text-2xl">
                Kafi<span className="text-blue-400">&apos;s</span> World
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-2xl font-semibold text-white transition hover:border-blue-400/40 hover:bg-blue-500/10 md:hidden"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? "×" : "☰"}
          </button>

          <ul className="hidden items-center gap-7 text-base font-semibold text-slate-200 md:flex lg:gap-8">
            {navItems.map((item) => (
              <li
                key={item.key}
                onClick={() => scrollToSection(item.key)}
                className="cursor-pointer transition duration-200 hover:text-blue-400"
              >
                {getMenuLabel(item.key)}
              </li>
            ))}
          </ul>
        </div>

        {isMenuOpen && (
          <ul className="space-y-2 border-t border-white/10 pb-4 pt-3 text-base font-semibold text-slate-200 md:hidden">
            {navItems.map((item) => (
              <li
                key={item.key}
                onClick={() => scrollToSection(item.key)}
                className="cursor-pointer rounded-xl px-3 py-3 transition hover:bg-blue-500/10 hover:text-blue-400"
              >
                {getMenuLabel(item.key)}
              </li>
            ))}
          </ul>
        )}
      </div>
    </nav>
  );
}
