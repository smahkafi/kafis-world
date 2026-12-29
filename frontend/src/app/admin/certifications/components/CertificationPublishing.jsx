
export default function CertificationPublishing({
  formData,
  onChange,
  onCancel,
  isCreating,
  uploading,
}) {
  return (
    <section className="rounded-xl border border-gray-800 bg-[#111B2E] p-5 sm:p-6">
      <h2 className="mb-5 text-lg font-semibold text-cyan-400">
        Publishing Settings
      </h2>

      <label className="flex cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          name="isVisible"
          checked={formData.isVisible}
          onChange={onChange}
          className="h-4 w-4 accent-cyan-400"
        />
        <span className="text-sm text-gray-300">
          Show this certification on homepage
        </span>
      </label>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-gray-700 px-5 py-3 text-sm font-medium text-gray-300 transition hover:bg-gray-800"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isCreating || uploading}
          className="rounded-lg bg-cyan-500 px-6 py-3 text-sm font-semibold text-[#07111F] transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isCreating ? "Saving..." : "Save Certification"}
        </button>
      </div>
    </section>
  );
}
