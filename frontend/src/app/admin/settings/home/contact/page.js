
"use client";

import useContactSettings from "./hooks/useContactSettings";
import { CONTACT_TYPES } from "./utils/contactHelpers";

export default function ContactSettingsPage() {
  const {
    form,
    contacts,
    newContact,
    editContact,
    loading,
    isUpdatingAction,
    modal,
    setNewContact,
    setEditContact,
    closeModal,
    showConfirm,
    handleHeaderChange,
    handleSaveHeader,
    handleAddContact,
    handleOpenEdit,
    handleUpdateContact,
    handleDeleteContact,
    handleToggleVisibility,
    handleToggleFeatured,
    handleOrderChange,
  } = useContactSettings();

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-2 xl:gap-10">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-blue-950/20">
            <div className="mb-6 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-7">
              <p className="text-sm uppercase tracking-[0.25em] text-blue-300">
                Home Section
              </p>
              <h1 className="mt-2 text-3xl font-bold">
                Contact Settings
              </h1>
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
              <h2 className="mt-2 text-3xl font-bold">
                Add Contact
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                URL empty রাখলে type + value অনুযায়ী auto link generate হবে।
              </p>
            </div>

            <div className="space-y-5">
              <select
                value={newContact.type}
                onChange={(e) =>
                  setNewContact({
                    ...newContact,
                    type: e.target.value,
                  })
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
                  setNewContact({
                    ...newContact,
                    label: e.target.value,
                  })
                }
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />

              <input
                placeholder="Value"
                value={newContact.value}
                onChange={(e) =>
                  setNewContact({
                    ...newContact,
                    value: e.target.value,
                  })
                }
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />

              <input
                placeholder="URL (optional)"
                value={newContact.url}
                onChange={(e) =>
                  setNewContact({
                    ...newContact,
                    url: e.target.value,
                  })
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
                    message:
                      "Are you sure you want to add this contact item?",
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
                      onChange={(e) =>
                        handleOrderChange(item, e.target.value)
                      }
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
              <h2 className="mt-2 text-3xl font-bold">
                Update Contact Item
              </h2>
            </div>

            <div className="space-y-5">
              <select
                value={editContact.type}
                onChange={(e) =>
                  setEditContact({
                    ...editContact,
                    type: e.target.value,
                  })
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
                  setEditContact({
                    ...editContact,
                    label: e.target.value,
                  })
                }
                className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-4 outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />

              <input
                placeholder="Value"
                value={editContact.value}
                onChange={(e) =>
                  setEditContact({
                    ...editContact,
                    value: e.target.value,
                  })
                }
                className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-4 outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              />

              <input
                placeholder="URL (optional)"
                value={editContact.url}
                onChange={(e) =>
                  setEditContact({
                    ...editContact,
                    url: e.target.value,
                  })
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
