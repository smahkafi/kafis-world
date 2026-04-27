"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const [sections, setSections] = useState([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const fetchSections = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/settings/public/home_sections"
        );
        const data = await res.json();
        setSections(data?.data?.value || []);
      } catch (error) {
        setSections([]);
      }
    };

    fetchSections();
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
          <h1
            onClick={goToHome}
            className="shrink-0 cursor-pointer text-base font-bold text-white sm:text-lg"
          >
            Kafi<span className="text-blue-400">'s</span> World
          </h1>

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
                className="cursor-pointer capitalize hover:text-blue-400"
              >
                {item.key}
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
                className="cursor-pointer rounded-lg px-3 py-2 capitalize hover:bg-white/5 hover:text-blue-400"
              >
                {item.key}
              </li>
            ))}
          </ul>
        )}
      </div>
    </nav>
  );
}