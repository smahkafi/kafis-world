
import { useCallback, useEffect, useState } from "react";

import { getPublicSettings } from "@/services/settingsService";
import { getContacts } from "@/services/contactService";

import { sortContacts } from "../utils/contactHelpers";

const INITIAL_NEW_CONTACT = {
  type: "email",
  label: "",
  value: "",
  url: "",
  description: "",
};

export default function useContactData() {
  const [form, setForm] = useState({
    header: {
      label: "",
      heading: "",
      description: "",
    },
  });

  const [contacts, setContacts] = useState([]);
  const [newContact, setNewContact] = useState(INITIAL_NEW_CONTACT);
  const [editContact, setEditContact] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isUpdatingAction, setIsUpdatingAction] = useState(false);

  const loadSettings = useCallback(async () => {
    const res = await getPublicSettings();

    if (res.success && res.data.home_contact_section) {
      setForm(res.data.home_contact_section);
    }
  }, []);

  const loadContacts = useCallback(async () => {
    const res = await getContacts();

    if (res.success) {
      setContacts(sortContacts(res.data || []));
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    const initializeData = async () => {
      try {
        const [settingsRes, contactsRes] = await Promise.all([
          getPublicSettings(),
          getContacts(),
        ]);

        if (!isMounted) return;

        if (settingsRes.success && settingsRes.data.home_contact_section) {
          setForm(settingsRes.data.home_contact_section);
        }

        if (contactsRes.success) {
          setContacts(sortContacts(contactsRes.data || []));
        }
      } catch (error) {
        console.error("Failed to load contact settings:", error);
      }
    };

    initializeData();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    form,
    setForm,
    contacts,
    setContacts,
    newContact,
    setNewContact,
    editContact,
    setEditContact,
    loading,
    setLoading,
    isUpdatingAction,
    setIsUpdatingAction,
    loadSettings,
    loadContacts,
  };
}
