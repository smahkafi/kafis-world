import Container from "../../components/Container";
import ProjectCard from "../../components/ProjectCard";

async function getProjects() {
  try {
    const res = await fetch("http://localhost:5000/api/projects/public", {
      cache: "no-store",
    });

    const data = await res.json();

    return data?.data || [];
  } catch (error) {
    return [];
  }
}

export default async function ProjectsPage() {
  const projects = await getProjects();

  const visibleProjects = projects.sort((a, b) => a.order - b.order);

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
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      </Container>
    </main>
  );
}