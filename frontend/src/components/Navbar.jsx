"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

const defaultSections = [
  { key: "hero", isVisible: true, order: 1 },
  { key: "about", isVisible: true, order: 2 },
  { key: "projects", isVisible: true, order: 3 },
  { key: "caseStudies", isVisible: true, order: 4 },
  { key: "blogs", isVisible: true, order: 5 },
  { key: "contact", isVisible: true, order: 6 },
];

function getMergedSections(savedSections) {
  if (!Array.isArray(savedSections) || savedSections.length === 0) {
    return defaultSections;
  }

  const merged = [...savedSections];

  const hasBlogs = merged.some((section) => section.key === "blogs");

  if (!hasBlogs) {
    const caseStudyIndex = merged.findIndex(
      (section) => section.key === "caseStudies"
    );

    const blogSection = {
      key: "blogs",
      isVisible: true,
      order: 5,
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
    const fetchNavbarData = async () => {
      try {
        const sectionsRes = await fetch(
          `${API_BASE}/settings/public/home_sections`
        );
        const sectionsData = await sectionsRes.json();

        setSections(getMergedSections(sectionsData?.data?.value || []));

        const settingsRes = await fetch(`${API_BASE}/settings/public`);
        const settingsData = await settingsRes.json();

        setLogoUrl(settingsData?.data?.logo_url || "");
      } catch (error) {
        setSections(defaultSections);
        setLogoUrl("");
      }
    };

    fetchNavbarData();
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
    <nav className="sticky top-0 z-50 w-full overflow-x-hidden border-b border-white/10 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="flex w-full items-center justify-between gap-4 py-4">
          <button
            type="button"
            onClick={goToHome}
            className="shrink-0 cursor-pointer border-0 bg-transparent p-0 text-left"
          >
            {logoUrl ? (
              <img
                src={logoUrl}
                alt="Kafi's World"
                className="h-10 w-auto object-contain"
              />
            ) : (
              <span className="block text-base font-bold text-white sm:text-lg">
                Kafi<span className="text-blue-400">'s</span> World
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-xl text-white md:hidden"
          >
            {isMenuOpen ? "×" : "☰"}
          </button>

          <ul className="hidden items-center gap-6 text-sm font-medium text-slate-200 md:flex">
            {navItems.map((item) => (
              <li
                key={item.key}
                onClick={() => scrollToSection(item.key)}
                className="cursor-pointer hover:text-blue-400"
              >
                {getMenuLabel(item.key)}
              </li>
            ))}
          </ul>
        </div>

        {isMenuOpen && (
          <ul className="space-y-2 border-t border-white/10 pb-4 pt-3 text-sm font-medium text-slate-200 md:hidden">
            {navItems.map((item) => (
              <li
                key={item.key}
                onClick={() => scrollToSection(item.key)}
                className="cursor-pointer rounded-lg px-3 py-2 hover:bg-white/5 hover:text-blue-400"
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