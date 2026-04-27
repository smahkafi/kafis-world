"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  deleteProject,
  getAllProjects,
  updateProject,
  updateProjectOrder,
} from "@/services/projectService";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    project: null,
  });
  const [isDeleting, setIsDeleting] = useState(false);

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

    if (!newOrder || newOrder < 1) newOrder = 1;
    if (newOrder > totalProjects) newOrder = totalProjects;

    const res = await updateProjectOrder(project._id, newOrder);

    if (res.success) {
      setProjects(sortProjects(res.data));
    }
  };

  // 🔥 OPEN MODAL
  const openDeleteModal = (project) => {
    setDeleteModal({
      isOpen: true,
      project,
    });
  };

  // ❌ CLOSE MODAL
  const closeDeleteModal = () => {
    if (isDeleting) return;
    setDeleteModal({
      isOpen: false,
      project: null,
    });
  };

  // ✅ CONFIRM DELETE
  const confirmDelete = async () => {
    if (!deleteModal.project) return;

    setIsDeleting(true);

    const res = await deleteProject(deleteModal.project._id);

    if (res.success) {
      await loadProjects();
      closeDeleteModal();
    }

    setIsDeleting(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
              Admin Panel
            </p>
            <h1 className="mt-2 text-3xl font-bold">Manage Projects</h1>
            <p className="mt-2 text-sm text-slate-400">
              Manage visibility, featured status, and display order.
            </p>
          </div>

          <Link
            href="/admin/projects/create"
            className="inline-flex w-fit items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            + Add New Project
          </Link>
        </div>

        <div className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/20">
          <div className="border-b border-white/10 pb-4">
            <h2 className="text-xl font-semibold">Project List</h2>
          </div>

          {projects.length === 0 ? (
            <p className="text-slate-400">Loading projects...</p>
          ) : (
            projects.map((project) => (
              <div
                key={project._id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-slate-800/80 p-4 md:flex-row md:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold">{project.title}</h2>

                    {project.category && (
                      <span className="rounded-full bg-slate-700 px-3 py-1 text-xs text-slate-300">
                        {project.category}
                      </span>
                    )}

                    {project.featured && (
                      <span className="rounded-full bg-blue-600/20 px-3 py-1 text-xs text-blue-300">
                        Featured
                      </span>
                    )}

                    {!project.isVisible && (
                      <span className="rounded-full bg-red-600/20 px-3 py-1 text-xs text-red-300">
                        Hidden
                      </span>
                    )}
                  </div>

                  <p className="mt-1 max-w-2xl text-sm text-slate-400">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <select
                    value={project.order}
                    onChange={(e) => handleOrderChange(project, e.target.value)}
                    className="w-20 rounded-lg border border-white/10 bg-slate-700 px-3 py-2 text-white outline-none"
                  >
                    {projects.map((_, index) => (
                      <option key={index + 1} value={index + 1}>
                        {index + 1}
                      </option>
                    ))}
                  </select>

                  <button
                    onClick={() => handleToggleVisibility(project)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium ${
                      project.isVisible ? "bg-green-600" : "bg-red-600"
                    }`}
                  >
                    {project.isVisible ? "Visible" : "Hidden"}
                  </button>

                  <button
                    onClick={() => handleToggleFeatured(project)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium ${
                      project.featured ? "bg-blue-600" : "bg-gray-600"
                    }`}
                  >
                    {project.featured ? "Featured" : "Not Featured"}
                  </button>

                  <Link
                    href={`/admin/projects/edit/${project._id}`}
                    className="rounded-lg bg-yellow-500 px-4 py-2 text-sm font-medium text-black hover:bg-yellow-600"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => openDeleteModal(project)}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* 🔥 DELETE MODAL */}
      {deleteModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-xl">
            <h2 className="text-xl font-semibold text-white">
              Delete Project
            </h2>

            <p className="mt-3 text-sm text-slate-400">
              Are you sure you want to delete "
              <span className="text-white font-medium">
                {deleteModal.project?.title}
              </span>
              "?
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={closeDeleteModal}
                disabled={isDeleting}
                className="rounded-lg bg-gray-700 px-4 py-2 text-sm text-white hover:bg-gray-600 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                disabled={isDeleting}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700 disabled:opacity-50"
              >
                {isDeleting ? "Deleting..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}