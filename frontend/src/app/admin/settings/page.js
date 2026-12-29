
"use client";

import useAdminSettings from "./hooks/useAdminSettings";

import SettingsHeader from "./components/SettingsHeader";
import BrandingSettings from "./components/BrandingSettings";
import ThemeSettings from "./components/ThemeSettings";
import VisibilitySettings from "./components/VisibilitySettings";
import SettingsPreview from "./components/SettingsPreview";
import SettingsModals from "./components/SettingsModals";

export default function AdminSettingsPage() {
  const {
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
    handleVisibilityToggle,
    handleLogoUpload,
    handleFaviconUpload,
    handleOgUpload,
    handleRemoveLogo,
    handleRemoveFavicon,
    handleRemoveOgImage,
    handleSave,
  } = useAdminSettings();

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <SettingsHeader />

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Settings */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/20 lg:col-span-2">
            <h2 className="mb-6 text-xl font-bold">
              General Settings
            </h2>

            <div className="space-y-5">
              <BrandingSettings
                form={form}
                handleChange={handleChange}
                handleLogoUpload={handleLogoUpload}
                handleFaviconUpload={handleFaviconUpload}
                handleOgUpload={handleOgUpload}
                handleRemoveLogo={handleRemoveLogo}
                handleRemoveFavicon={handleRemoveFavicon}
                handleRemoveOgImage={handleRemoveOgImage}
                logoUploading={logoUploading}
                faviconUploading={faviconUploading}
                ogUploading={ogUploading}
              />

              <ThemeSettings
                form={form}
                handleChange={handleChange}
                handleToggle={handleToggle}
              />

              {/* Homepage Visibility */}
              <VisibilitySettings
                form={form}
                handleVisibilityToggle={handleVisibilityToggle}
              />

              <button
                type="button"
                onClick={() => setShowConfirmModal(true)}
                disabled={loading}
                className="rounded-2xl bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Saving..." : "Save Settings"}
              </button>
            </div>
          </div>

          {/* Preview */}
          <SettingsPreview form={form} />
        </div>
      </div>

      {/* Modals */}
      <SettingsModals
        showConfirmModal={showConfirmModal}
        setShowConfirmModal={setShowConfirmModal}
        showSuccessModal={showSuccessModal}
        setShowSuccessModal={setShowSuccessModal}
        errorMessage={errorMessage}
        setErrorMessage={setErrorMessage}
        handleSave={handleSave}
      />
    </div>
  );
}
