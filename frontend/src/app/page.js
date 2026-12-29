
import Hero from "../sections/Hero";
import About from "../sections/About";
import Experience from "../sections/Experience";
import EducationCertifications from "../sections/EducationCertifications";
import Projects from "../sections/Projects";
import FeaturedCaseStudies from "../sections/FeaturedCaseStudies";
import FeaturedBlogs from "../sections/FeaturedBlogs";
import Contact from "../sections/Contact";
import { getPublicSettings } from "../services/settingsService";

const defaultSections = [
  { key: "hero", isVisible: true, order: 1 },
  { key: "about", isVisible: true, order: 2 },
  { key: "experience", isVisible: true, order: 3 },
  { key: "educationCertifications", isVisible: true, order: 4 },
  { key: "projects", isVisible: true, order: 5 },
  { key: "caseStudies", isVisible: true, order: 6 },
  { key: "blogs", isVisible: true, order: 7 },
  { key: "contact", isVisible: true, order: 8 },
];

function getMergedSections(savedSections) {
  if (!Array.isArray(savedSections)) {
    return defaultSections;
  }

  let merged = [...savedSections];

  const hasExperience = merged.some(
    (section) => section.key === "experience"
  );

  if (!hasExperience) {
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

  const hasEducationCertifications = merged.some(
    (section) => section.key === "educationCertifications"
  );

  if (!hasEducationCertifications) {
    const experienceIndex = merged.findIndex(
      (section) => section.key === "experience"
    );

    const projectsIndex = merged.findIndex(
      (section) => section.key === "projects"
    );

    const educationSection = {
      key: "educationCertifications",
      isVisible: true,
      order: 4,
    };

    if (experienceIndex !== -1) {
      merged.splice(experienceIndex + 1, 0, educationSection);
    } else if (projectsIndex !== -1) {
      merged.splice(projectsIndex, 0, educationSection);
    } else {
      merged.push(educationSection);
    }
  }

  const hasBlogs = merged.some(
    (section) => section.key === "blogs"
  );

  if (!hasBlogs) {
    const caseStudyIndex = merged.findIndex(
      (section) => section.key === "caseStudies"
    );

    const blogSection = {
      key: "blogs",
      isVisible: true,
      order: 7,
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

export default async function HomePage() {
  const settingsResponse = await getPublicSettings();

  const settings = settingsResponse?.success
    ? settingsResponse.data
    : {};

  const sections = getMergedSections(settings.home_sections);

  const visibleSections = sections
    .filter((section) => section.isVisible)
    .sort((a, b) => a.order - b.order);

  const isCustomThemeEnabled =
    settings.custom_theme_enabled === true;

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

          case "experience":
            return <Experience key="experience" />;

          case "educationCertifications":
            return (
              <EducationCertifications
                key="educationCertifications"
                showEducation={
                  settings.educationSectionVisible ?? true
                }
                showCertifications={
                  settings.certificationsSectionVisible ?? true
                }
              />
            );

          case "projects":
            return <Projects key="projects" />;

          case "caseStudies":
            return <FeaturedCaseStudies key="caseStudies" />;

          case "blogs":
            return <FeaturedBlogs key="blogs" />;

          case "contact":
            return <Contact key="contact" />;

          default:
            return null;
        }
      })}
    </main>
  );
}
