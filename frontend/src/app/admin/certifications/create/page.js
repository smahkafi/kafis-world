
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  createCertification,
  getAllCertifications,
  uploadCertificateImage,
} from "@/services/certificationService";

import CertificationForm from "../components/CertificationForm";

export default function CreateCertificationPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    courseName: "",
    provider: "",
    instructor: "",
    category: "",
    startDate: "",
    completionDate: "",
    status: "Completed",
    certificateFile: "",
    credentialId: "",
    verificationUrl: "",
    skills: "",
    description: "",
    isVisible: true,
  });

  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [confirmModal, setConfirmModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
      ...(name === "status" && value === "Ongoing"
        ? { completionDate: "" }
        : {}),
    }));

    setErrorMessage("");
  };

  const handleCertificateUpload = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setErrorMessage("Only JPG, PNG and WEBP images are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
  setErrorMessage("Certificate image must be 2 MB or smaller.");
  e.target.value = "";
  return;
}

    setUploading(true);
    setErrorMessage("");

    try {
      const result = await uploadCertificateImage(file);

      if (!result.success || !result.data?.path) {
        setErrorMessage(result.message || "Certificate upload failed.");
        return;
      }

      setFormData((prev) => ({
        ...prev,
        certificateFile: result.data.path,
      }));

      setPreview(result.data.fullUrl || result.data.path);
    } catch (error) {
      setErrorMessage("Certificate upload failed. Please try again.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const parseSkills = (value) =>
    value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

  const openConfirmModal = (e) => {
    e.preventDefault();

    if (!formData.courseName.trim()) {
      setErrorMessage("Course / Certification name is required.");
      return;
    }

    if (!formData.provider.trim()) {
      setErrorMessage("Platform / Provider is required.");
      return;
    }

    if (
      formData.status === "Completed" &&
      formData.startDate &&
      formData.completionDate &&
      new Date(formData.completionDate) <
        new Date(formData.startDate)
    ) {
      setErrorMessage(
        "Completion date cannot be earlier than start date."
      );
      return;
    }

    setErrorMessage("");
    setConfirmModal(true);
  };

  const confirmCreateCertification = async () => {
    setIsCreating(true);
    setErrorMessage("");

    try {
      const existingRes = await getAllCertifications();

      if (!existingRes.success) {
        setErrorMessage(
          existingRes.message ||
            "Could not load existing certification records."
        );
        setConfirmModal(false);
        return;
      }

      const payload = {
        ...formData,
        startDate: formData.startDate || null,
        completionDate:
          formData.status === "Ongoing"
            ? null
            : formData.completionDate || null,
        skills: parseSkills(formData.skills),
        order: (existingRes.data?.length || 0) + 1,
      };

      const res = await createCertification(payload);

      if (res.success) {
        setConfirmModal(false);
        setSuccessModal(true);
      } else {
        setErrorMessage(
          res.message || "Certification create failed."
        );
        setConfirmModal(false);
      }
    } catch (error) {
      setErrorMessage("Something went wrong. Please try again.");
      setConfirmModal(false);
    } finally {
      setIsCreating(false);
    }
  };

  const handleSuccessOk = () => {
    router.push("/admin/certifications");
  };

  return (
    <>
      <CertificationForm
        formData={formData}
        onChange={handleInputChange}
        preview={preview}
        uploading={uploading}
        onCertificateUpload={handleCertificateUpload}
        isCreating={isCreating}
        onCancel={() => router.push("/admin/certifications")}
        onSubmit={openConfirmModal}
        errorMessage={errorMessage}
      />

      {confirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-gray-700 bg-[#111B2E] p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-white">
              Confirm Certification
            </h2>

            <p className="mt-3 text-sm text-gray-400">
              Are you sure you want to save this certification record?
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmModal(false)}
                disabled={isCreating}
                className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmCreateCertification}
                disabled={isCreating}
                className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-[#07111F] hover:bg-cyan-400 disabled:opacity-50"
              >
                {isCreating ? "Saving..." : "Confirm & Save"}
              </button>
            </div>
          </div>
        </div>
      )}

      {successModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-gray-700 bg-[#111B2E] p-6 text-center shadow-2xl">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-500/10 text-2xl text-green-400">
              ✓
            </div>

            <h2 className="text-xl font-bold text-white">
              Certification Added Successfully!
            </h2>

            <p className="mt-3 text-sm text-gray-400">
              Your certification record has been saved.
            </p>

            <button
              type="button"
              onClick={handleSuccessOk}
              className="mt-6 rounded-lg bg-cyan-500 px-6 py-2.5 text-sm font-semibold text-[#07111F] hover:bg-cyan-400"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
}
