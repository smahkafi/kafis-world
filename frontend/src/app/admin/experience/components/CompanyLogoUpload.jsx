export default function CompanyLogoUpload({
  preview,
  uploading,
  onUpload,
}) {
  return (
    <section className="rounded-xl border border-gray-800 bg-[#111B2E] p-5 sm:p-6">
      <h2 className="mb-5 text-lg font-semibold text-cyan-400">
        Company Logo
      </h2>

      <div className="flex flex-wrap items-center gap-5">
        {preview ? (
          <img
            src={preview}
            alt="Company logo preview"
            className="h-20 w-20 rounded-xl border border-gray-700 bg-white object-contain p-2"
          />
        ) : (
          <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-dashed border-gray-600 bg-[#0B1120] text-xs text-gray-500">
            No Logo
          </div>
        )}

        <div>
          <label className="inline-flex cursor-pointer items-center rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300 transition hover:bg-cyan-500/20">
            {uploading ? "Uploading..." : "Upload Company Logo"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={onUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>

          <p className="mt-2 text-xs text-gray-500">
            JPG, PNG or WEBP. Maximum size 150 KB.
          </p>
        </div>
      </div>
    </section>
  );
}
