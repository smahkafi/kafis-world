
import { useState } from "react";

export default function useContactModal() {
  const [modal, setModal] = useState({
    type: "",
    title: "",
    message: "",
    action: null,
  });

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

  return {
    modal,
    closeModal,
    showSuccess,
    showError,
    showConfirm,
  };
}
