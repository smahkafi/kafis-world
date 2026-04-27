"use client";

import { useEffect, useState } from "react";
import {
  getAllProjects,
  updateProject,
  updateProjectOrder,
} from "@/services/projectService";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState([]);

  const sortProjects = (items) => {
    return [...items].sort((a, b) => Number(a.order) - Number(b.order));
  };

  const loadProjects = async () => {
    const res = await getAllProjects();

    if (res.success) {
      setProjects(sortProjects(res.data));
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleToggleVisibility = async (project) => {
    await updateProject(project._id, {
      isVisible: !project.isVisible,
    });

    await loadProjects();
  };

  const handleToggleFeatured = async (project) => {
    await updateProject(project._id, {
      featured: !project.featured,
    });

    await loadProjects();
  };

  const handleOrderChange = async (project, value) => {
    const totalProjects = projects.length;
    let newOrder = Number(value);

    if (!newOrder || newOrder < 1) {
      newOrder = 1;
    }

    if (newOrder > totalProjects) {
      newOrder = totalProjects;
    }

    const res = await updateProjectOrder(project._id, newOrder);

    if (res.success) {
      setProjects(sortProjects(res.data));
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white">
      <h1 className="mb-6 text-2xl font-bold">Manage Projects</h1>

      <div className="space-y-4 rounded-xl bg-slate-900 p-6">
        {projects.length === 0 ? (
          <p className="text-slate-400">No projects found</p>
        ) : (
          projects.map((project) => (
            <div
              key={project._id}
              className="flex items-center justify-between gap-4 rounded-lg bg-slate-800 p-4"
            >
              <div>
                <h2 className="text-lg font-semibold">{project.title}</h2>
                <p className="text-sm text-slate-400">{project.description}</p>
              </div>

              <div className="flex items-center gap-3">
                <select
                  value={project.order}
                  onChange={(e) => handleOrderChange(project, e.target.value)}
                  className="w-20 rounded bg-slate-700 px-3 py-2 text-white outline-none"
                >
                  {projects.map((_, index) => (
                    <option key={index + 1} value={index + 1}>
                      {index + 1}
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => handleToggleVisibility(project)}
                  className={`rounded px-4 py-2 ${
                    project.isVisible ? "bg-green-600" : "bg-red-600"
                  }`}
                >
                  {project.isVisible ? "Visible" : "Hidden"}
                </button>

                <button
                  onClick={() => handleToggleFeatured(project)}
                  className={`rounded px-4 py-2 ${
                    project.featured ? "bg-blue-600" : "bg-gray-600"
                  }`}
                >
                  {project.featured ? "Featured" : "Not Featured"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}