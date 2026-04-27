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
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState("");

  const getImageUrl = (image) => {
    if (!image) return "";

    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    if (image.startsWith("/uploads")) {
      return `http://localhost:5000${image}`;
    }

    return image;
  };

  useEffect(() => {
    const loadProject = async () => {
      const res = await getSingleProject(params.id);

      if (res.success && res.data) {
        const imageValue = res.data.image || "";

        setFormData({
          title: res.data.title || "",
          subtitle: res.data.subtitle || "",
          description: res.data.description || "",
          category: res.data.category || "",
          image: imageValue,
          technologies: Array.isArray(res.data.technologies)
            ? res.data.technologies.join(", ")
            : "",
          featured: res.data.featured || false,
          isVisible: res.data.isVisible ?? true,
        });

        setPreview(getImageUrl(imageValue));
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

    if (name === "image") {
      setPreview(getImageUrl(value));
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);

    const data = new FormData();
    data.append("image", file);

    try {
      const res = await fetch("http://localhost:5000/api/upload/project-image", {
        method: "POST",
        body: data,
      });

      const result = await res.json();

      if (result.success) {
        setFormData((prev) => ({
          ...prev,
          image: result.data.path,
        }));

        setPreview(result.data.fullUrl);
      }
    } catch (error) {
      console.error("Image upload failed:", error);
    } finally {
      setUploading(false);
    }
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
      <div className="min-h-screen w-full overflow-x-hidden bg-slate-950 px-3 py-6 text-white sm:px-6">
        <div className="mx-auto w-full max-w-5xl">
          <p className="text-sm text-slate-400">Loading project...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-950 px-3 py-6 text-white sm:px-6">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-6 sm:mb-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-400 sm:text-sm sm:tracking-[0.3em]">
            Admin Panel
          </p>

          <h1 className="mt-2 break-words text-2xl font-bold sm:text-3xl">
            Edit Project
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
            Update project information safely.
          </p>
        </div>

        <form
          onSubmit={handleUpdateProject}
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
                value={formData.image}
                onChange={handleInputChange}
                className="w-full min-w-0 rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />

              <p className="mt-2 text-xs text-slate-500">
                Upload করলে এই path auto fill হবে। চাইলে manual URL/path দিতেও পারবে।
              </p>
            </div>

            <div className="w-full md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Upload Project Image
              </label>

              <div className="rounded-2xl border-2 border-dashed border-blue-500/40 bg-slate-950/70 p-5 text-center transition hover:border-blue-400/70">
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageUpload}
                  className="mx-auto block w-full cursor-pointer rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-slate-300 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-blue-700"
                />

                <div className="mt-4 rounded-xl border border-cyan-400/20 bg-cyan-400/5 px-4 py-3 text-left">
                  <p className="text-sm font-semibold text-cyan-300">
                    Recommended image size for project details
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    Ratio: <span className="text-slate-200">16:9</span> —
                    Best: <span className="text-slate-200">1200 × 675 px</span> —
                    Minimum: <span className="text-slate-200">800 × 450 px</span>
                  </p>
                </div>

                {uploading && (
                  <p className="mt-3 text-sm font-medium text-blue-400">
                    Uploading image...
                  </p>
                )}

                {preview && (
                  <div className="mt-4">
                    <p className="mb-2 text-sm text-slate-400">
                      Image Preview
                    </p>
                    <img
                      src={preview}
                      alt="Project preview"
                      className="mx-auto h-44 w-full max-w-sm rounded-xl border border-white/10 object-cover"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="w-full md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Description <span className="text-red-400">*</span>
              </label>

              <textarea
                name="description"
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
                Update Project
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}