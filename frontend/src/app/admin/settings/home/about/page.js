"use client";

import { useEffect, useState } from "react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

export default function AboutSettingsPage() {
  const [form, setForm] = useState({
    about_label: "",
    about_title: "",
    about_description_1: "",
    about_description_2: "",

    about_highlight_1: "",
    about_highlight_2: "",
    about_highlight_3: "",
    about_highlight_4: "",

    about_stat_1_value: "",
    about_stat_1_label: "",
    about_stat_1_description: "",

    about_stat_2_value: "",
    about_stat_2_label: "",
    about_stat_2_description: "",

    about_stat_3_value: "",
    about_stat_3_label: "",
    about_stat_3_description: "",

    about_stat_4_value: "",
    about_stat_4_label: "",
    about_stat_4_description: "",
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
          about_label: data.data.about_label || "",
          about_title: data.data.about_title || "",
          about_description_1: data.data.about_description_1 || "",
          about_description_2: data.data.about_description_2 || "",

          about_highlight_1: data.data.about_highlight_1 || "",
          about_highlight_2: data.data.about_highlight_2 || "",
          about_highlight_3: data.data.about_highlight_3 || "",
          about_highlight_4: data.data.about_highlight_4 || "",

          about_stat_1_value: data.data.about_stat_1_value || "",
          about_stat_1_label: data.data.about_stat_1_label || "",
          about_stat_1_description:
            data.data.about_stat_1_description || "",

          about_stat_2_value: data.data.about_stat_2_value || "",
          about_stat_2_label: data.data.about_stat_2_label || "",
          about_stat_2_description:
            data.data.about_stat_2_description || "",

          about_stat_3_value: data.data.about_stat_3_value || "",
          about_stat_3_label: data.data.about_stat_3_label || "",
          about_stat_3_description:
            data.data.about_stat_3_description || "",

          about_stat_4_value: data.data.about_stat_4_value || "",
          about_stat_4_label: data.data.about_stat_4_label || "",
          about_stat_4_description:
            data.data.about_stat_4_description || "",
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
          description: `About ${key.replaceAll("_", " ")}`,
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
            About Settings
          </h1>

          <p className="mt-3 text-sm text-slate-300">
            এখান থেকে About section-এর content change করতে পারবে।
          </p>
        </div>

        <div className="space-y-5 rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/20">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">
              About Label
            </label>
            <input
              type="text"
              name="about_label"
              value={form.about_label}
              onChange={handleChange}
              placeholder="About Me"
              className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">
              About Title
            </label>
            <input
              type="text"
              name="about_title"
              value={form.about_title}
              onChange={handleChange}
              placeholder="I build, support & improve digital products"
              className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">
              About Description 1
            </label>
            <textarea
              name="about_description_1"
              value={form.about_description_1}
              onChange={handleChange}
              rows={4}
              placeholder="আমি একজন Technical Support Engineer, যার ২+ বছরের SaaS experience আছে..."
              className="w-full resize-none rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">
              About Description 2
            </label>
            <textarea
              name="about_description_2"
              value={form.about_description_2}
              onChange={handleChange}
              rows={4}
              placeholder="এখন আমি Business Analysis, Product Thinking এবং System Design এর দিকে focus করছি..."
              className="w-full resize-none rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
            />
          </div>

          <div className="rounded-3xl border border-cyan-400/20 bg-slate-900 p-5">
            <h2 className="mb-4 text-xl font-bold text-cyan-300">
              Highlight Text
            </h2>

            <div className="grid gap-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Highlight 1
                </label>
                <input
                  type="text"
                  name="about_highlight_1"
                  value={form.about_highlight_1}
                  onChange={handleChange}
                  placeholder="Technical Support Engineer"
                  className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-4 text-white outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Highlight 2
                </label>
                <input
                  type="text"
                  name="about_highlight_2"
                  value={form.about_highlight_2}
                  onChange={handleChange}
                  placeholder="২+ বছরের SaaS experience"
                  className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-4 text-white outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Highlight 3
                </label>
                <input
                  type="text"
                  name="about_highlight_3"
                  value={form.about_highlight_3}
                  onChange={handleChange}
                  placeholder="Business Analysis, Product Thinking"
                  className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-4 text-white outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Highlight 4
                </label>
                <input
                  type="text"
                  name="about_highlight_4"
                  value={form.about_highlight_4}
                  onChange={handleChange}
                  placeholder="System Design"
                  className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-4 text-white outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30"
                />
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900 p-5">
            <h2 className="mb-4 text-xl font-bold text-white">
              About Stats Cards
            </h2>

            <div className="space-y-6">
              <StatFields
                number="1"
                valueName="about_stat_1_value"
                labelName="about_stat_1_label"
                descriptionName="about_stat_1_description"
                value={form.about_stat_1_value}
                label={form.about_stat_1_label}
                description={form.about_stat_1_description}
                valuePlaceholder="2+"
                labelPlaceholder="Years Experience"
                descriptionPlaceholder="SaaS support & product understanding"
                onChange={handleChange}
              />

              <StatFields
                number="2"
                valueName="about_stat_2_value"
                labelName="about_stat_2_label"
                descriptionName="about_stat_2_description"
                value={form.about_stat_2_value}
                label={form.about_stat_2_label}
                description={form.about_stat_2_description}
                valuePlaceholder="1000+"
                labelPlaceholder="Users Supported"
                descriptionPlaceholder="Real user issue handling experience"
                onChange={handleChange}
              />

              <StatFields
                number="3"
                valueName="about_stat_3_value"
                labelName="about_stat_3_label"
                descriptionName="about_stat_3_description"
                value={form.about_stat_3_value}
                label={form.about_stat_3_label}
                description={form.about_stat_3_description}
                valuePlaceholder="SaaS"
                labelPlaceholder="Core Experience"
                descriptionPlaceholder="Support, troubleshooting & workflow analysis"
                onChange={handleChange}
              />

              <StatFields
                number="4"
                valueName="about_stat_4_value"
                labelName="about_stat_4_label"
                descriptionName="about_stat_4_description"
                value={form.about_stat_4_value}
                label={form.about_stat_4_label}
                description={form.about_stat_4_description}
                valuePlaceholder="Tech"
                labelPlaceholder="Support + Dev"
                descriptionPlaceholder="Product issue analysis with technical mindset"
                onChange={handleChange}
              />
            </div>
          </div>

          <button
            onClick={() => setShowConfirmModal(true)}
            disabled={loading}
            className="w-full rounded-2xl bg-blue-600 px-6 py-4 text-sm font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Saving..." : "Save About Settings"}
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
              Save About Settings?
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              তুমি কি নিশ্চিত About section settings save করতে চাও?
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
              About Settings Saved
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              About section settings successfully save হয়েছে।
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

function StatFields({
  number,
  valueName,
  labelName,
  descriptionName,
  value,
  label,
  description,
  valuePlaceholder,
  labelPlaceholder,
  descriptionPlaceholder,
  onChange,
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950 p-5">
      <h3 className="mb-4 text-base font-bold text-cyan-300">
        Stat Card {number}
      </h3>

      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-300">
            Value
          </label>
          <input
            type="text"
            name={valueName}
            value={value}
            onChange={onChange}
            placeholder={valuePlaceholder}
            className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-300">
            Label
          </label>
          <input
            type="text"
            name={labelName}
            value={label}
            onChange={onChange}
            placeholder={labelPlaceholder}
            className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-300">
            Description
          </label>
          <input
            type="text"
            name={descriptionName}
            value={description}
            onChange={onChange}
            placeholder={descriptionPlaceholder}
            className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
          />
        </div>
      </div>
    </div>
  );
}