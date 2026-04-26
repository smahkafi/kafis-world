import Container from "../../components/Container";
import ProjectCard from "../../components/ProjectCard";
import { projectsData } from "../../lib/projectsData";

export default function ProjectsPage() {
  const visibleProjects = projectsData
    .filter((project) => project.isVisible)
    .sort((a, b) => a.order - b.order);

  return (
    <main className="min-h-screen bg-slate-950 pt-28 pb-20">
      <Container>
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
            My Work
          </p>

          <h1 className="text-4xl font-black text-white md:text-6xl">
            All Projects
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            এখানে আমার selected projects দেখানো হয়েছে।
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </main>
  );
}