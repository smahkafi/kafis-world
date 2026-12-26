"use client";

import { useEffect, useState } from "react";

const RAW_API =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

const API_BASE = RAW_API.endsWith("/api") ? RAW_API : `${RAW_API}/api`;

const BACKEND_BASE = API_BASE.replace(/\/api\/?$/, "");

function getPreviewUrl(image) {
  if (!image) return "";

  if (image.startsWith("blob:")) return image;

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  if (image.startsWith("/uploads")) {
    return `${BACKEND_BASE}${image}`;
  }

  return image;
}

export default function HeroSettingsPage() {
  const [form, setForm] = useState({
    hero_label: "",
    hero_title: "",
    hero_subtitle: "",
    hero_button_text: "",
    hero_image_url: "",
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [savedImagePath, setSavedImagePath] = useState("");
  const [preview, setPreview] = useState("");
  const [imageError, setImageError] = useState("");
  const [imageUploading, setImageUploading] = useState(false);

  const [loading, setLoading] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      const res = await fetch(`${API_BASE}/settings/public`);
      const data = await res.json();

      if (data.success) {
        const imageValue = data.data.hero_image_url || "";

        setForm({
          hero_label: data.data.hero_label || "",
          hero_title: data.data.hero_title || "",
          hero_subtitle: data.data.hero_subtitle || "",
          hero_button_text: data.data.hero_button_text || "",
          hero_image_url: imageValue,
        });

        setSavedImagePath(imageValue);
        setPreview(getPreviewUrl(imageValue));
      }
    };

    loadSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });

    if (name === "hero_image_url") {
      setSelectedFile(null);
      setImageError("");
      setPreview(getPreviewUrl(value));
      setSavedImagePath(value);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImageError("");

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setSelectedFile(null);
      setPreview(getPreviewUrl(form.hero_image_url));
      setImageError("Only JPG, PNG, WEBP images are allowed.");
      return;
    }

    if (file.size > 500 * 1024) {
      setSelectedFile(null);
      setPreview(getPreviewUrl(form.hero_image_url));
      setImageError("Hero image size must be 500KB or less.");
      return;
    }

    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
    setImageUploading(true);

    const token = localStorage.getItem("token");

    const data = new FormData();
    data.append("image", file);
    data.append("oldPath", savedImagePath || "");

    try {
      const uploadRes = await fetch(`${API_BASE}/upload/hero-image`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: data,
      });

      const uploadData = await uploadRes.json();

      if (!uploadRes.ok || !uploadData.success) {
        setImageError(uploadData.message || "Hero image upload failed.");
        setPreview(getPreviewUrl(form.hero_image_url));
        return;
      }

      const uploadedPath = uploadData.data.path || uploadData.data.fullUrl || "";

      setForm((prev) => ({
        ...prev,
        hero_image_url: uploadedPath,
      }));

      setSavedImagePath(uploadedPath);
      setPreview(getPreviewUrl(uploadedPath));
      setSelectedFile(null);
    } catch {
      setImageError("Hero image upload failed. Please try again.");
      setPreview(getPreviewUrl(form.hero_image_url));
    } finally {
      setImageUploading(false);
    }
  };

  const handleSave = async () => {
    setShowConfirmModal(false);
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Session expired. Please login again.");
      }

      const finalForm = {
        ...form,
        hero_image_url: form.hero_image_url,
      };

      for (const key in finalForm) {
        const response = await fetch(`${API_BASE}/settings`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            key,
            value: finalForm[key],
            description: `Hero ${key.replaceAll("_", " ")}`,
          }),
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || `Failed to save ${key}.`
          );
        }
      }

      setForm(finalForm);
      setSavedImagePath(finalForm.hero_image_url);
      setSelectedFile(null);
      setPreview(getPreviewUrl(finalForm.hero_image_url));
      setShowSuccessModal(true);
    } catch (error) {
      alert(error.message || "Failed to save Hero Settings.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-white">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-8 shadow-2xl shadow-blue-950/30">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-blue-300">
            Home Section
          </p>

          <h1 className="text-3xl font-extrabold md:text-4xl">
            Hero Settings
          </h1>

          <p className="mt-3 text-sm text-slate-300">
            এখান থেকে Hero section-এর content change করতে পারবে।
          </p>
        </div>

        <div className="space-y-5 rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/20">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">
              Hero Label
            </label>
            <input
              type="text"
              name="hero_label"
              value={form.hero_label}
              onChange={handleChange}
              placeholder="Technical Support Engineer • Future Product Analyst"
              className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">
              Hero Title
            </label>
            <input
              type="text"
              name="hero_title"
              value={form.hero_title}
              onChange={handleChange}
              placeholder="Hi, I'm Kafi 👋"
              className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">
              Hero Subtitle
            </label>
            <textarea
              name="hero_subtitle"
              value={form.hero_subtitle}
              onChange={handleChange}
              rows={4}
              placeholder="I have 2+ years of experience in SaaS Technical Support..."
              className="w-full resize-none rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">
              Hero Button Text
            </label>
            <input
              type="text"
              name="hero_button_text"
              value={form.hero_button_text}
              onChange={handleChange}
              placeholder="Explore My Work"
              className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">
              Hero Image Path / URL
            </label>

            <input
              type="text"
              name="hero_image_url"
              value={form.hero_image_url}
              onChange={handleChange}
              placeholder="/uploads/hero/hero-image.jpg অথবা https://example.com/hero-image.webp"
              className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
            />

            <p className="mt-2 text-xs text-slate-500">
              Upload করলে এই path auto fill হবে। চাইলে manual URL/path দিতেও পারবে।
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">
              Upload Hero Image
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
                  Recommended image size for hero section
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Ratio: <span className="text-slate-200">4:5</span> —
                  Best: <span className="text-slate-200">1000 × 1250 px</span> —
                  Minimum: <span className="text-slate-200">800 × 1000 px</span> —
                  Max: <span className="text-slate-200">500KB</span>
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Allowed types:{" "}
                  <span className="text-slate-200">JPG, PNG, WEBP</span>
                </p>
              </div>

              {imageError && (
                <p className="mt-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-left text-sm text-red-300">
                  {imageError}
                </p>
              )}

              {imageUploading && (
                <p className="mt-3 text-sm font-medium text-blue-400">
                  Uploading image...
                </p>
              )}

              {selectedFile && !imageUploading && (
                <p className="mt-3 text-sm font-medium text-blue-400">
                  New image selected. Save করলে image change হবে।
                </p>
              )}

              {preview && (
                <div className="mt-4">
                  <p className="mb-2 text-sm text-slate-400">Image Preview</p>
                  <img
                    src={preview}
                    alt="Hero preview"
                    className="mx-auto h-56 w-full max-w-sm rounded-xl border border-white/10 object-cover"
                  />
                </div>
              )}
            </div>
          </div>

          <button
            onClick={() => setShowConfirmModal(true)}
            disabled={loading || imageUploading}
            className="w-full rounded-2xl bg-blue-600 px-6 py-4 text-sm font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Saving..." : "Save Hero Settings"}
          </button>
        </div>
      </div>

      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900 p-8 text-center shadow-2xl shadow-blue-950/40">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-500/15 text-3xl">
              ⚙️
            </div>

            <h2 className="text-2xl font-extrabold text-white">
              Save Hero Settings?
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              তুমি কি নিশ্চিত Hero section settings save করতে চাও?
            </p>

            <div className="mt-7 flex justify-center gap-4">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="rounded-2xl border border-white/10 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/15"
              >
                No
              </button>

              <button
                onClick={handleSave}
                className="rounded-2xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Yes, Save
              </button>
            </div>
          </div>
        </div>
      )}

      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900 p-8 text-center shadow-2xl shadow-blue-950/40">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/15 text-3xl">
              ✅
            </div>

            <h2 className="text-2xl font-extrabold text-white">
              Hero Settings Saved
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              Hero section settings successfully save হয়েছে।
            </p>

            <button
              onClick={() => setShowSuccessModal(false)}
              className="mt-7 rounded-2xl bg-blue-600 px-7 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}