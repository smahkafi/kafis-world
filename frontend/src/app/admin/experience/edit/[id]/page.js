
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  getAllExperiences,
  updateExperience,
  uploadExperienceLogo,
} from "@/services/experienceService";
import ExperienceForm from "../../components/ExperienceForm";

const initialFormData = {
  companyName: "",
  designation: "",
  employmentType: "Full-time",
  startDate: "",
  endDate: "",
  currentlyWorking: false,
  companyLogo: "",
  location: "",
  description: "",
  responsibilities: "",
  achievements: "",
  technologies: "",
  isVisible: true,
};

const formatDateInput = (date) => {
  if (!date) return "";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "";

  const year = parsedDate.getFullYear();
  const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
  const day = String(parsedDate.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export default function EditExperiencePage() {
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
    const loadExperience = async () => {
      try {
        const res = await getAllExperiences();

        if (!res.success) {
          setErrorMessage(
            res.message || "Could not load experience details."
          );
          return;
        }

        const experience = res.data?.find(
          (item) => item._id === id
        );

        if (!experience) {
          setErrorMessage("Experience not found.");
          return;
        }

        setFormData({
          companyName: experience.companyName || "",
          designation: experience.designation || "",
          employmentType: experience.employmentType || "Full-time",
          startDate: formatDateInput(experience.startDate),
          endDate: formatDateInput(experience.endDate),
          currentlyWorking: experience.currentlyWorking || false,
          companyLogo: experience.companyLogo || "",
          location: experience.location || "",
          description: experience.description || "",
          responsibilities: Array.isArray(experience.responsibilities)
            ? experience.responsibilities.join("\n")
            : "",
          achievements: Array.isArray(experience.achievements)
            ? experience.achievements.join("\n")
            : "",
          technologies: Array.isArray(experience.technologies)
            ? experience.technologies.join(", ")
            : "",
          isVisible: experience.isVisible ?? true,
        });

        setPreview(experience.companyLogo || "");
      } catch (error) {
        setErrorMessage("Failed to load experience details.");
      } finally {
        setLoading(false);
      }
    };

    if (id) loadExperience();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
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
      setErrorMessage("Company logo must be 150 KB or smaller.");
      e.target.value = "";
      return;
    }

    setUploading(true);
    setErrorMessage("");

    try {
      const result = await uploadExperienceLogo(file);

      if (!result.success || !result.data?.path) {
        setErrorMessage(result.message || "Logo upload failed.");
        return;
      }

      setFormData((prev) => ({
        ...prev,
        companyLogo: result.data.path,
      }));

      setPreview(result.data.fullUrl || result.data.path);
    } catch (error) {
      setErrorMessage("Logo upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const parseList = (value) =>
    value
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

  const openConfirmModal = (e) => {
    e.preventDefault();

    if (!formData.companyName.trim()) {
      setErrorMessage("Company name is required.");
      return;
    }

    if (!formData.designation.trim()) {
      setErrorMessage("Designation is required.");
      return;
    }

    if (!formData.startDate) {
      setErrorMessage("Start date is required.");
      return;
    }

    if (
      !formData.currentlyWorking &&
      formData.endDate &&
      new Date(formData.endDate) < new Date(formData.startDate)
    ) {
      setErrorMessage("End date cannot be earlier than start date.");
      return;
    }

    setErrorMessage("");
    setConfirmModal(true);
  };

  const confirmUpdateExperience = async () => {
    setIsCreating(true);
    setErrorMessage("");

    try {
      const payload = {
        ...formData,
        endDate: formData.currentlyWorking
          ? null
          : formData.endDate || null,
        responsibilities: parseList(formData.responsibilities),
        achievements: parseList(formData.achievements),
        technologies: formData.technologies
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      };

      const res = await updateExperience(id, payload);

      if (res.success) {
        setConfirmModal(false);
        setSuccessModal(true);
      } else {
        setErrorMessage(res.message || "Experience update failed.");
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
        Loading experience...
      </div>
    );
  }

  if (errorMessage && !formData.companyName) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#0B1120] p-6 text-white">
        <p className="text-red-400">{errorMessage}</p>
        <button
          onClick={() => router.push("/admin/experience")}
          className="rounded-lg bg-cyan-500 px-5 py-2 font-semibold text-[#07111F]"
        >
          Back to Experience
        </button>
      </div>
    );
  }

  return (
    <>
      <ExperienceForm
        formData={formData}
        onChange={handleInputChange}
        preview={preview}
        uploading={uploading}
        onLogoUpload={handleLogoUpload}
        isCreating={isCreating}
        onCancel={() => router.push("/admin/experience")}
        onSubmit={openConfirmModal}
        errorMessage={errorMessage}
        title="Edit Experience"
        submitLabel="Update Experience"
      />

      {confirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-gray-700 bg-[#111B2E] p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-white">
              Confirm Update
            </h2>

            <p className="mt-3 text-sm text-gray-400">
              Are you sure you want to update this professional experience?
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
                onClick={confirmUpdateExperience}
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
              Experience Updated Successfully!
            </h2>

            <p className="mt-3 text-sm text-gray-400">
              Your professional experience has been updated.
            </p>

            <button
              type="button"
              onClick={() => router.push("/admin/experience")}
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
