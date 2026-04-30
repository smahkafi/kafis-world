"use client";

import { useEffect, useState } from "react";
import { getPublicSettings, saveSetting } from "@/services/settingsService";

export default function ContactSettingsPage() {
  const [form, setForm] = useState({
    header: {
      label: "",
      heading: "",
      description: "",
    },
  });

  const [loading, setLoading] = useState(false);

  // MODAL STATE
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      const res = await getPublicSettings();

      if (res.success && res.data.home_contact_section) {
        setForm(res.data.home_contact_section);
      }
    };

    loadSettings();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      header: {
        ...form.header,
        [e.target.name]: e.target.value,
      },
    });
  };

  const handleSave = async () => {
    setLoading(true);

    const res = await saveSetting({
      key: "home_contact_section",
      value: form,
      description: "Home Contact Section Settings",
    });

    setLoading(false);
    setShowConfirm(false);

    if (res.success) {
      setShowSuccess(true);
    } else {
      alert("Save failed ❌");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-white">
      <div className="mx-auto max-w-3xl">

        {/* HEADER */}
        <div className="mb-8 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-8 shadow-2xl">
          <p className="text-blue-300 uppercase text-sm tracking-widest">
            Home Section
          </p>
          <h1 className="text-3xl font-bold mt-2">Contact Settings</h1>
        </div>

        {/* FORM */}
        <div className="space-y-5 bg-white/5 p-6 rounded-3xl">

          <input
            type="text"
            name="label"
            value={form.header.label}
            onChange={handleChange}
            placeholder="Label"
            className="w-full p-4 rounded-xl bg-slate-900"
          />

          <input
            type="text"
            name="heading"
            value={form.header.heading}
            onChange={handleChange}
            placeholder="Heading"
            className="w-full p-4 rounded-xl bg-slate-900"
          />

          <textarea
            name="description"
            value={form.header.description}
            onChange={handleChange}
            placeholder="Description"
            className="w-full p-4 rounded-xl bg-slate-900"
          />

          <button
            onClick={() => setShowConfirm(true)}
            className="w-full bg-blue-600 py-4 rounded-xl font-bold"
          >
            Save Contact Settings
          </button>
        </div>
      </div>

      {/* ================= CONFIRM MODAL ================= */}
      {showConfirm && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60">
          <div className="bg-slate-900 p-6 rounded-2xl w-[350px] text-center">
            <h2 className="text-xl font-bold mb-4">Confirm Save</h2>
            <p className="mb-6 text-sm text-slate-300">
              Are you sure you want to save changes?
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 bg-gray-600 py-2 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="flex-1 bg-blue-600 py-2 rounded-lg"
              >
                Yes, Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= SUCCESS MODAL ================= */}
      {showSuccess && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60">
          <div className="bg-slate-900 p-6 rounded-2xl w-[350px] text-center">
            <h2 className="text-xl font-bold mb-4 text-green-400">
              Success 🎉
            </h2>

            <p className="mb-6 text-sm text-slate-300">
              Contact settings saved successfully.
            </p>

            <button
              onClick={() => setShowSuccess(false)}
              className="w-full bg-green-600 py-2 rounded-lg"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}