import Container from "../components/Container";
import ProjectCard from "../components/ProjectCard";
import { projectsData } from "../lib/projectsData";

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <Container>
        <div className="space-y-14">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
              Portfolio
            </p>

            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Selected Projects
            </h2>

            <p className="mt-4 text-gray-600">
              A few projects that show my problem-solving, technical support, and development skills.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projectsData.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description}
                techStack={project.techStack}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}