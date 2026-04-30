import Hero from "../sections/Hero";
import About from "../sections/About";
import Projects from "../sections/Projects";
import FeaturedCaseStudies from "../sections/FeaturedCaseStudies";
import Contact from "../sections/Contact";
import { getPublicSettings } from "../services/settingsService";

const defaultSections = [
  { key: "hero", isVisible: true, order: 1 },
  { key: "about", isVisible: true, order: 2 },
  { key: "projects", isVisible: true, order: 3 },
  { key: "caseStudies", isVisible: true, order: 4 },
  { key: "contact", isVisible: true, order: 5 },
];

export default async function HomePage() {
  const settingsResponse = await getPublicSettings();

  const settings = settingsResponse?.success ? settingsResponse.data : {};

  const sections = Array.isArray(settings.home_sections)
    ? settings.home_sections
    : defaultSections;

  const visibleSections = sections
    .filter((section) => section.isVisible)
    .sort((a, b) => a.order - b.order);

  const isCustomThemeEnabled = settings.custom_theme_enabled === true;

  const backgroundColor = isCustomThemeEnabled
    ? settings.background_color || "#020617"
    : "#020617";

  const textColor = isCustomThemeEnabled
    ? settings.text_color || "#e5e7eb"
    : "#e5e7eb";

  const primaryColor = isCustomThemeEnabled
    ? settings.primary_color || "#2563eb"
    : "#2563eb";

  const buttonColor = isCustomThemeEnabled
    ? settings.button_color || primaryColor
    : "#2563eb";

  const hoverColor = isCustomThemeEnabled
    ? settings.hover_color || "#1d4ed8"
    : "#1d4ed8";

  return (
    <main
      className="min-h-screen"
      style={{
        backgroundColor,
        color: textColor,
        "--site-bg-color": backgroundColor,
        "--site-text-color": textColor,
        "--site-primary-color": primaryColor,
        "--site-button-color": buttonColor,
        "--site-hover-color": hoverColor,
      }}
    >
      {visibleSections.map((section) => {
        switch (section.key) {
          case "hero":
            return <Hero key="hero" />;
          case "about":
            return <About key="about" />;
          case "projects":
            return <Projects key="projects" />;
          case "caseStudies":
            return <FeaturedCaseStudies key="caseStudies" />;
          case "contact":
            return <Contact key="contact" />;
          default:
            return null;
        }
      })}
    </main>
  );
}