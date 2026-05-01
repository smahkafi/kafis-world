"use client";

const ROLE_OPTIONS = [
  { label: "User", value: "USER" },
  { label: "Admin", value: "ADMIN" },
];

export default function UsersManagementView({
  users,
  meta,
  isLoading,
  isProcessing,
  errorMessage,
  search,
  roleFilter,
  form,
  editForm,
  showCreatePassword,
  isCreateModalOpen,
  isEditModalOpen,
  confirmModal,
  successMessage,
  onSearchChange,
  onRoleFilterChange,
  onFetchUsers,
  onInputChange,
  onEditInputChange,
  onOpenCreateModal,
  onCloseCreateModal,
  onOpenCreateConfirm,
  onShowCreatePasswordToggle,
  onOpenEditModal,
  onCloseEditModal,
  onOpenUpdateConfirm,
  onSetConfirmModal,
  onCloseConfirmModal,
  onConfirmAction,
  onCloseSuccessModal,
}) {
  function formatDate(dateValue) {
    if (!dateValue) return "-";

    return new Date(dateValue).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "2-digit",
    });
  }

  function getRoleBadgeClass(role) {
    if (role === "SUPER_ADMIN") {
      return "border-purple-400/30 bg-purple-500/10 text-purple-300";
    }

    if (role === "ADMIN") {
      return "border-cyan-400/30 bg-cyan-500/10 text-cyan-300";
    }

    return "border-slate-600 bg-slate-800 text-slate-300";
  }

  return (
    <div className="min-h-screen text-white">
      <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            Admin
          </p>
          <h1 className="mt-3 text-3xl font-bold">Users Management</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Create and manage admin users for your portfolio dashboard.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCreateModal}
          className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Add New User
        </button>
      </div>

      <div className="mb-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-xl">
        <div className="grid gap-4 lg:grid-cols-[1fr_220px_140px]">
          <input
            type="text"
            value={search}
            onChange={onSearchChange}
            placeholder="Search by name or email"
            className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400"
          />

          <select
            value={roleFilter}
            onChange={onRoleFilterChange}
            className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
          >
            <option value="">All Roles</option>
            <option value="USER">User</option>
            <option value="ADMIN">Admin</option>
            <option value="SUPER_ADMIN">Super Admin</option>
          </select>

          <button
            type="button"
            onClick={onFetchUsers}
            className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Filter
          </button>
        </div>
      </div>

      {errorMessage && (
        <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          {errorMessage}
        </div>
      )}

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-xl">
        {isLoading ? (
          <div className="rounded-xl bg-slate-950 p-5 text-sm text-slate-300">
            Loading users...
          </div>
        ) : users.length === 0 ? (
          <div className="rounded-xl bg-slate-950 p-5 text-sm text-slate-300">
            No users found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-slate-300">
                  <th className="px-4 py-3 font-semibold">Name</th>
                  <th className="px-4 py-3 font-semibold">Email</th>
                  <th className="px-4 py-3 font-semibold">Role</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Created</th>
                  <th className="px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr
                    key={user._id}
                    className="border-b border-slate-800 text-slate-300"
                  >
                    <td className="px-4 py-4 font-medium text-white">
                      {user.name || "-"}
                    </td>
                    <td className="px-4 py-4">{user.email || "-"}</td>
                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${getRoleBadgeClass(
                          user.role
                        )}`}
                      >
                        {user.role || "-"}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                          user.isActive
                            ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
                            : "border-red-400/30 bg-red-500/10 text-red-300"
                        }`}
                      >
                        {user.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-4 py-4">{formatDate(user.createdAt)}</td>
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-2">
                        {user.role !== "SUPER_ADMIN" && (
                          <>
                            <button
                              type="button"
                              onClick={() => onOpenEditModal(user)}
                              className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                onSetConfirmModal({
                                  type: "toggle",
                                  user,
                                  title: user.isActive
                                    ? "Deactivate User?"
                                    : "Activate User?",
                                  message: user.isActive
                                    ? "This user will no longer be able to access the admin panel."
                                    : "This user will be able to access the admin panel again.",
                                })
                              }
                              className="rounded-lg bg-slate-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-600"
                            >
                              {user.isActive ? "Deactivate" : "Activate"}
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                onSetConfirmModal({
                                  type: "delete",
                                  user,
                                  title: "Delete User?",
                                  message:
                                    "Are you sure you want to delete this user? This action cannot be undone from the admin panel.",
                                })
                              }
                              className="rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-700"
                            >
                              Delete
                            </button>
                          </>
                        )}

                        {user.role === "SUPER_ADMIN" && (
                          <span className="text-xs text-slate-500">
                            Protected
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {meta && (
              <p className="mt-4 text-xs text-slate-500">
                Total users: {meta.totalUsers || users.length}
              </p>
            )}
          </div>
        )}
      </div>

      {isCreateModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-white">Add New User</h2>
            <p className="mt-2 text-sm text-slate-400">
              Create a new user who can access the admin panel based on their
              assigned role.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label className="text-sm font-semibold text-slate-300">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={onInputChange}
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                  placeholder="Enter user name"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-300">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onInputChange}
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                  placeholder="Enter email address"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-300">
                  Password
                </label>

                <div className="mt-2 flex rounded-xl border border-slate-700 bg-slate-950 focus-within:border-cyan-400">
                  <input
                    type={showCreatePassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={onInputChange}
                    className="w-full rounded-l-xl bg-transparent px-4 py-3 text-sm text-white outline-none"
                    placeholder="Minimum 6 characters"
                  />

                  <button
                    type="button"
                    onClick={onShowCreatePasswordToggle}
                    className="rounded-r-xl border-l border-slate-700 px-4 text-xs font-semibold text-cyan-300 transition hover:bg-slate-800"
                  >
                    {showCreatePassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-300">
                  Role
                </label>
                <select
                  name="role"
                  value={form.role}
                  onChange={onInputChange}
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                >
                  {ROLE_OPTIONS.map((role) => (
                    <option key={role.value} value={role.value}>
                      {role.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={onCloseCreateModal}
                className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-600"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={onOpenCreateConfirm}
                className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                Create User
              </button>
            </div>
          </div>
        </div>
      )}

      {isEditModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-white">Edit User</h2>
            <p className="mt-2 text-sm text-slate-400">
              Update this user name and role. Email and password are not changed
              from here.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label className="text-sm font-semibold text-slate-300">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={editForm.name}
                  onChange={onEditInputChange}
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                  placeholder="Enter user name"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-300">
                  Email
                </label>
                <input
                  type="email"
                  value={editForm.email}
                  disabled
                  className="mt-2 w-full cursor-not-allowed rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-slate-500 outline-none"
                  placeholder="Email address"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-300">
                  Role
                </label>
                <select
                  name="role"
                  value={editForm.role}
                  onChange={onEditInputChange}
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                >
                  {ROLE_OPTIONS.map((role) => (
                    <option key={role.value} value={role.value}>
                      {role.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={onCloseEditModal}
                className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-600"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={onOpenUpdateConfirm}
                className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                Update User
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-white">
              {confirmModal.title}
            </h2>
            <p className="mt-3 text-sm text-slate-300">
              {confirmModal.message}
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={isProcessing}
                onClick={onCloseConfirmModal}
                className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={isProcessing}
                onClick={onConfirmAction}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                  confirmModal.type === "delete"
                    ? "bg-red-600 text-white hover:bg-red-700"
                    : "bg-cyan-500 text-slate-950 hover:bg-cyan-400"
                }`}
              >
                {isProcessing ? "Processing..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}

      {successMessage && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-white">Success</h2>
            <p className="mt-3 text-sm text-slate-300">{successMessage}</p>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onCloseSuccessModal}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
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