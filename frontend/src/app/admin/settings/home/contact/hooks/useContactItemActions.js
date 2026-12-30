
import {
  createContact,
  deleteContact,
  updateContact,
  updateContactOrder,
} from "@/services/contactService";

import {
  generateContactUrl,
  sortContacts,
} from "../utils/contactHelpers";

const INITIAL_NEW_CONTACT = {
  type: "email",
  label: "",
  value: "",
  url: "",
  description: "",
};

export default function useContactItemActions({
  contacts,
  setContacts,
  newContact,
  setNewContact,
  editContact,
  setEditContact,
  isUpdatingAction,
  setIsUpdatingAction,
  loadContacts,
  closeModal,
  showSuccess,
  showError,
}) {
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

    try {
      const res = await createContact(payload);
      closeModal();

      if (res.success) {
        setNewContact(INITIAL_NEW_CONTACT);
        await loadContacts();
        showSuccess("Contact item added successfully.");
      } else {
        showError(res.message || "Failed to add contact item.");
      }
    } catch (error) {
      closeModal();
      showError(error.message || "Failed to add contact item.");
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

    try {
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
    } catch (error) {
      closeModal();
      showError(error.message || "Failed to update contact item.");
    }
  };

  const handleDeleteContact = async (id) => {
    try {
      const res = await deleteContact(id);
      closeModal();

      if (res.success) {
        await loadContacts();
        showSuccess("Contact item deleted successfully.");
      } else {
        showError(res.message || "Failed to delete contact item.");
      }
    } catch (error) {
      closeModal();
      showError(error.message || "Failed to delete contact item.");
    }
  };

  const handleToggleVisibility = async (item) => {
    if (isUpdatingAction) return;

    setIsUpdatingAction(true);

    try {
      const res = await updateContact(item._id, {
        isVisible: !item.isVisible,
      });

      if (res.success) {
        await loadContacts();
      } else {
        showError(res.message || "Failed to update visibility.");
      }
    } catch (error) {
      showError(error.message || "Failed to update visibility.");
    } finally {
      setIsUpdatingAction(false);
    }
  };

  const handleToggleFeatured = async (item) => {
    if (isUpdatingAction) return;

    const featuredCount = contacts.filter(
      (contact) => contact.isFeatured
    ).length;

    if (!item.isFeatured && featuredCount >= 4) {
      showError("Homepage can show maximum 4 featured contact items.");
      return;
    }

    setIsUpdatingAction(true);

    try {
      const res = await updateContact(item._id, {
        isFeatured: !item.isFeatured,
      });

      if (res.success) {
        await loadContacts();
      } else {
        showError(res.message || "Failed to update featured status.");
      }
    } catch (error) {
      showError(error.message || "Failed to update featured status.");
    } finally {
      setIsUpdatingAction(false);
    }
  };

  const handleOrderChange = async (item, value) => {
    if (isUpdatingAction) return;

    setIsUpdatingAction(true);

    try {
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
    } catch (error) {
      showError(error.message || "Contact order update failed.");
    } finally {
      setIsUpdatingAction(false);
    }
  };

  return {
    handleAddContact,
    handleOpenEdit,
    handleUpdateContact,
    handleDeleteContact,
    handleToggleVisibility,
    handleToggleFeatured,
    handleOrderChange,
  };
}
