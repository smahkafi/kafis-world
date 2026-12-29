
export default function EducationPeriod({ formData, onChange }) {
  return (
    <section className="rounded-xl border border-gray-800 bg-[#111B2E] p-5 sm:p-6">
      <h2 className="mb-5 text-lg font-semibold text-cyan-400">
        Study Period
      </h2>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Start Date *
          </label>
          <input
            type="date"
            name="startDate"
            value={formData.startDate}
            onChange={onChange}
            required
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>

        {!formData.currentlyStudying && (
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              End Date
            </label>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={onChange}
              min={formData.startDate || undefined}
              className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>
        )}
      </div>

      <label className="mt-5 flex cursor-pointer items-center gap-3 text-sm text-gray-300">
        <input
          type="checkbox"
          name="currentlyStudying"
          checked={formData.currentlyStudying}
          onChange={onChange}
          className="h-4 w-4 accent-cyan-500"
        />
        Currently Studying
      </label>

      {formData.currentlyStudying && (
        <p className="mt-3 text-xs text-cyan-400">
          End date will remain empty while currently studying.
        </p>
      )}
    </section>
  );
}
