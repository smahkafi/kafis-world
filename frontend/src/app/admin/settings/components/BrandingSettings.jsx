
import BrandingImageField from "./BrandingImageField";

export default function BrandingSettings({
  form,
  handleChange,
  handleLogoUpload,
  handleFaviconUpload,
  handleOgUpload,
  handleRemoveLogo,
  handleRemoveFavicon,
  handleRemoveOgImage,
  logoUploading,
  faviconUploading,
  ogUploading,
}) {
  return (
    <div className="space-y-5">
      {/* Site Name */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-300">
          Site Name
        </label>

        <input
          type="text"
          name="site_name"
          value={form.site_name}
          onChange={handleChange}
          placeholder="Kafi's World"
          className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
        />
      </div>

      {/* Logo */}
      <BrandingImageField
        title="Upload Logo"
        fieldName="logo_url"
        value={form.logo_url}
        onChange={handleChange}
        onUpload={handleLogoUpload}
        onRemove={handleRemoveLogo}
        uploading={logoUploading}
        accept="image/jpeg,image/png,image/webp"
        recommendation="Recommended: 200x200px, square"
        allowedText="Allowed: JPG, PNG, WEBP. Max size: 150KB. Ratio: 1:1 recommended."
        previewLabel="Logo Preview"
        alt="Logo Preview"
        previewType="logo"
      />

      {/* Favicon */}
      <BrandingImageField
        title="Upload Favicon"
        fieldName="favicon_url"
        value={form.favicon_url}
        onChange={handleChange}
        onUpload={handleFaviconUpload}
        onRemove={handleRemoveFavicon}
        uploading={faviconUploading}
        accept="image/jpeg,image/png,image/webp,image/x-icon,image/vnd.microsoft.icon"
        recommendation="Recommended: 64x64px or 32x32px, square"
        allowedText="Allowed: ICO, JPG, PNG, WEBP. Max size: 100KB. Ratio: 1:1 recommended."
        previewLabel="Favicon Preview"
        alt="Favicon Preview"
        previewType="favicon"
      />

      {/* Default OG Image */}
      <BrandingImageField
        title="Upload Default OG Image"
        fieldName="default_og_image"
        value={form.default_og_image}
        onChange={handleChange}
        onUpload={handleOgUpload}
        onRemove={handleRemoveOgImage}
        uploading={ogUploading}
        accept="image/jpeg,image/png,image/webp"
        recommendation="Recommended: 1200x630px"
        allowedText="Allowed: JPG, PNG, WEBP. Max size: 1MB. Ratio: 1.91:1 recommended."
        previewLabel="Default OG Image Preview"
        alt="Default OG Preview"
        previewType="og"
      />
    </div>
  );
}
