
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

import {
  deleteEducation,
  getAllEducations,
  updateEducation,
} from "@/services/educationService";

import useEducationOrder from "./hooks/useEducationOrder";

export default function AdminEducationPage() {
  const [educations, setEducations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    education: null,
  });

  const [successModal, setSuccessModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdatingAction, setIsUpdatingAction] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const sortEducations = (items) =>
    [...items].sort((a, b) => Number(a.order) - Number(b.order));

  const loadEducations = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const res = await getAllEducations();

      if (res.success) {
        setEducations(sortEducations(res.data || []));
      } else {
        setErrorMessage(res.message || "Education load failed.");
      }
    } catch (error) {
      setErrorMessage("Could not load education records.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleOrderChange = useEducationOrder({
    educations,
    setEducations,
    isUpdatingAction,
    setIsUpdatingAction,
    setErrorMessage,
    loadEducations,
  });

  useEffect(() => {
    let isActive = true;

    const initializeEducations = async () => {
      await Promise.resolve();

      if (isActive) {
        await loadEducations();
      }
    };

    initializeEducations();

    return () => {
      isActive = false;
    };
  }, [loadEducations]);

  const handleToggleVisibility = async (education) => {
    if (isUpdatingAction) return;

    setIsUpdatingAction(true);
    setErrorMessage("");

    try {
      const res = await updateEducation(education._id, {
        isVisible: !education.isVisible,
      });

      if (res.success) {
        await loadEducations();
      } else {
        setErrorMessage(res.message || "Visibility update failed.");
      }
    } catch (error) {
      setErrorMessage("Visibility update failed. Please try again.");
    } finally {
      setIsUpdatingAction(false);
    }
  };

  const openDeleteModal = (education) => {
    setErrorMessage("");
    setDeleteModal({ isOpen: true, education });
  };

  const closeDeleteModal = () => {
    if (isDeleting) return;
    setDeleteModal({ isOpen: false, education: null });
  };

  const confirmDelete = async () => {
    if (!deleteModal.education) return;

    setIsDeleting(true);
    setErrorMessage("");

    try {
      const res = await deleteEducation(deleteModal.education._id);

      if (res.success) {
        setDeleteModal({ isOpen: false, education: null });
        await loadEducations();
        setSuccessModal(true);
      } else {
        setErrorMessage(res.message || "Education delete failed.");
        setDeleteModal({ isOpen: false, education: null });
      }
    } catch (error) {
      setErrorMessage("Education delete failed. Please try again.");
      setDeleteModal({ isOpen: false, education: null });
    } finally {
      setIsDeleting(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-950 px-3 py-6 text-white sm:px-6">
      <div className="mx-auto w-full max-w-7xl overflow-hidden">
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-400 sm:text-sm">
              Admin Panel
            </p>

            <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
              Manage Education
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              Manage academic qualifications and education details.
            </p>
          </div>

          <Link
            href="/admin/education/create"
            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            + Add New Education
          </Link>
        </div>

        {errorMessage && (
          <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {errorMessage}
          </div>
        )}

        <div className="w-full space-y-4 rounded-2xl border border-white/10 bg-slate-900/80 p-3 shadow-2xl sm:p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="text-lg font-semibold sm:text-xl">
              Education List
            </h2>

            <span className="text-sm text-slate-400">
              {educations.length} Records
            </span>
          </div>

          {isLoading ? (
            <p className="text-sm text-slate-400">
              Loading education records...
            </p>
          ) : educations.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/10 px-4 py-10 text-center">
              <p className="text-slate-300">
                No education records found.
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Add your first education record.
              </p>
            </div>
          ) : (
            educations.map((education) => (
              <div
                key={education._id}
                className="flex w-full min-w-0 flex-col gap-4 rounded-xl border border-white/10 bg-slate-800/80 p-3 sm:p-4 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-slate-700">
                    {education.institutionLogo ? (
                      <img
                        src={education.institutionLogo}
                        alt={`${education.institution} logo`}
                        className="h-full w-full object-contain p-1"
                      />
                    ) : (
                      <span className="text-xl font-bold text-slate-400">
                        {education.institution?.charAt(0) || "E"}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="break-words text-base font-semibold sm:text-lg">
                        {education.degree}
                      </h3>

                      {!education.isVisible && (
                        <span className="rounded-full bg-red-600/20 px-3 py-1 text-xs text-red-300">
                          Hidden
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-sm font-medium text-blue-300">
                      {education.institution}
                    </p>

                    {education.department && (
                      <p className="mt-1 text-xs text-slate-400">
                        {education.department}
                      </p>
                    )}

                    <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-400">
                      <span>
                        {formatDate(education.startDate)} —{" "}
                        {education.currentlyStudying
                          ? "Present"
                          : formatDate(education.endDate) || "Not specified"}
                      </span>

                      {education.currentlyStudying && (
                        <span className="text-green-400">
                          Currently Studying
                        </span>
                      )}

                      <span>
                        {education.projects?.length || 0} Projects
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
                  <select
                    value={education.order}
                    onChange={(e) =>
                      handleOrderChange(education, e.target.value)
                    }
                    disabled={isUpdatingAction}
                    aria-label={`Display order for ${education.degree}`}
                    className="h-10 rounded-lg border border-white/10 bg-slate-700 px-3 text-sm text-white outline-none sm:w-20"
                  >
                    {educations.map((_, index) => (
                      <option key={index + 1} value={index + 1}>
                        {index + 1}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => handleToggleVisibility(education)}
                    disabled={isUpdatingAction}
                    className={`h-10 rounded-lg px-3 text-xs font-semibold sm:text-sm ${
                      education.isVisible
                        ? "bg-green-600"
                        : "bg-red-600"
                    }`}
                  >
                    {education.isVisible ? "Visible" : "Hidden"}
                  </button>

                  <Link
                    href={`/admin/education/edit/${education._id}`}
                    className="flex h-10 items-center justify-center rounded-lg bg-yellow-500 px-3 text-xs font-semibold text-black hover:bg-yellow-600 sm:text-sm"
                  >
                    Edit
                  </Link>

                  <button
                    type="button"
                    onClick={() => openDeleteModal(education)}
                    disabled={isUpdatingAction}
                    className="h-10 rounded-lg bg-red-600 px-3 text-xs font-semibold text-white hover:bg-red-700 sm:text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {deleteModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-5 shadow-xl sm:p-6">
            <h2 className="text-xl font-semibold text-white">
              Delete Education
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Are you sure you want to delete{" "}
              <span className="font-medium text-white">
                {deleteModal.education?.degree}
              </span>
              ?
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:justify-end">
              <button
                type="button"
                onClick={closeDeleteModal}
                disabled={isDeleting}
                className="rounded-lg bg-gray-700 px-4 py-2 text-sm text-white hover:bg-gray-600 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                disabled={isDeleting}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {isDeleting ? "Deleting..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}

      {successModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-5 shadow-xl sm:p-6">
            <h2 className="text-xl font-semibold text-white">
              Education Deleted
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Education has been deleted successfully.
            </p>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSuccessModal(false)}
                className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
