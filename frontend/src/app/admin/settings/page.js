"use client";

import { useEffect, useState } from "react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

export default function AdminSettingsPage() {
  const [form, setForm] = useState({
    site_name: "",
    logo_url: "",
    favicon_url: "",
    default_og_image: "",
    custom_theme_enabled: false,
    primary_color: "",
    background_color: "",
    text_color: "",
    button_color: "",
    hover_color: "",
  });

  const [loading, setLoading] = useState(false);
  const [logoUploading, setLogoUploading] = useState(false);
  const [faviconUploading, setFaviconUploading] = useState(false);
  const [ogUploading, setOgUploading] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const loadSettings = async () => {
      const res = await fetch(`${API_BASE}/settings/public`);
      const data = await res.json();

      if (data.success) {
        setForm({
          site_name: data.data.site_name || "",
          logo_url: data.data.logo_url || "",
          favicon_url: data.data.favicon_url || "",
          default_og_image: data.data.default_og_image || "",
          custom_theme_enabled: data.data.custom_theme_enabled || false,
          primary_color: data.data.primary_color || "#2563eb",
          background_color: data.data.background_color || "#020617",
          text_color: data.data.text_color || "#e5e7eb",
          button_color: data.data.button_color || "#2563eb",
          hover_color: data.data.hover_color || "#1d4ed8",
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

  const uploadImage = async ({
    file,
    endpoint,
    fieldName,
    allowedTypes,
    maxSize,
    maxSizeText,
    setUploading,
    emptyMessage,
    failedMessage,
  }) => {
    if (!file) return;

    if (!allowedTypes.includes(file.type)) {
      setErrorMessage(
        `Only ${allowedTypes
          .map((type) => type.replace("image/", "").toUpperCase())
          .join(", ")} files are allowed.`
      );
      return;
    }

    if (file.size > maxSize) {
      setErrorMessage(`Image size must be ${maxSizeText} or less.`);
      return;
    }

    const token = localStorage.getItem("token");
    const uploadData = new FormData();
    uploadData.append("image", file);

    try {
      setUploading(true);

      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: uploadData,
      });

      const data = await res.json();

      if (data.success) {
        setForm((prev) => ({
          ...prev,
          [fieldName]: data.data.fullUrl || data.data.path || "",
        }));
      } else {
        setErrorMessage(data.message || failedMessage);
      }
    } catch (error) {
      setErrorMessage(failedMessage);
    } finally {
      setUploading(false);
    }
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];

    await uploadImage({
      file,
      endpoint: "/upload/logo-image",
      fieldName: "logo_url",
      allowedTypes: ["image/jpeg", "image/png", "image/webp"],
      maxSize: 150 * 1024,
      maxSizeText: "150KB",
      setUploading: setLogoUploading,
      emptyMessage: "No logo uploaded.",
      failedMessage: "Logo upload failed. Please try again.",
    });

    e.target.value = "";
  };

  const handleFaviconUpload = async (e) => {
    const file = e.target.files?.[0];

    await uploadImage({
      file,
      endpoint: "/upload/favicon-image",
      fieldName: "favicon_url",
      allowedTypes: [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/x-icon",
        "image/vnd.microsoft.icon",
      ],
      maxSize: 100 * 1024,
      maxSizeText: "100KB",
      setUploading: setFaviconUploading,
      emptyMessage: "No favicon uploaded.",
      failedMessage: "Favicon upload failed. Please try again.",
    });

    e.target.value = "";
  };

  const handleOgUpload = async (e) => {
    const file = e.target.files?.[0];

    await uploadImage({
      file,
      endpoint: "/upload/og-image",
      fieldName: "default_og_image",
      allowedTypes: ["image/jpeg", "image/png", "image/webp"],
      maxSize: 1024 * 1024,
      maxSizeText: "1MB",
      setUploading: setOgUploading,
      emptyMessage: "No OG image uploaded.",
      failedMessage: "OG image upload failed. Please try again.",
    });

    e.target.value = "";
  };

  const handleRemoveLogo = () => {
    setForm({
      ...form,
      logo_url: "",
    });
  };

  const handleRemoveFavicon = () => {
    setForm({
      ...form,
      favicon_url: "",
    });
  };

  const handleRemoveOgImage = () => {
    setForm({
      ...form,
      default_og_image: "",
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

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Upload Favicon
                </label>

                <div className="rounded-2xl border border-white/10 bg-slate-900 p-4">
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/x-icon,image/vnd.microsoft.icon"
                    onChange={handleFaviconUpload}
                    disabled={faviconUploading}
                    className="w-full cursor-pointer rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 outline-none file:mr-4 file:rounded-xl file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-bold file:text-white hover:file:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                  />

                  <p className="mt-3 text-xs leading-5 text-slate-400">
                    Recommended: 64x64px or 32x32px, square
                  </p>

                  <p className="text-xs leading-5 text-slate-500">
                    Allowed: ICO, JPG, PNG, WEBP. Max size: 100KB. Ratio: 1:1
                    recommended.
                  </p>

                  {faviconUploading && (
                    <p className="mt-3 text-sm font-semibold text-blue-300">
                      Uploading favicon...
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Favicon URL / Path
                </label>
                <input
                  type="text"
                  name="favicon_url"
                  value={form.favicon_url}
                  onChange={handleChange}
                  placeholder="/favicon.ico অথবা https://example.com/favicon.png"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
                />
              </div>

              {form.favicon_url && (
                <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
                  <label className="mb-3 block text-sm font-semibold text-slate-300">
                    Favicon Preview
                  </label>

                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-3">
                      <img
                        src={form.favicon_url}
                        alt="Favicon Preview"
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleRemoveFavicon}
                      className="rounded-2xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
                    >
                      Remove Favicon
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Upload Default OG Image
                </label>

                <div className="rounded-2xl border border-white/10 bg-slate-900 p-4">
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleOgUpload}
                    disabled={ogUploading}
                    className="w-full cursor-pointer rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 outline-none file:mr-4 file:rounded-xl file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-bold file:text-white hover:file:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                  />

                  <p className="mt-3 text-xs leading-5 text-slate-400">
                    Recommended: 1200x630px
                  </p>

                  <p className="text-xs leading-5 text-slate-500">
                    Allowed: JPG, PNG, WEBP. Max size: 1MB. Ratio: 1.91:1
                    recommended.
                  </p>

                  {ogUploading && (
                    <p className="mt-3 text-sm font-semibold text-blue-300">
                      Uploading OG image...
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Default OG Image URL / Path
                </label>
                <input
                  type="text"
                  name="default_og_image"
                  value={form.default_og_image}
                  onChange={handleChange}
                  placeholder="/default-og.png অথবা https://example.com/og.png"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
                />
              </div>

              {form.default_og_image && (
                <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
                  <label className="mb-3 block text-sm font-semibold text-slate-300">
                    Default OG Preview
                  </label>

                  <div className="space-y-4">
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                      <img
                        src={form.default_og_image}
                        alt="Default OG Preview"
                        className="aspect-[1200/630] w-full object-cover"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleRemoveOgImage}
                      className="rounded-2xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
                    >
                      Remove OG Image
                    </button>
                  </div>
                </div>
              )}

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
                Portfolio Theme
              </h3>

              <p className="mt-3 text-sm leading-6 opacity-80">
                Preview দেখে setting apply করলে কেমন দেখাবে সেটা বুঝতে পারবে।
              </p>

              <button
                className="mt-5 rounded-full px-5 py-3 text-sm font-bold text-white transition"
                style={{
                  backgroundColor: form.custom_theme_enabled
                    ? form.button_color || form.primary_color || "#2563eb"
                    : "#2563eb",
                }}
              >
                Preview Button
              </button>
            </div>

            <div className="mt-6 rounded-3xl border border-white/10 bg-slate-900 p-5">
              <h3 className="text-sm font-bold text-slate-200">
                Branding Preview
              </h3>

              <div className="mt-4 space-y-5">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Favicon
                  </p>

                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                    {form.favicon_url ? (
                      <img
                        src={form.favicon_url}
                        alt="Favicon"
                        className="h-8 w-8 object-contain"
                      />
                    ) : (
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-xs text-slate-500">
                        N/A
                      </div>
                    )}

                    <span className="text-sm text-slate-300">
                      Browser tab icon
                    </span>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Default OG Image
                  </p>

                  {form.default_og_image ? (
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                      <img
                        src={form.default_og_image}
                        alt="Default OG"
                        className="aspect-[1200/630] w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[1200/630] items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm text-slate-500">
                      No OG image selected
                    </div>
                  )}
                </div>
              </div>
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

      {errorMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900 p-8 text-center shadow-2xl shadow-red-950/40">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-500/15 text-3xl">
              ⚠️
            </div>

            <h2 className="text-2xl font-extrabold text-white">
              Something Went Wrong
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              {errorMessage}
            </p>

            <button
              onClick={() => setErrorMessage("")}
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