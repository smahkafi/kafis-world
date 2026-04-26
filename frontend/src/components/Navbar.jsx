"use client";

import { sectionsData } from "../lib/sectionsData";

export default function Navbar() {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  // ✅ visible + ordered sections
  const navItems = sectionsData
    .filter((section) => section.isVisible)
    .sort((a, b) => a.order - b.order);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        
        {/* Logo */}
        <h1
          onClick={() => scrollToSection("hero")}
          className="cursor-pointer text-lg font-bold text-white"
        >
          Kafi<span className="text-blue-400">'s</span> World
        </h1>

        {/* Menu */}
        <ul className="flex gap-6 text-sm font-medium text-slate-200">
          {navItems.map((item) => (
            <li
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="cursor-pointer capitalize hover:text-blue-400"
            >
              {item.name}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}