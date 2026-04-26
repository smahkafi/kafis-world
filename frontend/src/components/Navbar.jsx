"use client";

export default function Navbar() {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <h1
          onClick={() => scrollToSection("hero")}
          className="cursor-pointer text-lg font-bold text-white"
        >
          Kafi<span className="text-blue-400">'s</span> World
        </h1>

        <ul className="flex gap-6 text-sm font-medium text-slate-200">
          <li onClick={() => scrollToSection("hero")} className="cursor-pointer hover:text-blue-400">
            Home
          </li>
          <li onClick={() => scrollToSection("about")} className="cursor-pointer hover:text-blue-400">
            About
          </li>
          <li onClick={() => scrollToSection("projects")} className="cursor-pointer hover:text-blue-400">
            Projects
          </li>
          <li onClick={() => scrollToSection("contact")} className="cursor-pointer hover:text-blue-400">
            Contact
          </li>
        </ul>
      </div>
    </nav>
  );
}