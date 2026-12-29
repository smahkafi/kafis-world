
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  createEducation,
  getAllEducations,
  uploadEducationLogo,
} from "@/services/educationService";

import EducationForm from "../components/EducationForm";

export default function CreateEducationPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    degree: "",
    institution: "",
    institutionLogo: "",
    department: "",
    startDate: "",
    endDate: "",
    currentlyStudying: false,
    description: "",
    achievements: "",
    projects: [],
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
      ...(name === "currentlyStudying" && checked
        ? { endDate: "" }
        : {}),
    }));

    setErrorMessage("");
  };

  const handleProjectsChange = (projects) => {
    setFormData((prev) => ({
      ...prev,
      projects,
    }));

    setErrorMessage("");
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setErrorMessage("Only JPG, PNG and WEBP images are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 150 * 1024) {
      setErrorMessage("Institution logo must be 150 KB or smaller.");
      e.target.value = "";
      return;
    }

    setUploading(true);
    setErrorMessage("");

    try {
      const result = await uploadEducationLogo(file);

      if (!result.success || !result.data?.path) {
        setErrorMessage(result.message || "Logo upload failed.");
        return;
      }

      setFormData((prev) => ({
        ...prev,
        institutionLogo: result.data.path,
      }));

      setPreview(result.data.fullUrl || result.data.path);
    } catch (error) {
      setErrorMessage("Logo upload failed. Please try again.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const parseList = (value) =>
    value
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

  const openConfirmModal = (e) => {
    e.preventDefault();

    if (!formData.degree.trim()) {
      setErrorMessage("Degree / Qualification is required.");
      return;
    }

    if (!formData.institution.trim()) {
      setErrorMessage("Institution name is required.");
      return;
    }

    if (!formData.startDate) {
      setErrorMessage("Start date is required.");
      return;
    }

    if (
      !formData.currentlyStudying &&
      formData.endDate &&
      new Date(formData.endDate) < new Date(formData.startDate)
    ) {
      setErrorMessage("End date cannot be earlier than start date.");
      return;
    }

    const invalidProject = formData.projects.some(
      (project) => !project.name.trim()
    );

    if (invalidProject) {
      setErrorMessage("Please enter a name for every academic project.");
      return;
    }

    setErrorMessage("");
    setConfirmModal(true);
  };

  const confirmCreateEducation = async () => {
    setIsCreating(true);
    setErrorMessage("");

    try {
      const existingRes = await getAllEducations();

      if (!existingRes.success) {
        setErrorMessage(
          existingRes.message || "Could not load existing education records."
        );
        setConfirmModal(false);
        return;
      }

      const payload = {
        ...formData,
        endDate: formData.currentlyStudying
          ? null
          : formData.endDate || null,
        achievements: parseList(formData.achievements),
        projects: formData.projects.map((project) => ({
          ...project,
          technologies: Array.isArray(project.technologies)
            ? project.technologies
            : [],
        })),
        order: (existingRes.data?.length || 0) + 1,
      };

      const res = await createEducation(payload);

      if (res.success) {
        setConfirmModal(false);
        setSuccessModal(true);
      } else {
        setErrorMessage(res.message || "Education create failed.");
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
    router.push("/admin/education");
  };

  return (
    <>
      <EducationForm
        formData={formData}
        onChange={handleInputChange}
        preview={preview}
        uploading={uploading}
        onLogoUpload={handleLogoUpload}
        onProjectsChange={handleProjectsChange}
        isCreating={isCreating}
        onCancel={() => router.push("/admin/education")}
        onSubmit={openConfirmModal}
        errorMessage={errorMessage}
      />

      {confirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-gray-700 bg-[#111B2E] p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-white">
              Confirm Education
            </h2>

            <p className="mt-3 text-sm text-gray-400">
              Are you sure you want to save this education record?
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
                onClick={confirmCreateEducation}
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
              Education Added Successfully!
            </h2>

            <p className="mt-3 text-sm text-gray-400">
              Your education record has been saved.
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
