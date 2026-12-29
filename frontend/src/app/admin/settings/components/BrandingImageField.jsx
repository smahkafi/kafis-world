
export default function BrandingImageField({
  title,
  fieldName,
  value,
  onChange,
  onUpload,
  onRemove,
  uploading,
  accept,
  recommendation,
  allowedText,
  previewLabel,
  alt,
  previewType = "square",
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-300">
        {title}
      </label>

      <div className="rounded-2xl border border-white/10 bg-slate-900 p-4">
        <input
          type="file"
          accept={accept}
          onChange={onUpload}
          disabled={uploading}
          className="w-full cursor-pointer rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 outline-none file:mr-4 file:rounded-xl file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-bold file:text-white hover:file:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        />

        <p className="mt-3 text-xs leading-5 text-slate-400">
          {recommendation}
        </p>

        <p className="text-xs leading-5 text-slate-500">
          {allowedText}
        </p>

        {uploading && (
          <p className="mt-3 text-sm font-semibold text-blue-300">
            Uploading {title.replace("Upload ", "").toLowerCase()}...
          </p>
        )}
      </div>

      <div className="mt-5">
        <label className="mb-2 block text-sm font-semibold text-slate-300">
          {previewLabel} URL / Path
        </label>

        <input
          type="text"
          name={fieldName}
          value={value}
          onChange={onChange}
          placeholder="Enter image URL or path"
          className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
        />
      </div>

      {value && (
        <div className="mt-5 rounded-2xl border border-white/10 bg-slate-900 p-5">
          <label className="mb-3 block text-sm font-semibold text-slate-300">
            {previewLabel}
          </label>

          {previewType === "og" ? (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                <img
                  src={value}
                  alt={alt}
                  className="aspect-[1200/630] w-full object-cover"
                />
              </div>

              <button
                type="button"
                onClick={onRemove}
                className="rounded-2xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
              >
                Remove OG Image
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-4">
              <div
                className={`flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-3 ${
                  previewType === "favicon" ? "h-16 w-16" : "h-20 w-20"
                }`}
              >
                <img
                  src={value}
                  alt={alt}
                  className="h-full w-full object-contain"
                />
              </div>

              <button
                type="button"
                onClick={onRemove}
                className="rounded-2xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
              >
                Remove {previewType === "favicon" ? "Favicon" : "Logo"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
