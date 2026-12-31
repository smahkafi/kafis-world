
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

import {
  deleteCertification,
  getAllCertifications,
  updateCertification,
} from "@/services/certificationService";

import useCertificationOrder from "./hooks/useCertificationOrder";

export default function AdminCertificationsPage() {
  const [certifications, setCertifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    certification: null,
  });

  const [successModal, setSuccessModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdatingAction, setIsUpdatingAction] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const sortCertifications = (items) =>
    [...items].sort(
      (a, b) => Number(a.order) - Number(b.order)
    );

  const loadCertifications = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const res = await getAllCertifications();

      if (res.success) {
        setCertifications(
          sortCertifications(res.data || [])
        );
      } else {
        setErrorMessage(
          res.message || "Certification load failed."
        );
      }
    } catch (error) {
      setErrorMessage(
        "Could not load certification records."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleOrderChange = useCertificationOrder({
    certifications,
    setCertifications,
    isUpdatingAction,
    setIsUpdatingAction,
    setErrorMessage,
    loadCertifications,
  });

  useEffect(() => {
    let isActive = true;

    const initializeCertifications = async () => {
      await Promise.resolve();

      if (isActive) {
        await loadCertifications();
      }
    };

    initializeCertifications();

    return () => {
      isActive = false;
    };
  }, [loadCertifications]);

  const handleToggleVisibility = async (certification) => {
    if (isUpdatingAction) return;

    setIsUpdatingAction(true);
    setErrorMessage("");

    try {
      const res = await updateCertification(certification._id, {
        isVisible: !certification.isVisible,
      });

      if (res.success) {
        await loadCertifications();
      } else {
        setErrorMessage(
          res.message || "Visibility update failed."
        );
      }
    } catch (error) {
      setErrorMessage(
        "Visibility update failed. Please try again."
      );
    } finally {
      setIsUpdatingAction(false);
    }
  };

  const openDeleteModal = (certification) => {
    setErrorMessage("");
    setDeleteModal({
      isOpen: true,
      certification,
    });
  };

  const closeDeleteModal = () => {
    if (isDeleting) return;

    setDeleteModal({
      isOpen: false,
      certification: null,
    });
  };

  const confirmDelete = async () => {
    if (!deleteModal.certification) return;

    setIsDeleting(true);
    setErrorMessage("");

    try {
      const res = await deleteCertification(
        deleteModal.certification._id
      );

      if (res.success) {
        setDeleteModal({
          isOpen: false,
          certification: null,
        });

        await loadCertifications();
        setSuccessModal(true);
      } else {
        setErrorMessage(
          res.message || "Certification delete failed."
        );

        setDeleteModal({
          isOpen: false,
          certification: null,
        });
      }
    } catch (error) {
      setErrorMessage(
        "Certification delete failed. Please try again."
      );

      setDeleteModal({
        isOpen: false,
        certification: null,
      });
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
              Manage Certifications
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              Manage courses, certifications and professional learning.
            </p>
          </div>

          <Link
            href="/admin/certifications/create"
            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            + Add New Certification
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
              Certifications List
            </h2>

            <span className="text-sm text-slate-400">
              {certifications.length} Records
            </span>
          </div>

          {isLoading ? (
            <p className="text-sm text-slate-400">
              Loading certification records...
            </p>
          ) : certifications.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/10 px-4 py-10 text-center">
              <p className="text-slate-300">
                No certification records found.
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Add your first certification or course.
              </p>
            </div>
          ) : (
            certifications.map((certification) => (
              <div
                key={certification._id}
                className="flex w-full min-w-0 flex-col gap-4 rounded-xl border border-white/10 bg-slate-800/80 p-3 sm:p-4 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-slate-700">
                    {certification.certificateFile ? (
                      <img
                        src={certification.certificateFile}
                        alt={`${certification.courseName} certificate`}
                        className="h-full w-full object-contain p-1"
                      />
                    ) : (
                      <span className="text-xl font-bold text-slate-400">
                        {certification.courseName?.charAt(0) || "C"}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="break-words text-base font-semibold sm:text-lg">
                        {certification.courseName}
                      </h3>

                      {!certification.isVisible && (
                        <span className="rounded-full bg-red-600/20 px-3 py-1 text-xs text-red-300">
                          Hidden
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-sm font-medium text-blue-300">
                      {certification.provider}
                    </p>

                    {certification.category && (
                      <p className="mt-1 text-xs text-slate-400">
                        {certification.category}
                      </p>
                    )}

                    <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-400">
                      <span>
                        {formatDate(certification.startDate) ||
                          "Not specified"}
                        {" — "}
                        {certification.status === "Ongoing"
                          ? "Present"
                          : formatDate(certification.completionDate) ||
                            "Not specified"}
                      </span>

                      <span
                        className={
                          certification.status === "Completed"
                            ? "text-green-400"
                            : "text-yellow-400"
                        }
                      >
                        {certification.status}
                      </span>

                      {certification.credentialId && (
                        <span>
                          Credential: {certification.credentialId}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
                  <select
                    value={certification.order}
                    onChange={(e) =>
                      handleOrderChange(certification, e.target.value)
                    }
                    disabled={isUpdatingAction}
                    aria-label={`Display order for ${certification.courseName}`}
                    className="h-10 rounded-lg border border-white/10 bg-slate-700 px-3 text-sm text-white outline-none sm:w-20"
                  >
                    {certifications.map((_, index) => (
                      <option key={index + 1} value={index + 1}>
                        {index + 1}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() =>
                      handleToggleVisibility(certification)
                    }
                    disabled={isUpdatingAction}
                    className={`h-10 rounded-lg px-3 text-xs font-semibold sm:text-sm ${
                      certification.isVisible
                        ? "bg-green-600"
                        : "bg-red-600"
                    }`}
                  >
                    {certification.isVisible ? "Visible" : "Hidden"}
                  </button>

                  <Link
                    href={`/admin/certifications/edit/${certification._id}`}
                    className="flex h-10 items-center justify-center rounded-lg bg-yellow-500 px-3 text-xs font-semibold text-black hover:bg-yellow-600 sm:text-sm"
                  >
                    Edit
                  </Link>

                  <button
                    type="button"
                    onClick={() => openDeleteModal(certification)}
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
              Delete Certification
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Are you sure you want to delete{" "}
              <span className="font-medium text-white">
                {deleteModal.certification?.courseName}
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
              Certification Deleted
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Certification has been deleted successfully.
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
