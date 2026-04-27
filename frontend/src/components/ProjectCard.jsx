"use client";

import Link from "next/link";

export default function ProjectCard({ project }) {
  const projectLink = project.slug || project._id || project.id;

  return (
    <div className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 shadow-2xl transition hover:-translate-y-2">
      {/* IMAGE */}
      <div className="relative h-52 w-full overflow-hidden bg-slate-800">
        <img
          src={project.image || "/no-image.png"}
          alt={project.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      {/* CONTENT */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white">{project.title}</h3>

        <p className="mt-2 text-slate-300 text-sm">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies?.map((tech, i) => (
            <span
              key={i}
              className="px-3 py-1 text-xs rounded-full bg-white/10 text-white"
            >
              {tech}
            </span>
          ))}
        </div>

        <Link
          href={`/projects/${projectLink}`}
          className="inline-block mt-5 text-cyan-400 text-sm font-semibold hover:underline"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}