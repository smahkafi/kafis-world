
import { saveSetting } from "@/services/settingsService";

export default function useContactHeaderActions({
  form,
  setForm,
  setLoading,
  closeModal,
  showSuccess,
  showError,
}) {
  const handleHeaderChange = (e) => {
    setForm((prev) => ({
      ...prev,
      header: {
        ...prev.header,
        [e.target.name]: e.target.value,
      },
    }));
  };

  const handleSaveHeader = async () => {
    setLoading(true);

    try {
      const res = await saveSetting({
        key: "home_contact_section",
        value: form,
        description: "Home Contact Section Settings",
      });

      closeModal();

      if (res.success) {
        showSuccess("Contact settings saved successfully.");
      } else {
        showError(res.message || "Contact settings save failed.");
      }
    } catch (error) {
      closeModal();
      showError(error.message || "Contact settings save failed.");
    } finally {
      setLoading(false);
    }
  };

  return {
    handleHeaderChange,
    handleSaveHeader,
  };
}
