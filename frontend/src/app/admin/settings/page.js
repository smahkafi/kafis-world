"use client";

import { useEffect, useState } from "react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

export default function AdminSettingsPage() {
  const [form, setForm] = useState({
    site_name: "",
    logo_url: "",
    custom_theme_enabled: false,
    primary_color: "",
    background_color: "",
    text_color: "",
    button_color: "",
    hover_color: "",

    hero_label: "",
    hero_title: "",
    hero_subtitle: "",
    hero_button_text: "",
  });

  const [loading, setLoading] = useState(false);
  const [logoUploading, setLogoUploading] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      const res = await fetch(`${API_BASE}/settings/public`);
      const data = await res.json();

      if (data.success) {
        setForm({
          site_name: data.data.site_name || "",
          logo_url: data.data.logo_url || "",
          custom_theme_enabled: data.data.custom_theme_enabled || false,
          primary_color: data.data.primary_color || "#2563eb",
          background_color: data.data.background_color || "#020617",
          text_color: data.data.text_color || "#e5e7eb",
          button_color: data.data.button_color || "#2563eb",
          hover_color: data.data.hover_color || "#1d4ed8",

          hero_label: data.data.hero_label || "",
          hero_title: data.data.hero_title || "",
          hero_subtitle: data.data.hero_subtitle || "",
          hero_button_text: data.data.hero_button_text || "",
        });
      }
    };

    loadSettings();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleToggle = () => {
    setForm({
      ...form,
      custom_theme_enabled: !form.custom_theme_enabled,
    });
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      alert("Only JPG, PNG, and WEBP files are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 150 * 1024) {
      alert("Logo size must be 150KB or less.");
      e.target.value = "";
      return;
    }

    const token = localStorage.getItem("token");
    const uploadData = new FormData();
    uploadData.append("image", file);

    try {
      setLogoUploading(true);

      const res = await fetch(`${API_BASE}/upload/logo-image`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: uploadData,
      });

      const data = await res.json();

      if (data.success) {
        setForm({
          ...form,
          logo_url: data.data.fullUrl || data.data.path || "",
        });
      } else {
        alert(data.message || "Logo upload failed.");
      }
    } catch (error) {
      alert("Logo upload failed. Please try again.");
    } finally {
      setLogoUploading(false);
      e.target.value = "";
    }
  };

  const handleRemoveLogo = () => {
    setForm({
      ...form,
      logo_url: "",
    });
  };

  const handleSave = async () => {
    setShowConfirmModal(false);
    setLoading(true);

    const token = localStorage.getItem("token");

    for (const key in form) {
      await fetch(`${API_BASE}/settings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          key,
          value: form[key],
          description: `Website ${key.replaceAll("_", " ")}`,
        }),
      });
    }

    setLoading(false);
    setShowSuccessModal(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-8 shadow-2xl shadow-blue-950/30">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-blue-300">
            CMS Core
          </p>

          <h1 className="text-3xl font-extrabold md:text-4xl">
            Site Settings
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
            এখান থেকে portfolio website-এর basic identity, logo এবং theme
            control করা যাবে।
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/20 lg:col-span-2">
            <h2 className="mb-6 text-xl font-bold">General Settings</h2>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Site Name
                </label>
                <input
                  type="text"
                  name="site_name"
                  value={form.site_name}
                  onChange={handleChange}
                  placeholder="Kafi's World"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Upload Logo
                </label>

                <div className="rounded-2xl border border-white/10 bg-slate-900 p-4">
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleLogoUpload}
                    disabled={logoUploading}
                    className="w-full cursor-pointer rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 outline-none file:mr-4 file:rounded-xl file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-bold file:text-white hover:file:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                  />

                  <p className="mt-3 text-xs leading-5 text-slate-400">
                    Recommended: 200x200px, square
                  </p>

                  <p className="text-xs leading-5 text-slate-500">
                    Allowed: JPG, PNG, WEBP. Max size: 150KB. Ratio: 1:1
                    recommended.
                  </p>

                  {logoUploading && (
                    <p className="mt-3 text-sm font-semibold text-blue-300">
                      Uploading logo...
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Logo URL / Path
                </label>
                <input
                  type="text"
                  name="logo_url"
                  value={form.logo_url}
                  onChange={handleChange}
                  placeholder="/logo.png অথবা https://example.com/logo.png"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
                />
              </div>

              {form.logo_url && (
                <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
                  <label className="mb-3 block text-sm font-semibold text-slate-300">
                    Logo Preview
                  </label>

                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-3">
                      <img
                        src={form.logo_url}
                        alt="Logo Preview"
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleRemoveLogo}
                      className="rounded-2xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
                    >
                      Remove Logo
                    </button>
                  </div>
                </div>
              )}

              <div className="rounded-3xl border border-white/10 bg-slate-900 p-6">
                <div className="mb-5">
                  <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
                    Home Content
                  </p>

                  <h2 className="text-xl font-bold">Hero Section Settings</h2>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Empty রাখলে frontend-এ default Hero text show করবে।
                  </p>
                </div>

                <div className="space-y-5">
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
                      className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-4 text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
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
                      className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-4 text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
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
                      placeholder="I have 2+ years of experience in SaaS Technical Support..."
                      rows={4}
                      className="w-full resize-none rounded-2xl border border-white/10 bg-slate-950 px-4 py-4 text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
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
                      className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-4 text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900 p-5">
                <div>
                  <h3 className="font-bold">Custom Theme</h3>
                  <p className="mt-1 text-sm text-slate-400">
                    ON করলে custom color apply হবে, OFF করলে default gradient
                    design থাকবে।
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleToggle}
                  className={`relative h-8 w-16 rounded-full transition ${
                    form.custom_theme_enabled ? "bg-green-500" : "bg-slate-600"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-6 w-6 rounded-full bg-white transition ${
                      form.custom_theme_enabled ? "left-9" : "left-1"
                    }`}
                  />
                </button>
              </div>

              {form.custom_theme_enabled && (
                <div className="grid gap-5 md:grid-cols-2">
                  <ColorInput
                    label="Primary Color"
                    name="primary_color"
                    value={form.primary_color}
                    onChange={handleChange}
                  />

                  <ColorInput
                    label="Background Color"
                    name="background_color"
                    value={form.background_color}
                    onChange={handleChange}
                  />

                  <ColorInput
                    label="Text Color"
                    name="text_color"
                    value={form.text_color}
                    onChange={handleChange}
                  />

                  <ColorInput
                    label="Button Color"
                    name="button_color"
                    value={form.button_color}
                    onChange={handleChange}
                  />

                  <ColorInput
                    label="Hover Color"
                    name="hover_color"
                    value={form.hover_color}
                    onChange={handleChange}
                  />
                </div>
              )}

              <button
                onClick={() => setShowConfirmModal(true)}
                disabled={loading}
                className="rounded-2xl bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Saving..." : "Save Settings"}
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/20">
            <h2 className="mb-4 text-xl font-bold">Live Preview</h2>

            <div
              className="rounded-3xl border border-white/10 p-6"
              style={
                form.custom_theme_enabled
                  ? {
                      backgroundColor: form.background_color || "#020617",
                      color: form.text_color || "#e5e7eb",
                    }
                  : {
                      background:
                        "linear-gradient(135deg, #0f172a, #172554, #020617)",
                      color: "#e5e7eb",
                    }
              }
            >
              <div className="flex items-center gap-3">
                {form.logo_url && (
                  <img
                    src={form.logo_url}
                    alt="Logo"
                    className="h-10 w-10 rounded-xl object-contain"
                  />
                )}

                <p className="text-sm font-semibold opacity-80">
                  {form.site_name || "Kafi's World"}
                </p>
              </div>

              <h3 className="mt-4 text-2xl font-extrabold">
                {form.hero_title || "Portfolio Theme"}
              </h3>

              <p className="mt-3 text-sm leading-6 opacity-80">
                {form.hero_subtitle ||
                  "Preview দেখে setting apply করলে কেমন দেখাবে সেটা বুঝতে পারবে।"}
              </p>

              <button
                className="mt-5 rounded-full px-5 py-3 text-sm font-bold text-white transition"
                style={{
                  backgroundColor: form.custom_theme_enabled
                    ? form.button_color || form.primary_color || "#2563eb"
                    : "#2563eb",
                }}
              >
                {form.hero_button_text || "Preview Button"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900 p-8 text-center shadow-2xl shadow-blue-950/40">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-500/15 text-3xl">
              ⚙️
            </div>

            <h2 className="text-2xl font-extrabold text-white">
              Save Changes?
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              তুমি কি নিশ্চিত settings update করতে চাও?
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
              Settings Updated
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              তোমার website settings successfully save হয়েছে।
            </p>

            <button
              onClick={() => setShowSuccessModal(false)}
              className="mt-7 rounded-2xl bg-blue-600 px-7 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              Okay
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ColorInput({ label, name, value, onChange }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-300">
        {label}
      </label>

      <div className="flex overflow-hidden rounded-2xl border border-white/10 bg-slate-900 focus-within:border-blue-400 focus-within:ring-2 focus:ring-blue-500/30">
        <input
          type="color"
          value={value || "#2563eb"}
          onChange={(e) =>
            onChange({
              target: {
                name,
                value: e.target.value,
              },
            })
          }
          className="h-14 w-16 cursor-pointer rounded-l-2xl border-0 bg-transparent p-1"
        />

        <input
          type="text"
          name={name}
          value={value}
          onChange={onChange}
          placeholder="#2563eb"
          className="w-full bg-transparent px-3 text-white outline-none"
        />
      </div>
    </div>
  );
}