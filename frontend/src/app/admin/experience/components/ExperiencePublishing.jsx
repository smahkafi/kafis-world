
export default function ExperiencePublishing({
  formData,
  onChange,
  uploading,
  isCreating,
  onCancel,
  submitLabel = "Save Experience",
}) {
  return (
    <>
      <section className="rounded-xl border border-gray-800 bg-[#111B2E] p-5 sm:p-6">
        <h2 className="mb-4 text-lg font-semibold text-cyan-400">
          Publishing
        </h2>

        <label className="flex cursor-pointer items-center gap-3 text-sm text-gray-300">
          <input
            type="checkbox"
            name="isVisible"
            checked={formData.isVisible}
            onChange={onChange}
            className="h-4 w-4 accent-cyan-400"
          />
          Show this experience on the public portfolio
        </label>
      </section>

      <div className="flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-gray-700 px-6 py-3 text-sm text-gray-300 transition hover:bg-gray-800"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={uploading || isCreating}
          className="rounded-lg bg-cyan-500 px-6 py-3 text-sm font-semibold text-[#07111F] transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isCreating ? "Saving..." : submitLabel}
        </button>
      </div>
    </>
  );
}
