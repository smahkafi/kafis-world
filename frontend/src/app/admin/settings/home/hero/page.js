"use client";

import { useEffect, useState } from "react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

export default function HeroSettingsPage() {
  const [form, setForm] = useState({
    hero_label: "",
    hero_title: "",
    hero_subtitle: "",
    hero_button_text: "",
  });

  const [loading, setLoading] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      const res = await fetch(`${API_BASE}/settings/public`);
      const data = await res.json();

      if (data.success) {
        setForm({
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
          description: `Hero ${key.replaceAll("_", " ")}`,
        }),
      });
    }

    setLoading(false);
    setShowSuccessModal(true);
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

          <button
            onClick={() => setShowConfirmModal(true)}
            disabled={loading}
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