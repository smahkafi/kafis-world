
"use client";

import useContactData from "./useContactData";
import useContactModal from "./useContactModal";
import useContactHeaderActions from "./useContactHeaderActions";
import useContactItemActions from "./useContactItemActions";

export default function useContactSettings() {
  const data = useContactData();
  const modal = useContactModal();

  const headerActions = useContactHeaderActions({
    form: data.form,
    setForm: data.setForm,
    setLoading: data.setLoading,
    closeModal: modal.closeModal,
    showSuccess: modal.showSuccess,
    showError: modal.showError,
  });

  const itemActions = useContactItemActions({
    contacts: data.contacts,
    setContacts: data.setContacts,
    newContact: data.newContact,
    setNewContact: data.setNewContact,
    editContact: data.editContact,
    setEditContact: data.setEditContact,
    isUpdatingAction: data.isUpdatingAction,
    setIsUpdatingAction: data.setIsUpdatingAction,
    loadContacts: data.loadContacts,
    closeModal: modal.closeModal,
    showSuccess: modal.showSuccess,
    showError: modal.showError,
  });

  return {
    form: data.form,
    contacts: data.contacts,
    newContact: data.newContact,
    editContact: data.editContact,
    loading: data.loading,
    isUpdatingAction: data.isUpdatingAction,
    modal: modal.modal,

    setNewContact: data.setNewContact,
    setEditContact: data.setEditContact,

    closeModal: modal.closeModal,
    showConfirm: modal.showConfirm,

    ...headerActions,
    ...itemActions,
  };
}
