"use client";

import { useEffect, useState } from "react";
import { getPublicSettings, saveSetting } from "@/services/settingsService";
import {
  getContacts,
  createContact,
  deleteContact,
  updateContact,
  updateContactOrder,
} from "@/services/contactService";

const CONTACT_TYPES = [
  "email",
  "whatsapp",
  "linkedin",
  "github",
  "facebook",
  "instagram",
  "youtube",
  "twitter",
  "telegram",
  "messenger",
  "dribbble",
  "behance",
  "website",
  "portfolio",
  "phone",
];

function normalizeText(value) {
  return String(value || "").trim();
}

function normalizePhone(value) {
  const digitsOnly = String(value || "").replace(/\D/g, "");

  if (digitsOnly.startsWith("880")) return digitsOnly;
  if (digitsOnly.startsWith("0")) return `88${digitsOnly}`;

  return digitsOnly;
}

function generateContactUrl(type, value, manualUrl) {
  const cleanType = normalizeText(type).toLowerCase();
  const cleanValue = normalizeText(value);
  const cleanManualUrl = normalizeText(manualUrl);

  if (cleanManualUrl) return cleanManualUrl;
  if (!cleanValue) return "";

  if (cleanType === "email" || cleanType === "mail") {
    return `mailto:${cleanValue}`;
  }

  if (cleanType === "whatsapp") {
    const phone = normalizePhone(cleanValue);
    return phone ? `https://wa.me/${phone}` : "";
  }

  if (cleanType === "phone") return `tel:${cleanValue}`;

  if (cleanType === "github") {
    return cleanValue.startsWith("http")
      ? cleanValue
      : `https://github.com/${cleanValue.replace(/^@/, "")}`;
  }

  if (cleanType === "linkedin") {
    return cleanValue.startsWith("http")
      ? cleanValue
      : `https://www.linkedin.com/in/${cleanValue.replace(/^@/, "")}`;
  }

  if (cleanType === "facebook") {
    return cleanValue.startsWith("http")
      ? cleanValue
      : `https://www.facebook.com/${cleanValue.replace(/^@/, "")}`;
  }

  if (cleanType === "instagram") {
    return cleanValue.startsWith("http")
      ? cleanValue
      : `https://www.instagram.com/${cleanValue.replace(/^@/, "")}`;
  }

  if (cleanType === "youtube") {
    return cleanValue.startsWith("http")
      ? cleanValue
      : `https://www.youtube.com/@${cleanValue.replace(/^@/, "")}`;
  }

  if (cleanType === "twitter" || cleanType === "x") {
    return cleanValue.startsWith("http")
      ? cleanValue
      : `https://x.com/${cleanValue.replace(/^@/, "")}`;
  }

  if (cleanType === "telegram") {
    return cleanValue.startsWith("http")
      ? cleanValue
      : `https://t.me/${cleanValue.replace(/^@/, "")}`;
  }

  if (cleanType === "dribbble") {
    return cleanValue.startsWith("http")
      ? cleanValue
      : `https://dribbble.com/${cleanValue.replace(/^@/, "")}`;
  }

  if (cleanType === "behance") {
    return cleanValue.startsWith("http")
      ? cleanValue
      : `https://www.behance.net/${cleanValue.replace(/^@/, "")}`;
  }

  if (cleanType === "website" || cleanType === "portfolio") {
    return cleanValue.startsWith("http") ? cleanValue : `https://${cleanValue}`;
  }

  return cleanValue.startsWith("http") ? cleanValue : "";
}

export default function ContactSettingsPage() {
  const [form, setForm] = useState({
    header: {
      label: "",
      heading: "",
      description: "",
    },
  });

  const [contacts, setContacts] = useState([]);

  const [newContact, setNewContact] = useState({
    type: "email",
    label: "",
    value: "",
    url: "",
    description: "",
  });

  const [editContact, setEditContact] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isUpdatingAction, setIsUpdatingAction] = useState(false);

  const [modal, setModal] = useState({
    type: "",
    title: "",
    message: "",
    action: null,
  });

  const sortContacts = (items) => {
    return [...items].sort((a, b) => Number(a.order) - Number(b.order));
  };

  useEffect(() => {
    loadSettings();
    loadContacts();
  }, []);

  const loadSettings = async () => {
    const res = await getPublicSettings();

    if (res.success && res.data.home_contact_section) {
      setForm(res.data.home_contact_section);
    }
  };

  const loadContacts = async () => {
    const res = await getContacts();

    if (res.success) {
      setContacts(sortContacts(res.data || []));
    }
  };

  const closeModal = () => {
    setModal({
      type: "",
      title: "",
      message: "",
      action: null,
    });
  };

  const showSuccess = (message) => {
    setModal({
      type: "success",
      title: "Success 🎉",
      message,
      action: null,
    });
  };

  const showError = (message) => {
    setModal({
      type: "error",
      title: "Action Failed",
      message,
      action: null,
    });
  };

  const showConfirm = ({ title, message, action }) => {
    setModal({
      type: "confirm",
      title,
      message,
      action,
    });
  };

  const handleHeaderChange = (e) => {
    setForm({
      ...form,
      header: {
        ...form.header,
        [e.target.name]: e.target.value,
      },
    });
  };

  const handleSaveHeader = async () => {
    setLoading(true);

    const res = await saveSetting({
      key: "home_contact_section",
      value: form,
      description: "Home Contact Section Settings",
    });

    setLoading(false);
    closeModal();

    if (res.success) {
      showSuccess("Contact settings saved successfully.");
    } else {
      showError(res.message || "Contact settings save failed.");
    }
  };

  const handleAddContact = async () => {
    if (!newContact.type || !newContact.label || !newContact.value) {
      showError("Type, label, and value are required.");
      return;
    }

    const payload = {
      ...newContact,
      url: generateContactUrl(
        newContact.type,
        newContact.value,
        newContact.url
      ),
      isVisible: true,
      isFeatured: false,
      order: contacts.length + 1,
    };

    const res = await createContact(payload);

    closeModal();

    if (res.success) {
      setNewContact({
        type: "email",
        label: "",
        value: "",
        url: "",
        description: "",
      });

      await loadContacts();
      showSuccess("Contact item added successfully.");
    } else {
      showError(res.message || "Failed to add contact item.");
    }
  };

  const handleOpenEdit = (item) => {
    setEditContact({
      _id: item._id,
      type: item.type || "email",
      label: item.label || "",
      value: item.value || "",
      url: item.url || "",
      description: item.description || "",
      isVisible: item.isVisible,
      isFeatured: item.isFeatured,
      order: item.order,
    });
  };

  const handleUpdateContact = async () => {
    if (!editContact?.type || !editContact?.label || !editContact?.value) {
      showError("Type, label, and value are required.");
      return;
    }

    const res = await updateContact(editContact._id, {
      type: editContact.type,
      label: editContact.label,
      value: editContact.value,
      url: generateContactUrl(
        editContact.type,
        editContact.value,
        editContact.url
      ),
      description: editContact.description,
      isVisible: editContact.isVisible,
      isFeatured: editContact.isFeatured,
      order: editContact.order,
    });

    closeModal();

    if (res.success) {
      setEditContact(null);
      await loadContacts();
      showSuccess("Contact item updated successfully.");
    } else {
      showError(res.message || "Failed to update contact item.");
    }
  };

  const handleDeleteContact = async (id) => {
    const res = await deleteContact(id);

    closeModal();

    if (res.success) {
      await loadContacts();
      showSuccess("Contact item deleted successfully.");
    } else {
      showError(res.message || "Failed to delete contact item.");
    }
  };

  const handleToggleVisibility = async (item) => {
    if (isUpdatingAction) return;

    setIsUpdatingAction(true);

    const res = await updateContact(item._id, {
      isVisible: !item.isVisible,
    });

    if (res.success) {
      await loadContacts();
    } else {
      showError(res.message || "Failed to update visibility.");
    }

    setIsUpdatingAction(false);
  };

  const handleToggleFeatured = async (item) => {
    if (isUpdatingAction) return;

    const featuredCount = contacts.filter((contact) => contact.isFeatured).length;

    if (!item.isFeatured && featuredCount >= 4) {
      showError("Homepage can show maximum 4 featured contact items.");
      return;
    }

    setIsUpdatingAction(true);

    const res = await updateContact(item._id, {
      isFeatured: !item.isFeatured,
    });

    if (res.success) {
      await loadContacts();
    } else {
      showError(res.message || "Failed to update featured status.");
    }

    setIsUpdatingAction(false);
  };

  const handleOrderChange = async (item, value) => {
    if (isUpdatingAction) return;

    setIsUpdatingAction(true);

    const total = contacts.length;
    let newOrder = Number(value);

    if (!newOrder || newOrder < 1) newOrder = 1;
    if (newOrder > total) newOrder = total;

    const res = await updateContactOrder(item._id, newOrder);

    if (res.success) {
      setContacts(sortContacts(res.data || []));
    } else {
      showError(res.message || "Contact order update failed.");
    }

    setIsUpdatingAction(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-2 xl:gap-10">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-blue-950/20">
            <div className="mb-6 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-7">
              <p className="text-sm uppercase tracking-[0.25em] text-blue-300">
                Home Section
              </p>
              <h1 className="mt-2 text-3xl font-bold">Contact Settings</h1>
            </div>

            <div className="space-y-5">
              <input
                type="text"
                name="label"
                value={form.header.label}
                onChange={handleHeaderChange}
                placeholder="Label"
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />

              <input
                type="text"
                name="heading"
                value={form.header.heading}
                onChange={handleHeaderChange}
                placeholder="Heading"
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />

              <textarea
                name="description"
                value={form.header.description}
                onChange={handleHeaderChange}
                placeholder="Description"
                rows={5}
                className="w-full resize-none rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />

              <button
                onClick={() =>
                  showConfirm({
                    title: "Confirm Save",
                    message:
                      "Are you sure you want to save contact header settings?",
                    action: handleSaveHeader,
                  })
                }
                disabled={loading}
                className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 font-bold text-white shadow-lg shadow-cyan-950/30 transition hover:-translate-y-1 hover:shadow-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Saving..." : "Save Contact Settings"}
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-950/20">
            <div className="mb-6">
              <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">
                Contact Item
              </p>
              <h2 className="mt-2 text-3xl font-bold">Add Contact</h2>
              <p className="mt-2 text-sm text-slate-400">
                URL empty রাখলে type + value অনুযায়ী auto link generate হবে।
              </p>
            </div>

            <div className="space-y-5">
              <select
                value={newContact.type}
                onChange={(e) =>
                  setNewContact({ ...newContact, type: e.target.value })
                }
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 capitalize outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              >
                {CONTACT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              <input
                placeholder="Label"
                value={newContact.label}
                onChange={(e) =>
                  setNewContact({ ...newContact, label: e.target.value })
                }
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />

              <input
                placeholder="Value"
                value={newContact.value}
                onChange={(e) =>
                  setNewContact({ ...newContact, value: e.target.value })
                }
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />

              <input
                placeholder="URL (optional)"
                value={newContact.url}
                onChange={(e) =>
                  setNewContact({ ...newContact, url: e.target.value })
                }
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />

              <textarea
                placeholder="Description"
                value={newContact.description}
                onChange={(e) =>
                  setNewContact({
                    ...newContact,
                    description: e.target.value,
                  })
                }
                rows={4}
                className="w-full resize-none rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />

              <button
                onClick={() =>
                  showConfirm({
                    title: "Confirm Add",
                    message: "Are you sure you want to add this contact item?",
                    action: handleAddContact,
                  })
                }
                className="w-full rounded-2xl bg-gradient-to-r from-emerald-600 to-cyan-500 px-6 py-4 font-bold text-white shadow-lg shadow-emerald-950/30 transition hover:-translate-y-1 hover:shadow-cyan-500/20"
              >
                Add Contact
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-blue-950/20">
          <div className="mb-6">
            <h2 className="text-2xl font-bold">Contact Items</h2>
            <p className="mt-1 text-sm text-slate-400">
              Homepage will show maximum 4 featured and visible items.
            </p>
          </div>

          {contacts.length === 0 && (
            <div className="rounded-2xl border border-white/10 bg-slate-900 p-5 text-sm text-slate-400">
              No contact item added yet.
            </div>
          )}

          <div className="space-y-4">
            {contacts.map((item) => (
              <div
                key={item._id}
                className="rounded-2xl border border-white/10 bg-slate-900 p-5"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-lg font-bold">{item.label}</p>
                    <p className="text-sm text-slate-400">{item.value}</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
                      {item.type}
                    </p>
                  </div>

                  <div className="grid w-full min-w-0 grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:justify-end sm:gap-3">
                    <select
                      value={item.order}
                      onChange={(e) => handleOrderChange(item, e.target.value)}
                      disabled={isUpdatingAction}
                      className="h-10 min-w-0 rounded-lg border border-white/10 bg-slate-700 px-3 text-sm text-white outline-none sm:w-20"
                    >
                      {contacts.map((_, index) => (
                        <option key={index + 1} value={index + 1}>
                          {index + 1}
                        </option>
                      ))}
                    </select>

                    <button
                      onClick={() => handleToggleVisibility(item)}
                      disabled={isUpdatingAction}
                      className={`h-10 min-w-0 rounded-lg px-2 text-xs font-semibold sm:px-4 sm:text-sm ${
                        item.isVisible
                          ? "bg-green-600 hover:bg-green-500"
                          : "bg-red-600 hover:bg-red-500"
                      }`}
                    >
                      {item.isVisible ? "Visible" : "Hidden"}
                    </button>

                    <button
                      onClick={() => handleToggleFeatured(item)}
                      disabled={isUpdatingAction}
                      className={`h-10 min-w-0 rounded-lg px-2 text-xs font-semibold sm:px-4 sm:text-sm ${
                        item.isFeatured
                          ? "bg-blue-600 hover:bg-blue-500"
                          : "bg-gray-600 hover:bg-gray-500"
                      }`}
                    >
                      {item.isFeatured ? "Featured" : "Not Featured"}
                    </button>

                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex h-10 min-w-0 items-center justify-center rounded-lg bg-cyan-600 px-2 text-xs font-semibold text-white hover:bg-cyan-700 sm:px-4 sm:text-sm"
                      >
                        View
                      </a>
                    )}

                    <button
                      onClick={() => handleOpenEdit(item)}
                      disabled={isUpdatingAction}
                      className="h-10 min-w-0 rounded-lg bg-yellow-500 px-2 text-xs font-semibold text-black hover:bg-yellow-600 sm:px-4 sm:text-sm"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        showConfirm({
                          title: "Confirm Delete",
                          message: `Are you sure you want to delete ${item.label}?`,
                          action: () => handleDeleteContact(item._id),
                        })
                      }
                      disabled={isUpdatingAction}
                      className="h-10 min-w-0 rounded-lg bg-red-600 px-2 text-xs font-semibold text-white hover:bg-red-700 sm:px-4 sm:text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {editContact && (
        <div className="fixed inset-0 z-[998] flex items-center justify-center bg-black/60 px-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/10 bg-slate-900 p-7 shadow-2xl">
            <div className="mb-6">
              <p className="text-sm uppercase tracking-[0.25em] text-violet-300">
                Edit Contact
              </p>
              <h2 className="mt-2 text-3xl font-bold">Update Contact Item</h2>
            </div>

            <div className="space-y-5">
              <select
                value={editContact.type}
                onChange={(e) =>
                  setEditContact({ ...editContact, type: e.target.value })
                }
                className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-4 capitalize outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              >
                {CONTACT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              <input
                placeholder="Label"
                value={editContact.label}
                onChange={(e) =>
                  setEditContact({ ...editContact, label: e.target.value })
                }
                className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-4 outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />

              <input
                placeholder="Value"
                value={editContact.value}
                onChange={(e) =>
                  setEditContact({ ...editContact, value: e.target.value })
                }
                className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-4 outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />

              <input
                placeholder="URL (optional)"
                value={editContact.url}
                onChange={(e) =>
                  setEditContact({ ...editContact, url: e.target.value })
                }
                className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-4 outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />

              <textarea
                placeholder="Description"
                value={editContact.description}
                onChange={(e) =>
                  setEditContact({
                    ...editContact,
                    description: e.target.value,
                  })
                }
                rows={4}
                className="w-full resize-none rounded-2xl border border-white/10 bg-slate-950 px-4 py-4 outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => setEditContact(null)}
                  className="flex-1 rounded-2xl bg-slate-700 px-6 py-4 font-bold text-white transition hover:bg-slate-600"
                >
                  Cancel
                </button>

                <button
                  onClick={() =>
                    showConfirm({
                      title: "Confirm Update",
                      message:
                        "Are you sure you want to update this contact item?",
                      action: handleUpdateContact,
                    })
                  }
                  className="flex-1 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-4 font-bold text-white shadow-lg shadow-violet-950/30 transition hover:-translate-y-1 hover:shadow-cyan-500/20"
                >
                  Update Contact
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {modal.type && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-sm rounded-3xl border border-white/10 bg-slate-900 p-7 text-center shadow-2xl">
            <h2
              className={`mb-4 text-xl font-bold ${
                modal.type === "success"
                  ? "text-green-400"
                  : modal.type === "error"
                  ? "text-red-400"
                  : "text-white"
              }`}
            >
              {modal.title}
            </h2>

            <p className="mb-6 text-sm leading-6 text-slate-300">
              {modal.message}
            </p>

            {modal.type === "confirm" ? (
              <div className="flex gap-3">
                <button
                  onClick={closeModal}
                  className="flex-1 rounded-xl bg-slate-700 py-3 font-bold transition hover:bg-slate-600"
                >
                  Cancel
                </button>

                <button
                  onClick={modal.action}
                  className="flex-1 rounded-xl bg-blue-600 py-3 font-bold transition hover:bg-blue-500"
                >
                  Yes
                </button>
              </div>
            ) : (
              <button
                onClick={closeModal}
                className="w-full rounded-xl bg-blue-600 py-3 font-bold transition hover:bg-blue-500"
              >
                OK
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}