import Link from "next/link";
import Container from "../../../components/Container";
import { getPublicProjects } from "../../../services/projectService";

const RAW_API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

const API_ORIGIN = RAW_API_BASE_URL.replace(/\/$/, "").endsWith("/api")
  ? RAW_API_BASE_URL.replace(/\/$/, "").replace(/\/api$/, "")
  : RAW_API_BASE_URL.replace(/\/$/, "");

async function getProject(id) {
  try {
    const data = await getPublicProjects();
    const projects = data?.data || [];

    const project = projects.find((p) => {
      return String(p._id) === String(id) || String(p.slug) === String(id);
    });

    return project || null;
  } catch (error) {
    return null;
  }
}

function getImageUrl(image) {
  if (!image) return "/no-image.png";

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  if (image.startsWith("/uploads")) {
    return `${API_ORIGIN}${image}`;
  }

  return image;
}

export default async function ProjectDetailsPage({ params }) {
  const resolvedParams = await params;
  const id = resolvedParams.id;

  const project = await getProject(id);

  if (!project) {
    return (
      <main className="min-h-screen bg-slate-950 pb-20 pt-28">
        <Container>
          <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-10 text-center shadow-2xl shadow-slate-950/40 backdrop-blur">
            <h1 className="text-3xl font-black text-white">
              Project Not Found
            </h1>

            <p className="mt-4 text-slate-400">
              এই project টি পাওয়া যায়নি অথবা এখন hidden আছে।
            </p>

            <Link
              href="/projects"
              className="mt-8 inline-block rounded-full bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition duration-300 hover:bg-white"
            >
              Back to Projects
            </Link>
          </div>
        </Container>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 pb-20 pt-28">
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl"></div>
      <div className="absolute bottom-10 right-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"></div>

      <Container>
        <div className="relative">
          <Link
            href="/projects"
            className="mb-8 inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-5 py-2 text-sm font-semibold text-cyan-300 transition duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-white"
          >
            ← Back to Projects
          </Link>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] shadow-2xl shadow-slate-950/40 backdrop-blur">
            <div className="relative h-80 w-full overflow-hidden bg-slate-800 md:h-[430px]">
              <img
                src={getImageUrl(project.image)}
                alt={project.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-8 md:p-10">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
                {project.category}
              </p>

              <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight text-white md:text-6xl">
                {project.title}
              </h1>

              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300 md:text-xl">
                {project.subtitle}
              </p>

              <div
                className="mt-6 max-w-3xl text-base leading-8 text-slate-400"
                dangerouslySetInnerHTML={{ __html: project.description }}
              />

              <div className="mt-8 flex flex-wrap gap-3">
                {project.technologies?.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-medium text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}