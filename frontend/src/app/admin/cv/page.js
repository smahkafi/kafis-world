
"use client";

import { useCallback, useEffect, useState } from "react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

const BACKEND_BASE = API_BASE.replace(/\/api\/?$/, "");

const CV_TYPES = [
  {
    label: "Tech Support Engineer (Software)",
    value: "TECH_SUPPORT",
  },
  {
    label: "Business Analyst",
    value: "BUSINESS_ANALYST",
  },
  {
    label: "Product Manager",
    value: "PRODUCT_MANAGER",
  },
  {
    label: "Web Developer",
    value: "WEB_DEVELOPER",
  },
];

function getCVFileUrl(fileUrl) {
  if (!fileUrl) return "#";

  if (fileUrl.startsWith("http://") || fileUrl.startsWith("https://")) {
    return fileUrl;
  }

  if (fileUrl.startsWith("/uploads")) {
    return `${BACKEND_BASE}${fileUrl}`;
  }

  return fileUrl;
}

export default function AdminCVPage() {
  const [cvList, setCvList] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState({});
  const [loading, setLoading] = useState(false);
  const [confirmModal, setConfirmModal] = useState(null);
  const [successModal, setSuccessModal] = useState("");

  const fetchCVs = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/cv`, {
        cache: "no-store",
      });

      const data = await res.json();

      if (data.success) {
        setCvList(data.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch CV list:", error);
    }
  }, []);

  useEffect(() => {
    let isActive = true;

    const initializeCVs = async () => {
      await Promise.resolve();

      if (isActive) {
        await fetchCVs();
      }
    };

    initializeCVs();

    return () => {
      isActive = false;
    };
  }, [fetchCVs]);

  function getCVByType(type) {
    return cvList.find((cv) => cv.type === type);
  }

  function handleFileChange(type, file) {
    setSelectedFiles((prev) => ({
      ...prev,
      [type]: file,
    }));
  }

  async function uploadCV(type) {
    const file = selectedFiles[type];

    if (!file) return;

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("type", type);
      formData.append("file", file);

      const res = await fetch(`${API_BASE}/cv/upload`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        setSelectedFiles((prev) => ({
          ...prev,
          [type]: null,
        }));

        await fetchCVs();
        setSuccessModal("CV uploaded successfully.");
      }
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      setLoading(false);
      setConfirmModal(null);
    }
  }

  async function setFeaturedCV(id) {
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/cv/feature/${id}`, {
        method: "PATCH",
      });

      const data = await res.json();

      if (data.success) {
        await fetchCVs();
        setSuccessModal("Featured CV updated successfully.");
      }
    } catch (error) {
      console.error("Feature error:", error);
    } finally {
      setLoading(false);
      setConfirmModal(null);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
          Admin Panel
        </p>

        <h1 className="mt-3 text-3xl font-bold">CV Management</h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
          Upload, replace, view, and feature one CV for the homepage download
          button.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {CV_TYPES.map((item) => {
          const cv = getCVByType(item.value);
          const selectedFile = selectedFiles[item.value];

          return (
            <div
              key={item.value}
              className={`rounded-3xl border p-6 shadow-xl shadow-black/10 ${
                cv
                  ? "border-cyan-400/30 bg-cyan-500/[0.04]"
                  : "border-slate-800 bg-slate-900/80"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white">
                    {item.label}
                  </h2>

                  <p
                    className={`mt-2 text-sm ${
                      cv ? "text-cyan-300" : "text-slate-400"
                    }`}
                  >
                    {cv ? "CV uploaded" : "No CV uploaded yet"}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cv && (
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                      Uploaded CV Available
                    </span>
                  )}

                  {cv?.isFeatured && (
                    <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                      Featured
                    </span>
                  )}
                </div>
              </div>

              {cv && (
                <div className="mt-5 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.04] px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
                    Current Uploaded CV
                  </p>

                  <p className="mt-1 break-all text-sm text-slate-300">
                    {cv.fileUrl?.split("/").pop()}
                  </p>
                </div>
              )}

              <div className="mt-6 rounded-2xl border border-slate-700/70 bg-slate-950/60 p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Upload PDF CV
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Choose a PDF file. Uploading a new file will replace the
                      previous CV.
                    </p>
                  </div>

                  <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                    PDF Only
                  </span>
                </div>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-cyan-400/30 bg-cyan-500/[0.04] px-4 py-6 text-center transition hover:border-cyan-300 hover:bg-cyan-500/[0.08]">
                  <span className="text-sm font-semibold text-cyan-300">
                    Click to choose CV file
                  </span>

                  <span className="mt-1 text-xs text-slate-500">
                    Maximum file size: 2MB
                  </span>

                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) =>
                      handleFileChange(
                        item.value,
                        e.target.files?.[0] || null
                      )
                    }
                    className="hidden"
                  />
                </label>

                <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Selected File
                  </p>

                  <p className="mt-1 break-all text-sm text-slate-300">
                    {selectedFile ? selectedFile.name : "No file selected"}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  disabled={!selectedFile || loading}
                  onClick={() =>
                    setConfirmModal({
                      type: "upload",
                      cvType: item.value,
                      title: cv ? "Replace CV?" : "Upload CV?",
                      message: cv
                        ? "This will permanently delete the previous PDF and upload the new one."
                        : "This will upload this PDF for the selected CV type.",
                    })
                  }
                  className="rounded-full bg-cyan-500 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {cv ? "Replace CV" : "Upload CV"}
                </button>

                {cv && (
                  <>
                    <a
                      href={getCVFileUrl(cv.fileUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-slate-700 px-5 py-2 text-sm font-semibold text-slate-300 transition hover:border-cyan-400 hover:text-white"
                    >
                      View CV
                    </a>

                    <button
                      type="button"
                      disabled={cv.isFeatured || loading}
                      onClick={() =>
                        setConfirmModal({
                          type: "feature",
                          cvId: cv._id,
                          title: "Set as Featured CV?",
                          message:
                            "This CV will be shown on the homepage download button.",
                        })
                      }
                      className="rounded-full border border-slate-700 px-5 py-2 text-sm font-semibold text-slate-300 transition hover:border-cyan-400 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {cv.isFeatured ? "Already Featured" : "Set Featured"}
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {confirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-950 p-6 shadow-2xl">
            <h3 className="text-xl font-bold text-white">
              {confirmModal.title}
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              {confirmModal.message}
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmModal(null)}
                className="rounded-full border border-slate-700 px-5 py-2 text-sm font-semibold text-slate-300 hover:text-white"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={loading}
                onClick={() => {
                  if (confirmModal.type === "upload") {
                    uploadCV(confirmModal.cvType);
                  }

                  if (confirmModal.type === "feature") {
                    setFeaturedCV(confirmModal.cvId);
                  }
                }}
                className="rounded-full bg-cyan-500 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400 disabled:opacity-50"
              >
                {loading ? "Processing..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}

      {successModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-sm rounded-3xl border border-slate-800 bg-slate-950 p-6 text-center shadow-2xl">
            <h3 className="text-xl font-bold text-white">Success</h3>

            <p className="mt-3 text-sm text-slate-400">
              {successModal}
            </p>

            <button
              type="button"
              onClick={() => setSuccessModal("")}
              className="mt-6 rounded-full bg-cyan-500 px-6 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
