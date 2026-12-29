
export default function CertificateUpload({
  preview,
  uploading,
  onUpload,
}) {
  return (
    <section className="rounded-xl border border-gray-800 bg-[#111B2E] p-5 sm:p-6">
      <h2 className="mb-5 text-lg font-semibold text-cyan-400">
        Certificate Upload
      </h2>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="flex h-32 w-44 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-700 bg-[#0B1120]">
          {preview ? (
            <img
              src={preview}
              alt="Certificate preview"
              className="h-full w-full object-contain p-2"
            />
          ) : (
            <span className="text-xs text-gray-500">
              No Certificate
            </span>
          )}
        </div>

        <div className="flex-1">
          <label className="mb-2 block text-sm text-gray-300">
            Upload Certificate Image
          </label>

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={onUpload}
            disabled={uploading}
            className="block w-full text-sm text-gray-400 file:mr-4 file:rounded-lg file:border-0 file:bg-cyan-500 file:px-4 file:py-2 file:font-semibold file:text-[#07111F] hover:file:bg-cyan-400 disabled:opacity-50"
          />

          <p className="mt-2 text-xs text-gray-500">
  JPG, PNG or WEBP. Maximum file size: 2 MB.
</p>

          {uploading && (
            <p className="mt-2 text-xs text-cyan-400">
              Uploading certificate...
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
