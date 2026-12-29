
export default function EducationPublishing({
  formData,
  onChange,
  uploading,
  isCreating,
  onCancel,
  submitLabel = "Save Education",
}) {
  return (
    <section className="rounded-xl border border-gray-800 bg-[#111B2E] p-5 sm:p-6">
      <h2 className="mb-5 text-lg font-semibold text-cyan-400">
        Publishing Settings
      </h2>

      <label className="flex cursor-pointer items-center gap-3 text-sm text-gray-300">
        <input
          type="checkbox"
          name="isVisible"
          checked={formData.isVisible}
          onChange={onChange}
          className="h-4 w-4 accent-cyan-500"
        />
        Show this education record on portfolio
      </label>

      <p className="mt-2 text-xs text-gray-500">
        You can hide or show this record anytime from the Education Admin Panel.
      </p>

      <div className="mt-6 flex flex-col-reverse gap-3 border-t border-gray-800 pt-5 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          disabled={isCreating || uploading}
          className="rounded-lg border border-gray-700 px-5 py-3 text-sm font-semibold text-gray-300 transition hover:bg-gray-800 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isCreating || uploading}
          className="rounded-lg bg-cyan-500 px-6 py-3 text-sm font-semibold text-[#07111F] transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isCreating ? "Saving..." : submitLabel}
        </button>
      </div>
    </section>
  );
}
