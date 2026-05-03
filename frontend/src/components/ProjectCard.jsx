"use client";

import Link from "next/link";

const RAW_API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

const API_ORIGIN = RAW_API_BASE_URL.replace(/\/$/, "").endsWith("/api")
  ? RAW_API_BASE_URL.replace(/\/$/, "").replace(/\/api$/, "")
  : RAW_API_BASE_URL.replace(/\/$/, "");

export default function ProjectCard({ project }) {
  const projectLink = project.slug || project._id || project.id;

  const getImageUrl = (image) => {
    if (!image) return "/no-image.png";

    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    if (image.startsWith("/uploads")) {
      return `${API_ORIGIN}${image}`;
    }

    return image;
  };

  return (
    <div className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 shadow-2xl transition hover:-translate-y-2">
      <div className="relative h-52 w-full overflow-hidden bg-slate-800">
        <img
          src={getImageUrl(project.image)}
          alt={project.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-white">{project.title}</h3>

        <div
          className="mt-2 text-sm text-slate-300"
          dangerouslySetInnerHTML={{ __html: project.description }}
        />

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies?.map((tech, i) => (
            <span
              key={i}
              className="rounded-full bg-white/10 px-3 py-1 text-xs text-white"
            >
              {tech}
            </span>
          ))}
        </div>

        <Link
          href={`/projects/${projectLink}`}
          className="mt-5 inline-block text-sm font-semibold text-cyan-400 hover:underline"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}