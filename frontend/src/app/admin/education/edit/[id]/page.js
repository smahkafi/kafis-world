
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import {
  getAllEducations,
  updateEducation,
  uploadEducationLogo,
} from "@/services/educationService";

import EducationForm from "../../components/EducationForm";

const initialFormData = {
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
};

const formatDateInput = (date) => {
  if (!date) return "";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "";

  return parsedDate.toISOString().slice(0, 10);
};

export default function EditEducationPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const [formData, setFormData] = useState(initialFormData);
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(true);
  const [confirmModal, setConfirmModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const loadEducation = async () => {
      try {
        const res = await getAllEducations();

        if (!res.success) {
          setErrorMessage(
            res.message || "Could not load education details."
          );
          return;
        }

        const education = res.data?.find(
          (item) => item._id === id
        );

        if (!education) {
          setErrorMessage("Education not found.");
          return;
        }

        setFormData({
          degree: education.degree || "",
          institution: education.institution || "",
          institutionLogo: education.institutionLogo || "",
          department: education.department || "",
          startDate: formatDateInput(education.startDate),
          endDate: formatDateInput(education.endDate),
          currentlyStudying: education.currentlyStudying || false,
          description: education.description || "",
          achievements: Array.isArray(education.achievements)
            ? education.achievements.join("\n")
            : "",
          projects: Array.isArray(education.projects)
            ? education.projects.map((project) => ({
                name: project.name || "",
                projectType: project.projectType || "Academic",
                description: project.description || "",
                technologies: Array.isArray(project.technologies)
                  ? project.technologies
                  : [],
                liveUrl: project.liveUrl || "",
                githubUrl: project.githubUrl || "",
                projectImage: project.projectImage || "",
              }))
            : [],
          isVisible: education.isVisible ?? true,
        });

        setPreview(education.institutionLogo || "");
      } catch (error) {
        setErrorMessage("Failed to load education details.");
      } finally {
        setLoading(false);
      }
    };

    if (id) loadEducation();
  }, [id]);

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

  const confirmUpdateEducation = async () => {
    setIsCreating(true);
    setErrorMessage("");

    try {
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
      };

      const res = await updateEducation(id, payload);

      if (res.success) {
        setConfirmModal(false);
        setSuccessModal(true);
      } else {
        setErrorMessage(res.message || "Education update failed.");
        setConfirmModal(false);
      }
    } catch (error) {
      setErrorMessage("Something went wrong. Please try again.");
      setConfirmModal(false);
    } finally {
      setIsCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B1120] text-cyan-400">
        Loading education...
      </div>
    );
  }

  if (errorMessage && !formData.degree) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#0B1120] p-6 text-white">
        <p className="text-red-400">{errorMessage}</p>

        <button
          type="button"
          onClick={() => router.push("/admin/education")}
          className="rounded-lg bg-cyan-500 px-5 py-2 font-semibold text-[#07111F]"
        >
          Back to Education
        </button>
      </div>
    );
  }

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
        title="Edit Education"
        submitLabel="Update Education"
      />

      {confirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-gray-700 bg-[#111B2E] p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-white">
              Confirm Update
            </h2>

            <p className="mt-3 text-sm text-gray-400">
              Are you sure you want to update this education record?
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
                onClick={confirmUpdateEducation}
                disabled={isCreating}
                className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-[#07111F] hover:bg-cyan-400 disabled:opacity-50"
              >
                {isCreating ? "Updating..." : "Confirm & Update"}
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
              Education Updated Successfully!
            </h2>

            <p className="mt-3 text-sm text-gray-400">
              Your education record has been updated.
            </p>

            <button
              type="button"
              onClick={() => router.push("/admin/education")}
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
