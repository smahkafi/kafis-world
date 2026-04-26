import Hero from "../sections/Hero";
import About from "../sections/About";
import Projects from "../sections/Projects";
import Contact from "../sections/Contact";
import { sectionsData } from "../lib/sectionsData";

export default function HomePage() {
  // ✅ visible + sorted sections
  const visibleSections = sectionsData
    .filter((section) => section.isVisible)
    .sort((a, b) => a.order - b.order);

  return (
    <main className="bg-slate-950">
      {visibleSections.map((section) => {
        switch (section.id) {
          case "hero":
            return <Hero key="hero" />;
          case "about":
            return <About key="about" />;
          case "projects":
            return <Projects key="projects" />;
          case "contact":
            return <Contact key="contact" />;
          default:
            return null;
        }
      })}
    </main>
  );
}