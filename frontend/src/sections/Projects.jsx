import Container from "../components/Container";
import ProjectCard from "../components/ProjectCard";
import Link from "next/link";

async function getProjects() {
  try {
    const res = await fetch("http://localhost:5000/api/projects", {
      cache: "no-store",
    });

    const data = await res.json();

    return data?.data || [];
  } catch (error) {
    return [];
  }
}

export default async function Projects() {
  const projects = await getProjects();

  const featuredProjects = projects
    .filter((project) => project.featured)
    .sort((a, b) => a.order - b.order);

  return (
    <section id="projects" className="relative overflow-hidden bg-slate-950 py-20">
      <div className="absolute left-0 top-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl"></div>
      <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"></div>

      <Container>
        <div className="relative text-center mb-14">
          <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            Featured Projects
          </h2>

          <p className="mt-4 text-slate-400 text-base md:text-lg">
            কিছু গুরুত্বপূর্ণ কাজ যেগুলো আমি করেছি
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <div
              key={project._id}
              className="transition duration-300 hover:-translate-y-1"
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400 px-7 py-3 text-sm font-semibold text-black shadow-lg shadow-cyan-900/30 transition duration-300 hover:scale-105 hover:bg-white"
          >
            View All Projects →
          </Link>
        </div>
      </Container>
    </section>
  );
}