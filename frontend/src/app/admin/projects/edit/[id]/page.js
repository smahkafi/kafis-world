"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getSingleProject, updateProject } from "@/services/projectService";

export default function EditProjectPage() {
  const router = useRouter();
  const params = useParams();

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

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProject = async () => {
      const res = await getSingleProject(params.id);

      if (res.success && res.data) {
        setFormData({
          title: res.data.title || "",
          subtitle: res.data.subtitle || "",
          description: res.data.description || "",
          category: res.data.category || "",
          image: res.data.image || "",
          technologies: Array.isArray(res.data.technologies)
            ? res.data.technologies.join(", ")
            : "",
          featured: res.data.featured || false,
          isVisible: res.data.isVisible ?? true,
        });
      }

      setLoading(false);
    };

    if (params.id) {
      loadProject();
    }
  }, [params.id]);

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

  const handleUpdateProject = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      technologies: formData.technologies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      slug: generateSlug(formData.title),
    };

    const res = await updateProject(params.id, payload);

    if (res.success) {
      router.push("/admin/projects");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 p-6 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="text-slate-400">Loading project...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
            Admin Panel
          </p>
          <h1 className="mt-2 text-3xl font-bold">Edit Project</h1>
          <p className="mt-2 text-sm text-slate-400">
            Update project information safely.
          </p>
        </div>

        <form
          onSubmit={handleUpdateProject}
          className="rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/20"
        >
          <div className="mb-6 border-b border-white/10 pb-5">
            <h2 className="text-xl font-semibold">Project Information</h2>
            <p className="mt-1 text-sm text-slate-400">
              Required fields are marked with *.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Project Title <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Subtitle
              </label>
              <input
                type="text"
                name="subtitle"
                value={formData.subtitle}
                onChange={handleInputChange}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Category
              </label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Image Path
              </label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleInputChange}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Description <span className="text-red-400">*</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                rows={5}
                className="w-full resize-none rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Technologies
              </label>
              <input
                type="text"
                name="technologies"
                value={formData.technologies}
                onChange={handleInputChange}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500"
              />
              <p className="mt-2 text-xs text-slate-500">
                Separate each technology with comma.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-slate-950 p-4 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-5">
              <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-300">
                <input
                  type="checkbox"
                  name="isVisible"
                  checked={formData.isVisible}
                  onChange={handleInputChange}
                />
                Show on public website
              </label>

              <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-300">
                <input
                  type="checkbox"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleInputChange}
                />
                Mark as featured
              </label>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => router.push("/admin/projects")}
                className="rounded-xl border border-white/10 px-6 py-3 text-sm font-semibold text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Update Project
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}