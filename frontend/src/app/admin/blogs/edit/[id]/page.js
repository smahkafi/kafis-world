"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getAllBlogs, updateBlog } from "@/services/blogService";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

const BACKEND_BASE_URL = API_BASE_URL.replace(/\/api\/?$/, "");

const DEFAULT_CATEGORIES = [
  "SaaS",
  "Web Development",
  "Product",
  "Business",
  "Career",
  "Case Study",
  "Tutorial",
];

export default function EditBlogPage() {
  const router = useRouter();
  const params = useParams();
  const blogId = params?.id;

  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [newCategory, setNewCategory] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    category: "Web Development",
    image: "",
    excerpt: "",
    sections: [{ title: "", paragraph: "", listItems: [""] }],
    featured: false,
    isVisible: true,
  });

  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [confirmModal, setConfirmModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const getImageUrl = (image) => {
    if (!image) return "";

    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    if (image.startsWith("/uploads")) {
      return `${BACKEND_BASE_URL}${image}`;
    }

    return image;
  };

  const loadBlog = async () => {
    setIsLoading(true);
    setErrorMessage("");

    const res = await getAllBlogs();

    if (!res.success) {
      setErrorMessage(res.message || "Blog load failed.");
      setIsLoading(false);
      return;
    }

    const foundBlog = res.data.find((item) => item._id === blogId);

    if (!foundBlog) {
      setErrorMessage("Blog not found.");
      setIsLoading(false);
      return;
    }

    const blogCategories = [...DEFAULT_CATEGORIES];

    if (
      foundBlog.category &&
      !blogCategories.some(
        (item) => item.toLowerCase() === foundBlog.category.toLowerCase()
      )
    ) {
      blogCategories.push(foundBlog.category);
    }

    setCategories(blogCategories);

    setFormData({
      title: foundBlog.title || "",
      category: foundBlog.category || "Web Development",
      image: foundBlog.image || "",
      excerpt: foundBlog.excerpt || "",
      sections:
        foundBlog.sections && foundBlog.sections.length > 0
          ? foundBlog.sections.map((section) => ({
              title: section.title || "",
              paragraph: section.paragraph || "",
              listItems:
                section.listItems && section.listItems.length > 0
                  ? section.listItems
                  : [""],
            }))
          : [{ title: "", paragraph: "", listItems: [""] }],
      featured: Boolean(foundBlog.featured),
      isVisible: Boolean(foundBlog.isVisible),
    });

    setPreview(getImageUrl(foundBlog.image || ""));
    setIsLoading(false);
  };

  useEffect(() => {
    if (blogId) {
      loadBlog();
    }
  }, [blogId]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (name === "image") {
      setPreview(getImageUrl(value));
    }

    if (errorMessage) setErrorMessage("");
  };

  const handleAddCategory = () => {
    const trimmed = newCategory.trim();

    if (!trimmed) return;

    const exists = categories.some(
      (item) => item.toLowerCase() === trimmed.toLowerCase()
    );

    if (exists) {
      setErrorMessage("This category already exists.");
      return;
    }

    setCategories((prev) => [...prev, trimmed]);
    setFormData((prev) => ({ ...prev, category: trimmed }));
    setNewCategory("");
    setErrorMessage("");
  };

  const handleSectionChange = (index, field, value) => {
    const updatedSections = [...formData.sections];

    updatedSections[index] = {
      ...updatedSections[index],
      [field]: value,
    };

    setFormData((prev) => ({
      ...prev,
      sections: updatedSections,
    }));

    if (errorMessage) setErrorMessage("");
  };

  const handleListItemChange = (sectionIndex, itemIndex, value) => {
    const updatedSections = [...formData.sections];
    const updatedListItems = [...updatedSections[sectionIndex].listItems];

    updatedListItems[itemIndex] = value;

    updatedSections[sectionIndex] = {
      ...updatedSections[sectionIndex],
      listItems: updatedListItems,
    };

    setFormData((prev) => ({
      ...prev,
      sections: updatedSections,
    }));

    if (errorMessage) setErrorMessage("");
  };

  const addSection = () => {
    setFormData((prev) => ({
      ...prev,
      sections: [
        ...prev.sections,
        { title: "", paragraph: "", listItems: [""] },
      ],
    }));
  };

  const removeSection = (index) => {
    if (formData.sections.length === 1) return;

    setFormData((prev) => ({
      ...prev,
      sections: prev.sections.filter((_, i) => i !== index),
    }));
  };

  const addListItem = (sectionIndex) => {
    const updatedSections = [...formData.sections];

    updatedSections[sectionIndex] = {
      ...updatedSections[sectionIndex],
      listItems: [...updatedSections[sectionIndex].listItems, ""],
    };

    setFormData((prev) => ({
      ...prev,
      sections: updatedSections,
    }));
  };

  const removeListItem = (sectionIndex, itemIndex) => {
    const updatedSections = [...formData.sections];
    const currentItems = updatedSections[sectionIndex].listItems;

    if (currentItems.length === 1) return;

    updatedSections[sectionIndex] = {
      ...updatedSections[sectionIndex],
      listItems: currentItems.filter((_, i) => i !== itemIndex),
    };

    setFormData((prev) => ({
      ...prev,
      sections: updatedSections,
    }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 500 * 1024) {
      setErrorMessage("Blog image must be 500KB or less.");
      return;
    }

    setUploading(true);
    setErrorMessage("");

    const data = new FormData();
    data.append("image", file);

    try {
      const res = await fetch(`${API_BASE_URL}/upload/project-image`, {
        method: "POST",
        body: data,
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        setErrorMessage(result.message || "Image upload failed.");
        return;
      }

      setFormData((prev) => ({
        ...prev,
        image: result.data.path,
      }));

      setPreview(result.data.fullUrl);
    } catch {
      setErrorMessage("Image upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const openConfirmModal = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setErrorMessage("Blog title is required.");
      return;
    }

    if (!formData.category.trim()) {
      setErrorMessage("Category is required.");
      return;
    }

    if (!formData.excerpt.trim()) {
      setErrorMessage("Excerpt is required.");
      return;
    }

    const validSections = formData.sections.filter(
      (section) =>
        section.title.trim() ||
        section.paragraph.trim() ||
        section.listItems.some((item) => item.trim())
    );

    if (validSections.length === 0) {
      setErrorMessage("At least one blog section is required.");
      return;
    }

    setErrorMessage("");
    setConfirmModal(true);
  };

  const closeConfirmModal = () => {
    if (isUpdating) return;
    setConfirmModal(false);
  };

  const confirmUpdateBlog = async () => {
    setIsUpdating(true);
    setErrorMessage("");

    const payload = {
      ...formData,
      sections: formData.sections
        .map((section) => ({
          title: section.title.trim(),
          paragraph: section.paragraph.trim(),
          listItems: section.listItems.filter((item) => item.trim()),
        }))
        .filter(
          (section) =>
            section.title ||
            section.paragraph ||
            section.listItems.length > 0
        ),
    };

    const res = await updateBlog(blogId, payload);

    if (res.success) {
      setConfirmModal(false);
      setSuccessModal(true);
    } else {
      setErrorMessage(res.message || "Blog update failed.");
      setConfirmModal(false);
    }

    setIsUpdating(false);
  };

  const handleSuccessOk = () => {
    router.push("/admin/blogs");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen w-full bg-slate-950 px-3 py-6 text-white sm:px-6">
        <div className="mx-auto w-full max-w-5xl">
          <p className="text-sm text-slate-400">Loading blog...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-950 px-3 py-6 text-white sm:px-6">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-6 sm:mb-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-400 sm:text-sm sm:tracking-[0.3em]">
            Admin Panel
          </p>

          <h1 className="mt-2 break-words text-2xl font-bold sm:text-3xl">
            Edit Blog
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
            Update blog post content, image, category, and dynamic sections.
          </p>
        </div>

        {errorMessage && (
          <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {errorMessage}
          </div>
        )}

        <form
          onSubmit={openConfirmModal}
          className="w-full rounded-2xl border border-white/10 bg-slate-900/80 p-4 shadow-2xl shadow-black/20 sm:p-6"
        >
          <div className="mb-6 border-b border-white/10 pb-5">
            <h2 className="text-lg font-semibold sm:text-xl">
              Blog Information
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Required fields are marked with *.
            </p>
          </div>

          <div className="grid w-full gap-4 sm:gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Title <span className="text-red-400">*</span>
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Example: Top 5 Mistakes New Developers Make"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Category <span className="text-red-400">*</span>
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Add New Category
              </label>

              <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="Example: AI Tools"
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500"
                />

                <button
                  type="button"
                  onClick={handleAddCategory}
                  className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Add Category
                </button>
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Excerpt <span className="text-red-400">*</span>
              </label>

              <textarea
                name="excerpt"
                value={formData.excerpt}
                onChange={handleInputChange}
                rows={3}
                placeholder="Short summary for blog card..."
                className="w-full resize-none rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Image Path
              </label>

              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleInputChange}
                placeholder="/uploads/projects/blog-image.jpg"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500"
              />

              <p className="mt-2 text-xs text-slate-500">
                Upload করলে path auto fill হবে। Max size: 500KB. Recommended
                dimension: 1200x700px.
              </p>
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Upload Blog Image
              </label>

              <div className="rounded-2xl border-2 border-dashed border-blue-500/40 bg-slate-950/70 p-5 text-center">
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageUpload}
                  className="mx-auto block w-full cursor-pointer rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-slate-300 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-blue-700"
                />

                <p className="mt-3 text-xs text-slate-500">
                  Allowed: JPG, PNG, WEBP. Max: 500KB. Recommended: 1200x700px.
                </p>

                {uploading && (
                  <p className="mt-3 text-sm font-medium text-blue-400">
                    Uploading image...
                  </p>
                )}

                {preview && (
                  <div className="mt-4">
                    <p className="mb-2 text-sm text-slate-400">
                      Image Preview
                    </p>
                    <img
                      src={preview}
                      alt="Blog preview"
                      className="mx-auto h-44 w-full max-w-sm rounded-xl border border-white/10 object-cover"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="mb-3 flex items-center justify-between gap-3">
                <label className="block text-sm font-medium text-slate-300">
                  Blog Sections
                </label>

                <button
                  type="button"
                  onClick={addSection}
                  className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  + Add Section
                </button>
              </div>

              <div className="space-y-5">
                {formData.sections.map((section, sectionIndex) => (
                  <div
                    key={sectionIndex}
                    className="rounded-xl border border-white/10 bg-slate-950 p-4"
                  >
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <h3 className="text-sm font-semibold text-white">
                        Section {sectionIndex + 1}
                      </h3>

                      {formData.sections.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeSection(sectionIndex)}
                          className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                        >
                          Remove Section
                        </button>
                      )}
                    </div>

                    <div className="space-y-4">
                      <input
                        type="text"
                        placeholder="Section title"
                        value={section.title}
                        onChange={(e) =>
                          handleSectionChange(
                            sectionIndex,
                            "title",
                            e.target.value
                          )
                        }
                        className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
                      />

                      <textarea
                        placeholder="Section paragraph"
                        value={section.paragraph}
                        onChange={(e) =>
                          handleSectionChange(
                            sectionIndex,
                            "paragraph",
                            e.target.value
                          )
                        }
                        rows={4}
                        className="w-full resize-none rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
                      />

                      <div>
                        <div className="mb-2 flex items-center justify-between">
                          <p className="text-sm text-slate-300">List Items</p>

                          <button
                            type="button"
                            onClick={() => addListItem(sectionIndex)}
                            className="rounded-lg bg-slate-700 px-3 py-1.5 text-xs text-white hover:bg-slate-600"
                          >
                            + Add Item
                          </button>
                        </div>

                        <div className="space-y-2">
                          {section.listItems.map((item, itemIndex) => (
                            <div
                              key={itemIndex}
                              className="grid gap-2 sm:grid-cols-[1fr_auto]"
                            >
                              <input
                                type="text"
                                placeholder={`List item ${itemIndex + 1}`}
                                value={item}
                                onChange={(e) =>
                                  handleListItemChange(
                                    sectionIndex,
                                    itemIndex,
                                    e.target.value
                                  )
                                }
                                className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
                              />

                              {section.listItems.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    removeListItem(sectionIndex, itemIndex)
                                  }
                                  className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                                >
                                  Remove
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-xl border border-white/10 bg-slate-950 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-5">
              <label className="flex items-center gap-2 text-sm text-slate-300">
                <input
                  type="checkbox"
                  name="isVisible"
                  checked={formData.isVisible}
                  onChange={handleInputChange}
                />
                Show on public website
              </label>

              <label className="flex items-center gap-2 text-sm text-slate-300">
                <input
                  type="checkbox"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleInputChange}
                />
                Mark as featured
              </label>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => router.push("/admin/blogs")}
                disabled={isUpdating}
                className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-slate-300 hover:bg-slate-800 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isUpdating || uploading}
                className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {isUpdating ? "Updating..." : "Update Blog"}
              </button>
            </div>
          </div>
        </form>
      </div>

      {confirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-6">
            <h2 className="text-xl font-semibold text-white">Update Blog</h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Are you sure you want to update{" "}
              <span className="font-medium text-white">{formData.title}</span>?
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={closeConfirmModal}
                disabled={isUpdating}
                className="rounded-lg bg-gray-700 px-4 py-2 text-sm text-white hover:bg-gray-600 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmUpdateBlog}
                disabled={isUpdating}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {isUpdating ? "Updating..." : "Yes, Update"}
              </button>
            </div>
          </div>
        </div>
      )}

      {successModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-6">
            <h2 className="text-xl font-semibold text-white">Blog Updated</h2>

            <p className="mt-3 text-sm text-slate-400">
              Blog has been updated successfully.
            </p>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleSuccessOk}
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