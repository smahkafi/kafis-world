
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  deleteBlog,
  getAllBlogs,
  updateBlog,
  updateBlogOrder,
} from "@/services/blogService";

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    item: null,
  });
  const [successModal, setSuccessModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdatingAction, setIsUpdatingAction] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const sortItems = (items) => {
    return [...items].sort(
      (a, b) => Number(a.order) - Number(b.order)
    );
  };

  const loadData = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const res = await getAllBlogs();

      if (res.success) {
        setBlogs(sortItems(res.data));
      } else {
        setErrorMessage(res.message || "Blogs load failed.");
      }
    } catch (error) {
      setErrorMessage(
        error.message || "Something went wrong while loading blogs."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
  let isActive = true;

  const initializeBlogs = async () => {
    await Promise.resolve();

    if (isActive) {
      await loadData();
    }
  };

  initializeBlogs();

  return () => {
    isActive = false;
  };
}, [loadData]);

  const handleToggleVisibility = async (item) => {
    if (isUpdatingAction) return;

    setIsUpdatingAction(true);
    setErrorMessage("");

    try {
      const res = await updateBlog(item._id, {
        isVisible: !item.isVisible,
      });

      if (res.success) {
        await loadData();
      } else {
        setErrorMessage(res.message || "Visibility update failed.");
      }
    } catch (error) {
      setErrorMessage(
        error.message || "Visibility update failed."
      );
    } finally {
      setIsUpdatingAction(false);
    }
  };

  const handleToggleFeatured = async (item) => {
    if (isUpdatingAction) return;

    setIsUpdatingAction(true);
    setErrorMessage("");

    try {
      const res = await updateBlog(item._id, {
        featured: !item.featured,
      });

      if (res.success) {
        await loadData();
      } else {
        setErrorMessage(res.message || "Featured update failed.");
      }
    } catch (error) {
      setErrorMessage(
        error.message || "Featured update failed."
      );
    } finally {
      setIsUpdatingAction(false);
    }
  };

  const handleOrderChange = async (item, value) => {
    if (isUpdatingAction) return;

    setIsUpdatingAction(true);
    setErrorMessage("");

    try {
      const totalBlogs = blogs.length;
      let newOrder = Number(value);

      if (!newOrder || newOrder < 1) newOrder = 1;
      if (newOrder > totalBlogs) newOrder = totalBlogs;

      const res = await updateBlogOrder(item._id, newOrder);

      if (res.success) {
        setBlogs(sortItems(res.data));
      } else {
        setErrorMessage(res.message || "Blog order update failed.");
      }
    } catch (error) {
      setErrorMessage(
        error.message || "Blog order update failed."
      );
    } finally {
      setIsUpdatingAction(false);
    }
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

    try {
      const res = await deleteBlog(deleteModal.item._id);

      if (res.success) {
        await loadData();
        setDeleteModal({ isOpen: false, item: null });
        setSuccessModal(true);
      } else {
        setErrorMessage(res.message || "Delete failed.");
        setDeleteModal({ isOpen: false, item: null });
      }
    } catch (error) {
      setErrorMessage(error.message || "Delete failed.");
      setDeleteModal({ isOpen: false, item: null });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-950 px-3 py-6 text-white sm:px-6">
      <div className="mx-auto w-full max-w-7xl overflow-hidden">
        <div className="mb-6 flex w-full flex-col gap-4 sm:mb-8 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-400 sm:text-sm sm:tracking-[0.3em]">
              Admin Panel
            </p>

            <h1 className="mt-2 break-words text-2xl font-bold sm:text-3xl">
              Manage Blogs
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
              Create, edit, feature, hide, and manage your blog posts.
            </p>
          </div>

          <Link
            href="/admin/blogs/create"
            className="inline-flex w-full max-w-full items-center justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 sm:w-fit sm:px-5"
          >
            + Add Blog
          </Link>
        </div>

        {errorMessage && (
          <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {errorMessage}
          </div>
        )}

        <div className="w-full space-y-4 rounded-2xl border border-white/10 bg-slate-900/80 p-3 shadow-2xl shadow-black/20 sm:p-6">
          <div className="border-b border-white/10 pb-4">
            <h2 className="text-lg font-semibold sm:text-xl">
              Blog List
            </h2>
          </div>

          {isLoading ? (
            <p className="text-sm text-slate-400">
              Loading blogs...
            </p>
          ) : blogs.length === 0 ? (
            <p className="text-sm text-slate-400">
              No blogs found.
            </p>
          ) : (
            blogs.map((item) => (
              <div
                key={item._id}
                className="flex w-full min-w-0 flex-col gap-4 rounded-xl border border-white/10 bg-slate-800/80 p-3 sm:p-4 md:flex-row md:items-center md:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    <h2 className="max-w-full break-words text-base font-semibold leading-6 sm:text-lg">
                      {item.title}
                    </h2>

                    {item.category && (
                      <span className="rounded-full bg-slate-700 px-3 py-1 text-xs text-slate-300">
                        {item.category}
                      </span>
                    )}

                    {item.featured && (
                      <span className="rounded-full bg-blue-600/20 px-3 py-1 text-xs text-blue-300">
                        Featured
                      </span>
                    )}

                    {!item.isVisible && (
                      <span className="rounded-full bg-red-600/20 px-3 py-1 text-xs text-red-300">
                        Hidden
                      </span>
                    )}
                  </div>

                  {item.excerpt && (
                    <p className="mt-2 line-clamp-3 max-w-full break-words text-sm leading-6 text-slate-400">
                      {item.excerpt}
                    </p>
                  )}
                </div>

                <div className="grid w-full min-w-0 grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:justify-end sm:gap-3">
                  <select
                    value={item.order}
                    onChange={(e) =>
                      handleOrderChange(item, e.target.value)
                    }
                    disabled={isUpdatingAction}
                    className="h-10 min-w-0 rounded-lg border border-white/10 bg-slate-700 px-3 text-sm text-white outline-none sm:w-20"
                  >
                    {blogs.map((_, index) => (
                      <option key={index + 1} value={index + 1}>
                        {index + 1}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => handleToggleVisibility(item)}
                    disabled={isUpdatingAction}
                    className={`h-10 min-w-0 rounded-lg px-2 text-xs font-semibold text-white sm:px-4 sm:text-sm ${
                      item.isVisible ? "bg-green-600" : "bg-red-600"
                    }`}
                  >
                    {item.isVisible ? "Visible" : "Hidden"}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleFeatured(item)}
                    disabled={isUpdatingAction}
                    className={`h-10 min-w-0 rounded-lg px-2 text-xs font-semibold text-white sm:px-4 sm:text-sm ${
                      item.featured ? "bg-blue-600" : "bg-gray-600"
                    }`}
                  >
                    {item.featured ? "Featured" : "Not Featured"}
                  </button>

                  <Link
                    href={`/blog/${item.slug}`}
                    target="_blank"
                    className="flex h-10 min-w-0 items-center justify-center rounded-lg bg-cyan-600 px-2 text-xs font-semibold text-white hover:bg-cyan-700 sm:px-4 sm:text-sm"
                  >
                    View
                  </Link>

                  <Link
                    href={`/admin/blogs/edit/${item._id}`}
                    className="flex h-10 min-w-0 items-center justify-center rounded-lg bg-yellow-500 px-2 text-xs font-semibold text-black hover:bg-yellow-600 sm:px-4 sm:text-sm"
                  >
                    Edit
                  </Link>

                  <button
                    type="button"
                    onClick={() => openDeleteModal(item)}
                    disabled={isUpdatingAction}
                    className="h-10 min-w-0 rounded-lg bg-red-600 px-2 text-xs font-semibold text-white hover:bg-red-700 sm:px-4 sm:text-sm"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden bg-black/70 px-4 backdrop-blur">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-5 shadow-xl sm:p-6">
            <h2 className="text-xl font-semibold text-white">
              Delete Blog
            </h2>

            <p className="mt-3 break-words text-sm leading-6 text-slate-400">
              Are you sure you want to delete{" "}
              <span className="font-medium text-white">
                {deleteModal.item?.title}
              </span>
              ?
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:justify-end">
              <button
                type="button"
                onClick={closeDeleteModal}
                disabled={isDeleting}
                className="rounded-lg bg-gray-700 px-4 py-2 text-sm text-white hover:bg-gray-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                disabled={isDeleting}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isDeleting ? "Deleting..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}

      {successModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden bg-black/70 px-4 backdrop-blur">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-5 shadow-xl sm:p-6">
            <h2 className="text-xl font-semibold text-white">
              Blog Deleted
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Blog has been deleted successfully.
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
