
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  createUser,
  deleteUser,
  getUsers,
  toggleUserStatus,
  updateUser,
} from "@/services/userService";
import UsersManagementView from "./UsersManagementView";

const initialForm = {
  name: "",
  email: "",
  password: "",
  role: "ADMIN",
};

const initialEditForm = {
  id: "",
  name: "",
  email: "",
  role: "ADMIN",
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [meta, setMeta] = useState(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [showCreatePassword, setShowCreatePassword] = useState(false);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState(initialEditForm);

  const [confirmModal, setConfirmModal] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const fetchUsers = useCallback(async () => {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const data = await getUsers({
        page: 1,
        limit: 50,
        search,
        role: roleFilter,
      });

      if (!data.success) {
        setErrorMessage(data.message || "Failed to fetch users");
        return;
      }

      setUsers(data.data || []);
      setMeta(data.meta || null);
    } catch (error) {
      setErrorMessage(error.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }, [search, roleFilter]);

  useEffect(() => {
    let isActive = true;

    const initializeUsers = async () => {
      await Promise.resolve();

      if (isActive) {
        await fetchUsers();
      }
    };

    initializeUsers();

    return () => {
      isActive = false;
    };
  }, [fetchUsers]);

  function handleInputChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleEditInputChange(e) {
    const { name, value } = e.target;

    setEditForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function openCreateModal() {
    setForm(initialForm);
    setShowCreatePassword(false);
    setErrorMessage("");
    setIsCreateModalOpen(true);
  }

  function closeCreateModal() {
    setIsCreateModalOpen(false);
  }

  function openCreateConfirm() {
    if (!form.name || !form.email || !form.password) {
      setErrorMessage("Name, email and password are required.");
      return;
    }

    if (form.password.length < 6) {
      setErrorMessage("Password must be at least 6 characters long.");
      return;
    }

    setErrorMessage("");
    setConfirmModal({
      type: "create",
      title: "Create User?",
      message: "Are you sure you want to create this new admin user?",
    });
  }

  function openEditModal(user) {
    setErrorMessage("");
    setEditForm({
      id: user._id,
      name: user.name || "",
      email: user.email || "",
      role: user.role || "ADMIN",
    });
    setIsEditModalOpen(true);
  }

  function closeEditModal() {
    setEditForm(initialEditForm);
    setIsEditModalOpen(false);
  }

  function openUpdateConfirm() {
    if (!editForm.name || !editForm.role) {
      setErrorMessage("Name and role are required.");
      return;
    }

    setErrorMessage("");
    setConfirmModal({
      type: "update",
      title: "Update User?",
      message: "Are you sure you want to update this user information?",
    });
  }

  async function handleCreateUser() {
    try {
      setIsProcessing(true);
      setErrorMessage("");

      const data = await createUser(form);

      if (!data.success) {
        setErrorMessage(data.message || "Failed to create user");
        setConfirmModal(null);
        return;
      }

      setForm(initialForm);
      setShowCreatePassword(false);
      setIsCreateModalOpen(false);
      setConfirmModal(null);
      setSuccessMessage("User created successfully.");
      await fetchUsers();
    } catch (error) {
      setErrorMessage(error.message || "Something went wrong");
      setConfirmModal(null);
    } finally {
      setIsProcessing(false);
    }
  }

  async function handleUpdateUser() {
    try {
      setIsProcessing(true);
      setErrorMessage("");

      const data = await updateUser(editForm.id, {
        name: editForm.name,
        role: editForm.role,
      });

      if (!data.success) {
        setErrorMessage(data.message || "Failed to update user");
        setConfirmModal(null);
        return;
      }

      setEditForm(initialEditForm);
      setIsEditModalOpen(false);
      setConfirmModal(null);
      setSuccessMessage("User updated successfully.");
      await fetchUsers();
    } catch (error) {
      setErrorMessage(error.message || "Something went wrong");
      setConfirmModal(null);
    } finally {
      setIsProcessing(false);
    }
  }

  async function handleToggleStatus(user) {
    try {
      setIsProcessing(true);
      setErrorMessage("");

      const data = await toggleUserStatus(user._id);

      if (!data.success) {
        setErrorMessage(data.message || "Failed to update user status");
        setConfirmModal(null);
        return;
      }

      setConfirmModal(null);
      setSuccessMessage(data.message || "User status updated successfully.");
      await fetchUsers();
    } catch (error) {
      setErrorMessage(error.message || "Something went wrong");
      setConfirmModal(null);
    } finally {
      setIsProcessing(false);
    }
  }

  async function handleDeleteUser(user) {
    try {
      setIsProcessing(true);
      setErrorMessage("");

      const data = await deleteUser(user._id);

      if (!data.success) {
        setErrorMessage(data.message || "Failed to delete user");
        setConfirmModal(null);
        return;
      }

      setConfirmModal(null);
      setSuccessMessage("User deleted successfully.");
      await fetchUsers();
    } catch (error) {
      setErrorMessage(error.message || "Something went wrong");
      setConfirmModal(null);
    } finally {
      setIsProcessing(false);
    }
  }

  function handleConfirmAction() {
    if (!confirmModal) return;

    if (confirmModal.type === "create") {
      handleCreateUser();
    }

    if (confirmModal.type === "update") {
      handleUpdateUser();
    }

    if (confirmModal.type === "toggle") {
      handleToggleStatus(confirmModal.user);
    }

    if (confirmModal.type === "delete") {
      handleDeleteUser(confirmModal.user);
    }
  }

  return (
    <UsersManagementView
      users={users}
      meta={meta}
      isLoading={isLoading}
      isProcessing={isProcessing}
      errorMessage={errorMessage}
      search={search}
      roleFilter={roleFilter}
      form={form}
      editForm={editForm}
      showCreatePassword={showCreatePassword}
      isCreateModalOpen={isCreateModalOpen}
      isEditModalOpen={isEditModalOpen}
      confirmModal={confirmModal}
      successMessage={successMessage}
      onSearchChange={(e) => setSearch(e.target.value)}
      onRoleFilterChange={(e) => setRoleFilter(e.target.value)}
      onFetchUsers={fetchUsers}
      onInputChange={handleInputChange}
      onEditInputChange={handleEditInputChange}
      onOpenCreateModal={openCreateModal}
      onCloseCreateModal={closeCreateModal}
      onOpenCreateConfirm={openCreateConfirm}
      onShowCreatePasswordToggle={() =>
        setShowCreatePassword((currentValue) => !currentValue)
      }
      onOpenEditModal={openEditModal}
      onCloseEditModal={closeEditModal}
      onOpenUpdateConfirm={openUpdateConfirm}
      onSetConfirmModal={setConfirmModal}
      onCloseConfirmModal={() => setConfirmModal(null)}
      onConfirmAction={handleConfirmAction}
      onCloseSuccessModal={() => setSuccessMessage("")}
    />
  );
}
