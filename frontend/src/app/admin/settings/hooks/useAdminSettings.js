
"use client";

import { useEffect, useState } from "react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

export default function useAdminSettings() {
  const [form, setForm] = useState({
    site_name: "",
    logo_url: "",
    favicon_url: "",
    default_og_image: "",
    custom_theme_enabled: false,
    primary_color: "",
    background_color: "",
    text_color: "",
    button_color: "",
    hover_color: "",

    // Homepage Section Visibility
    educationSectionVisible: true,
    certificationsSectionVisible: true,
  });

  const [loading, setLoading] = useState(false);
  const [logoUploading, setLogoUploading] = useState(false);
  const [faviconUploading, setFaviconUploading] = useState(false);
  const [ogUploading, setOgUploading] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const loadSettings = async () => {
      const res = await fetch(`${API_BASE}/settings/public`);
      const data = await res.json();

      if (data.success) {
        setForm({
          site_name: data.data.site_name || "",
          logo_url: data.data.logo_url || "",
          favicon_url: data.data.favicon_url || "",
          default_og_image: data.data.default_og_image || "",
          custom_theme_enabled: data.data.custom_theme_enabled || false,
          primary_color: data.data.primary_color || "#2563eb",
          background_color: data.data.background_color || "#020617",
          text_color: data.data.text_color || "#e5e7eb",
          button_color: data.data.button_color || "#2563eb",
          hover_color: data.data.hover_color || "#1d4ed8",

          // Homepage Section Visibility
          educationSectionVisible:
            data.data.educationSectionVisible ?? true,
          certificationsSectionVisible:
            data.data.certificationsSectionVisible ?? true,
        });
      }
    };

    loadSettings();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleToggle = () => {
    setForm((prev) => ({
      ...prev,
      custom_theme_enabled: !prev.custom_theme_enabled,
    }));
    };
    
    const handleVisibilityToggle = (fieldName) => {
  setForm((prev) => ({
    ...prev,
    [fieldName]: !prev[fieldName],
  }));
};

  const uploadImage = async ({
    file,
    endpoint,
    fieldName,
    allowedTypes,
    maxSize,
    maxSizeText,
    setUploading,
    failedMessage,
  }) => {
    if (!file) return;

    if (!allowedTypes.includes(file.type)) {
      setErrorMessage(
        `Only ${allowedTypes
          .map((type) => type.replace("image/", "").toUpperCase())
          .join(", ")} files are allowed.`
      );
      return;
    }

    if (file.size > maxSize) {
      setErrorMessage(`Image size must be ${maxSizeText} or less.`);
      return;
    }

    const token = localStorage.getItem("token");
    const uploadData = new FormData();
    uploadData.append("image", file);

    try {
      setUploading(true);

      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: uploadData,
      });

      const data = await res.json();

      if (data.success) {
        setForm((prev) => ({
          ...prev,
          [fieldName]: data.data.fullUrl || data.data.path || "",
        }));
      } else {
        setErrorMessage(data.message || failedMessage);
      }
    } catch (error) {
      setErrorMessage(failedMessage);
    } finally {
      setUploading(false);
    }
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];

    await uploadImage({
      file,
      endpoint: "/upload/logo-image",
      fieldName: "logo_url",
      allowedTypes: ["image/jpeg", "image/png", "image/webp"],
      maxSize: 150 * 1024,
      maxSizeText: "150KB",
      setUploading: setLogoUploading,
      failedMessage: "Logo upload failed. Please try again.",
    });

    e.target.value = "";
  };

  const handleFaviconUpload = async (e) => {
    const file = e.target.files?.[0];

    await uploadImage({
      file,
      endpoint: "/upload/favicon-image",
      fieldName: "favicon_url",
      allowedTypes: [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/x-icon",
        "image/vnd.microsoft.icon",
      ],
      maxSize: 100 * 1024,
      maxSizeText: "100KB",
      setUploading: setFaviconUploading,
      failedMessage: "Favicon upload failed. Please try again.",
    });

    e.target.value = "";
  };

  const handleOgUpload = async (e) => {
    const file = e.target.files?.[0];

    await uploadImage({
      file,
      endpoint: "/upload/og-image",
      fieldName: "default_og_image",
      allowedTypes: ["image/jpeg", "image/png", "image/webp"],
      maxSize: 1024 * 1024,
      maxSizeText: "1MB",
      setUploading: setOgUploading,
      failedMessage: "OG image upload failed. Please try again.",
    });

    e.target.value = "";
  };

  const handleRemoveLogo = () => {
    setForm((prev) => ({ ...prev, logo_url: "" }));
  };

  const handleRemoveFavicon = () => {
    setForm((prev) => ({ ...prev, favicon_url: "" }));
  };

  const handleRemoveOgImage = () => {
    setForm((prev) => ({ ...prev, default_og_image: "" }));
  };

  const handleSave = async () => {
    setShowConfirmModal(false);
    setLoading(true);

    const token = localStorage.getItem("token");

    for (const key in form) {
      await fetch(`${API_BASE}/settings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          key,
          value: form[key],
          description: `Website ${key.replaceAll("_", " ")}`,
        }),
      });
    }

    setLoading(false);
    setShowSuccessModal(true);
  };

  return {
    form,
    loading,
    logoUploading,
    faviconUploading,
    ogUploading,
    showConfirmModal,
    showSuccessModal,
    errorMessage,
    setShowConfirmModal,
    setShowSuccessModal,
    setErrorMessage,
    handleChange,
    handleToggle,
    handleLogoUpload,
    handleFaviconUpload,
    handleOgUpload,
    handleRemoveLogo,
    handleRemoveFavicon,
    handleRemoveOgImage,
      handleSave,
    handleVisibilityToggle,
  };
}
