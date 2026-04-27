"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createProject, getAllProjects } from "@/services/projectService";

export default function CreateProjectPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    description: "",
    category: "",
    image: "",
    technologies: "",
    featured: false,
    isVisible: true,
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();

    const projectsRes = await getAllProjects();
    const totalProjects = projectsRes.success ? projectsRes.data.length : 0;

    const payload = {
      ...formData,
      order: totalProjects + 1,
      technologies: formData.technologies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      slug: generateSlug(formData.title),
    };

    const res = await createProject(payload);

    if (res.success) {
      router.push("/admin/projects");
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-950 px-3 py-6 text-white sm:px-6">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-6 sm:mb-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-400 sm:text-sm sm:tracking-[0.3em]">
            Admin Panel
          </p>

          <h1 className="mt-2 break-words text-2xl font-bold sm:text-3xl">
            Add New Project
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
            Create a new portfolio project for the website.
          </p>
        </div>

        <form
          onSubmit={handleCreateProject}
          className="w-full rounded-2xl border border-white/10 bg-slate-900/80 p-4 shadow-2xl shadow-black/20 sm:p-6"
        >
          <div className="mb-6 border-b border-white/10 pb-5">
            <h2 className="text-lg font-semibold sm:text-xl">
              Project Information
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Required fields are marked with *.
            </p>
          </div>

          <div className="grid w-full gap-4 sm:gap-5 md:grid-cols-2">
            <div className="w-full">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Project Title <span className="text-red-400">*</span>
              </label>

              <input
                type="text"
                name="title"
                placeholder="Example: House Rent Community"
                value={formData.title}
                onChange={handleInputChange}
                required
                className="w-full min-w-0 rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="w-full">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Subtitle
              </label>

              <input
                type="text"
                name="subtitle"
                placeholder="Example: Rental System"
                value={formData.subtitle}
                onChange={handleInputChange}
                className="w-full min-w-0 rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="w-full">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Category
              </label>

              <input
                type="text"
                name="category"
                placeholder="Example: Full Stack"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full min-w-0 rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="w-full">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Image Path
              </label>

              <input
                type="text"
                name="image"
                placeholder="/projects/project.jpg"
                value={formData.image}
                onChange={handleInputChange}
                className="w-full min-w-0 rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="w-full md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Description <span className="text-red-400">*</span>
              </label>

              <textarea
                name="description"
                placeholder="Write project summary..."
                value={formData.description}
                onChange={handleInputChange}
                required
                rows={5}
                className="w-full resize-none rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="w-full md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Technologies
              </label>

              <input
                type="text"
                name="technologies"
                placeholder="Next.js, Node.js, MongoDB"
                value={formData.technologies}
                onChange={handleInputChange}
                className="w-full min-w-0 rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />

              <p className="mt-2 text-xs text-slate-500">
                Separate each technology with comma.
              </p>
            </div>
          </div>

          <div className="mt-6 flex w-full flex-col gap-4 rounded-xl border border-white/10 bg-slate-950 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <label className="flex items-center gap-2 text-sm text-slate-300">
                <input
                  type="checkbox"
                  name="isVisible"
                  checked={formData.isVisible}
                  onChange={handleInputChange}
                  className="h-4 w-4"
                />
                Show on public website
              </label>

              <label className="flex items-center gap-2 text-sm text-slate-300">
                <input
                  type="checkbox"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleInputChange}
                  className="h-4 w-4"
                />
                Mark as featured
              </label>
            </div>

            <div className="flex w-full gap-3 sm:w-auto">
              <button
                type="button"
                onClick={() => router.push("/admin/projects")}
                className="w-full rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold text-slate-300 hover:bg-slate-800 sm:w-auto sm:px-6"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 sm:w-auto sm:px-6"
              >
                Create Project
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}