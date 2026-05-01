"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  deleteBlog,
  getAllBlogs,
  updateBlog,
} from "@/services/blogService";

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, item: null });
  const [successModal, setSuccessModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdatingAction, setIsUpdatingAction] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const sortItems = (items) => {
    return [...items].sort((a, b) => Number(a.order) - Number(b.order));
  };

  const loadData = async () => {
    setIsLoading(true);
    setErrorMessage("");

    const res = await getAllBlogs();

    if (res.success) {
      setBlogs(sortItems(res.data));
    } else {
      setErrorMessage(res.message || "Blogs load failed.");
    }

    setIsLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleToggleVisibility = async (item) => {
    if (isUpdatingAction) return;

    setIsUpdatingAction(true);
    setErrorMessage("");

    const res = await updateBlog(item._id, {
      isVisible: !item.isVisible,
    });

    if (res.success) {
      await loadData();
    } else {
      setErrorMessage(res.message || "Visibility update failed.");
    }

    setIsUpdatingAction(false);
  };

  const handleToggleFeatured = async (item) => {
    if (isUpdatingAction) return;

    setIsUpdatingAction(true);
    setErrorMessage("");

    const res = await updateBlog(item._id, {
      featured: !item.featured,
    });

    if (res.success) {
      await loadData();
    } else {
      setErrorMessage(res.message || "Featured update failed.");
    }

    setIsUpdatingAction(false);
  };

  const openDeleteModal = (item) => {
    setErrorMessage("");
    setDeleteModal({ isOpen: true, item });
  };

  const closeDeleteModal = () => {
    if (isDeleting) return;
    setDeleteModal({ isOpen: false, item: null });
  };

  const confirmDelete = async () => {
    if (!deleteModal.item) return;

    setIsDeleting(true);
    setErrorMessage("");

    const res = await deleteBlog(deleteModal.item._id);

    if (res.success) {
      await loadData();
      setDeleteModal({ isOpen: false, item: null });
      setSuccessModal(true);
    } else {
      setErrorMessage(res.message || "Delete failed.");
      setDeleteModal({ isOpen: false, item: null });
    }

    setIsDeleting(false);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-950 px-3 py-6 text-white sm:px-6">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-blue-400">
              Admin Panel
            </p>
            <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
              Manage Blogs
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Create, edit, feature, hide, and manage your blog posts.
            </p>
          </div>

          <Link
            href="/admin/blogs/create"
            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
          >
            + Add Blog
          </Link>
        </div>

        {errorMessage && (
          <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {errorMessage}
          </div>
        )}

        <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 shadow-2xl shadow-black/20 sm:p-6">
          {isLoading ? (
            <p className="text-sm text-slate-400">Loading blogs...</p>
          ) : blogs.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/10 bg-slate-950 p-8 text-center">
              <p className="text-sm text-slate-400">No blogs found.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {blogs.map((item) => (
                <div
                  key={item._id}
                  className="rounded-2xl border border-white/10 bg-slate-950/80 p-4 transition hover:border-blue-500/40 hover:bg-slate-900 sm:p-5"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="min-w-0">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-300">
                          {item.category || "Uncategorized"}
                        </span>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            item.isVisible
                              ? "bg-green-500/10 text-green-300"
                              : "bg-slate-700 text-slate-300"
                          }`}
                        >
                          {item.isVisible ? "Visible" : "Hidden"}
                        </span>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            item.featured
                              ? "bg-cyan-500/10 text-cyan-300"
                              : "bg-slate-700 text-slate-300"
                          }`}
                        >
                          {item.featured ? "Featured" : "Not Featured"}
                        </span>
                      </div>

                      <h2 className="break-words text-lg font-bold text-white">
                        {item.title}
                      </h2>

                      {item.excerpt && (
                        <p className="mt-2 line-clamp-2 max-w-3xl text-sm leading-6 text-slate-400">
                          {item.excerpt}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => handleToggleVisibility(item)}
                        disabled={isUpdatingAction}
                        className="inline-flex min-w-[105px] items-center justify-center rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-green-600/20 transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {item.isVisible ? "Visible" : "Hidden"}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleFeatured(item)}
                        disabled={isUpdatingAction}
                        className="inline-flex min-w-[135px] items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {item.featured ? "Featured" : "Not Featured"}
                      </button>

                      <Link
                        href={`/blog/${item.slug}`}
                        target="_blank"
                        className="inline-flex min-w-[90px] items-center justify-center rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/20 transition hover:bg-purple-700"
                      >
                        View
                      </Link>

                      <Link
                        href={`/admin/blogs/edit/${item._id}`}
                        className="inline-flex min-w-[90px] items-center justify-center rounded-xl bg-yellow-500 px-5 py-3 text-sm font-semibold text-black shadow-lg shadow-yellow-500/20 transition hover:bg-yellow-400"
                      >
                        Edit
                      </Link>

                      <button
                        type="button"
                        onClick={() => openDeleteModal(item)}
                        className="inline-flex min-w-[90px] items-center justify-center rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/20 transition hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* DELETE MODAL */}
      {deleteModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-xl">
            <h2 className="text-xl font-semibold text-white">Delete Blog</h2>

            <p className="mt-3 text-sm text-slate-400">
              Are you sure you want to delete{" "}
              <span className="text-white font-medium">
                {deleteModal.item?.title}
              </span>
              ?
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={closeDeleteModal}
                className="rounded-lg bg-gray-700 px-4 py-2 text-sm text-white"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white"
              >
                {isDeleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUCCESS MODAL */}
      {successModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-xl">
            <h2 className="text-xl font-semibold text-white">Blog Deleted</h2>

            <p className="mt-3 text-sm text-slate-400">
              Blog has been deleted successfully.
            </p>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSuccessModal(false)}
                className="rounded-lg bg-blue-600 px-5 py-2 text-sm text-white"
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