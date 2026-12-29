export default function EmploymentPeriod({ formData, onChange }) {
  return (
    <section className="rounded-xl border border-gray-800 bg-[#111B2E] p-5 sm:p-6">
      <h2 className="mb-5 text-lg font-semibold text-cyan-400">
        Employment Period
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

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            End Date
          </label>
          <input
            type="date"
            name="endDate"
            value={formData.endDate}
            onChange={onChange}
            disabled={formData.currentlyWorking}
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400 disabled:opacity-40"
          />
        </div>
      </div>

      <label className="mt-5 flex cursor-pointer items-center gap-3 text-sm text-gray-300">
        <input
          type="checkbox"
          name="currentlyWorking"
          checked={formData.currentlyWorking}
          onChange={onChange}
          className="h-4 w-4 accent-cyan-400"
        />
        I currently work here
      </label>
    </section>
  );
}
