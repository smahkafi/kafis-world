import Hero from "../sections/Hero";
import About from "../sections/About";
import Projects from "../sections/Projects";
import Contact from "../sections/Contact";

async function getSections() {
  try {
    const res = await fetch(
      "http://localhost:5000/api/settings/public/home_sections",
      {
        cache: "no-store",
      }
    );

    const data = await res.json();

    return data?.data?.value || [];
  } catch (error) {
    return [];
  }
}

export default async function HomePage() {
  const sections = await getSections();

  const visibleSections = sections
    .filter((section) => section.isVisible)
    .sort((a, b) => a.order - b.order);

  return (
    <main className="bg-slate-950">
      {visibleSections.map((section) => {
        switch (section.key) {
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