"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  createCaseStudy,
  getAllCaseStudies,
} from "@/services/caseStudyService";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

const BACKEND_BASE_URL = API_BASE_URL.replace(/\/api\/?$/, "");

export default function CreateCaseStudyPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    image: "",
    overview: "",
    problem: "",
    solutions: [{ title: "", description: "" }],
    results: "",
    featured: false,
    isVisible: true,
  });

  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [confirmModal, setConfirmModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const getImageUrl = (image) => {
    if (!image) return "";

    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    if (image.startsWith("/uploads")) {
      return `${BACKEND_BASE_URL}${image}`;
    }

    return image;
  };

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (name === "image") {
      setPreview(getImageUrl(value));
    }

    if (errorMessage) {
      setErrorMessage("");
    }
  };

  const handleSolutionChange = (index, field, value) => {
    const updatedSolutions = [...formData.solutions];

    updatedSolutions[index] = {
      ...updatedSolutions[index],
      [field]: value,
    };

    setFormData((prev) => ({
      ...prev,
      solutions: updatedSolutions,
    }));

    if (errorMessage) {
      setErrorMessage("");
    }
  };

  const addSolutionBlock = () => {
    setFormData((prev) => ({
      ...prev,
      solutions: [...prev.solutions, { title: "", description: "" }],
    }));
  };

  const removeSolutionBlock = (index) => {
    if (formData.solutions.length === 1) return;

    const updatedSolutions = formData.solutions.filter((_, i) => i !== index);

    setFormData((prev) => ({
      ...prev,
      solutions: updatedSolutions,
    }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setErrorMessage("");

    const data = new FormData();
    data.append("image", file);

    try {
      const res = await fetch(`${API_BASE_URL}/upload/project-image`, {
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

  const openConfirmModal = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setErrorMessage("Case study title is required.");
      return;
    }

    if (!formData.overview.trim()) {
      setErrorMessage("Overview is required.");
      return;
    }

    if (!formData.problem.trim()) {
      setErrorMessage("Problem is required.");
      return;
    }

    setErrorMessage("");
    setConfirmModal(true);
  };

  const closeConfirmModal = () => {
    if (isCreating) return;
    setConfirmModal(false);
  };

  const confirmCreateCaseStudy = async () => {
    setIsCreating(true);
    setErrorMessage("");

    const caseStudiesRes = await getAllCaseStudies();
    const totalCaseStudies = caseStudiesRes.success
      ? caseStudiesRes.data.length
      : 0;

    const payload = {
      ...formData,
      order: totalCaseStudies + 1,
      slug: generateSlug(formData.title),
      solutions: formData.solutions.filter(
        (item) => item.title.trim() || item.description.trim()
      ),
    };

    const res = await createCaseStudy(payload);

    if (res.success) {
      setConfirmModal(false);
      setSuccessModal(true);
    } else {
      setErrorMessage(res.message || "Case study create failed.");
      setConfirmModal(false);
    }

    setIsCreating(false);
  };

  const handleSuccessOk = () => {
    router.push("/admin/case-studies");
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-950 px-3 py-6 text-white sm:px-6">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-6 sm:mb-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-400 sm:text-sm sm:tracking-[0.3em]">
            Admin Panel
          </p>

          <h1 className="mt-2 break-words text-2xl font-bold sm:text-3xl">
            Add New Case Study
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
            Create a new portfolio case study for the website.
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
              Case Study Information
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Required fields are marked with *.
            </p>
          </div>

          <div className="grid w-full gap-4 sm:gap-5 md:grid-cols-2">
            <div className="w-full">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Title <span className="text-red-400">*</span>
              </label>

              <input
                type="text"
                name="title"
                placeholder="Example: Ecommerce Funnel Optimization"
                value={formData.title}
                onChange={handleInputChange}
                required
                className="w-full min-w-0 rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="w-full">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Subtitle / Year
              </label>

              <input
                type="text"
                name="subtitle"
                placeholder="Example: 2025 Case Study"
                value={formData.subtitle}
                onChange={handleInputChange}
                className="w-full min-w-0 rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="w-full md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Image Path
              </label>

              <input
                type="text"
                name="image"
                placeholder="/uploads/projects/case-study.jpg"
                value={formData.image}
                onChange={handleInputChange}
                className="w-full min-w-0 rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />

              <p className="mt-2 text-xs text-slate-500">
                Upload করলে এই path auto fill হবে। না দিলে public page-এ default image দেখানো হবে।
              </p>
            </div>

            <div className="w-full md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Upload Case Study Image
              </label>

              <div className="rounded-2xl border-2 border-dashed border-blue-500/40 bg-slate-950/70 p-5 text-center transition hover:border-blue-400/70">
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageUpload}
                  className="mx-auto block w-full cursor-pointer rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-slate-300 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-blue-700"
                />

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
                      alt="Case study preview"
                      className="mx-auto h-44 w-full max-w-sm rounded-xl border border-white/10 object-cover"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="w-full md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Overview <span className="text-red-400">*</span>
              </label>

              <textarea
                name="overview"
                placeholder="Write short overview..."
                value={formData.overview}
                onChange={handleInputChange}
                required
                rows={4}
                className="w-full resize-none rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="w-full md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Challenges / Problem <span className="text-red-400">*</span>
              </label>

              <textarea
                name="problem"
                placeholder="Write the main challenge/problem..."
                value={formData.problem}
                onChange={handleInputChange}
                required
                rows={4}
                className="w-full resize-none rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="w-full md:col-span-2">
              <div className="mb-3 flex items-center justify-between gap-3">
                <label className="block text-sm font-medium text-slate-300">
                  Solution Process
                </label>

                <button
                  type="button"
                  onClick={addSolutionBlock}
                  className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  + Add Solution
                </button>
              </div>

              <div className="space-y-4">
                {formData.solutions.map((solution, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-white/10 bg-slate-950 p-4"
                  >
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <h3 className="text-sm font-semibold text-white">
                        Solution Block {index + 1}
                      </h3>

                      {formData.solutions.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeSolutionBlock(index)}
                          className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <input
                        type="text"
                        placeholder="Solution title"
                        value={solution.title}
                        onChange={(e) =>
                          handleSolutionChange(index, "title", e.target.value)
                        }
                        className="w-full min-w-0 rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      />

                      <textarea
                        placeholder="Solution description"
                        value={solution.description}
                        onChange={(e) =>
                          handleSolutionChange(
                            index,
                            "description",
                            e.target.value
                          )
                        }
                        rows={3}
                        className="w-full resize-none rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Result
              </label>

              <textarea
                name="results"
                placeholder="Example: Conversion increased by 40%"
                value={formData.results}
                onChange={handleInputChange}
                rows={4}
                className="w-full resize-none rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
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
                onClick={() => router.push("/admin/case-studies")}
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
                {isCreating ? "Creating..." : "Create Case Study"}
              </button>
            </div>
          </div>
        </form>
      </div>

      {confirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden bg-black/70 px-4 backdrop-blur">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-5 shadow-xl sm:p-6">
            <h2 className="text-xl font-semibold text-white">
              Create Case Study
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
                onClick={confirmCreateCaseStudy}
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
              Case Study Created
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Case study has been created successfully.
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