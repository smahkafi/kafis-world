"use client";

export default function Navbar() {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-lg font-semibold">Kafi's World</h1>

        {/* Menu */}
        <ul className="flex gap-6 text-sm font-medium">
          <li onClick={() => scrollToSection("hero")} className="cursor-pointer hover:text-blue-600">
            Home
          </li>
          <li onClick={() => scrollToSection("about")} className="cursor-pointer hover:text-blue-600">
            About
          </li>
          <li onClick={() => scrollToSection("projects")} className="cursor-pointer hover:text-blue-600">
            Projects
          </li>
          <li onClick={() => scrollToSection("contact")} className="cursor-pointer hover:text-blue-600">
            Contact
          </li>
        </ul>
      </div>
    </nav>
  );
}