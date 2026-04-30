"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createProject, getAllProjects } from "@/services/projectService";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

export default function CreateProjectPage() {
  const router = useRouter();
  const editorRef = useRef(null);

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

  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [confirmModal, setConfirmModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errorMessage) {
      setErrorMessage("");
    }
  };

  const handleEditorCommand = (command) => {
    editorRef.current?.focus();
    document.execCommand(command, false, null);

    setFormData((prev) => ({
      ...prev,
      description: editorRef.current?.innerHTML || "",
    }));

    if (errorMessage) {
      setErrorMessage("");
    }
  };

  const handleDescriptionChange = () => {
    setFormData((prev) => ({
      ...prev,
      description: editorRef.current?.innerHTML || "",
    }));

    if (errorMessage) {
      setErrorMessage("");
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setErrorMessage("");

    const data = new FormData();
    data.append("image", file);

    try {
      const res = await fetch(`${API_BASE_URL}/api/upload/project-image`, {
        method: "POST",
        body: data,
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        setErrorMessage(result.message || "Image upload failed.");
        return;
      }

      setFormData((prev) => ({
        ...prev,
        image: result.data.path,
      }));

      setPreview(result.data.fullUrl);
    } catch {
      setErrorMessage("Image upload failed. Please try again.");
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

  const openConfirmModal = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setErrorMessage("Project title is required.");
      return;
    }

    if (!formData.description.trim()) {
      setErrorMessage("Project description is required.");
      return;
    }

    setErrorMessage("");
    setConfirmModal(true);
  };

  const closeConfirmModal = () => {
    if (isCreating) return;
    setConfirmModal(false);
  };

  const confirmCreateProject = async () => {
    setIsCreating(true);
    setErrorMessage("");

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
      setConfirmModal(false);
      setSuccessModal(true);
    } else {
      setErrorMessage(res.message || "Project create failed.");
      setConfirmModal(false);
    }

    setIsCreating(false);
  };

  const handleSuccessOk = () => {
    router.push("/admin/projects");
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

        {errorMessage && (
          <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {errorMessage}
          </div>
        )}

        <form
          onSubmit={openConfirmModal}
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
                placeholder="/uploads/projects/project.jpg"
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

              <div className="overflow-hidden rounded-xl border border-white/10 bg-slate-950">
                <div className="flex flex-wrap gap-2 border-b border-white/10 bg-slate-900 p-3">
                  {[
                    ["Bold", "bold"],
                    ["Italic", "italic"],
                    ["Underline", "underline"],
                    ["Left", "justifyLeft"],
                    ["Center", "justifyCenter"],
                    ["Right", "justifyRight"],
                  ].map(([label, command]) => (
                    <button
                      key={command}
                      type="button"
                      onClick={() => handleEditorCommand(command)}
                      className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-800"
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div
                  ref={editorRef}
                  contentEditable
                  onInput={handleDescriptionChange}
                  className="min-h-40 w-full px-4 py-3 text-sm leading-7 text-white outline-none"
                  data-placeholder="Write project summary..."
                />
              </div>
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
                disabled={isCreating}
                className="w-full rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold text-slate-300 hover:bg-slate-800 sm:w-auto sm:px-6"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isCreating || uploading}
                className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 sm:w-auto sm:px-6"
              >
                {isCreating ? "Creating..." : "Create Project"}
              </button>
            </div>
          </div>
        </form>
      </div>

      {confirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden bg-black/70 px-4 backdrop-blur">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-5 shadow-xl sm:p-6">
            <h2 className="text-xl font-semibold text-white">
              Create Project
            </h2>

            <p className="mt-3 break-words text-sm leading-6 text-slate-400">
              Are you sure you want to create{" "}
              <span className="font-medium text-white">{formData.title}</span>
              ?
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:justify-end">
              <button
                type="button"
                onClick={closeConfirmModal}
                disabled={isCreating}
                className="rounded-lg bg-gray-700 px-4 py-2 text-sm text-white hover:bg-gray-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmCreateProject}
                disabled={isCreating}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isCreating ? "Creating..." : "Yes, Create"}
              </button>
            </div>
          </div>
        </div>
      )}

      {successModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden bg-black/70 px-4 backdrop-blur">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-5 shadow-xl sm:p-6">
            <h2 className="text-xl font-semibold text-white">
              Project Created
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Project has been created successfully.
            </p>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleSuccessOk}
                className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}