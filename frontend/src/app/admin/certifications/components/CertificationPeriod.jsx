
export default function CertificationPeriod({ formData, onChange }) {
  return (
    <section className="rounded-xl border border-gray-800 bg-[#111B2E] p-5 sm:p-6">
      <h2 className="mb-5 text-lg font-semibold text-cyan-400">
        Course Duration & Status
      </h2>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Start Date
          </label>
          <input
            type="date"
            name="startDate"
            value={formData.startDate}
            onChange={onChange}
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>

        {formData.status === "Completed" && (
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Completion Date
            </label>
            <input
              type="date"
              name="completionDate"
              value={formData.completionDate}
              onChange={onChange}
              min={formData.startDate || undefined}
              className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>
        )}

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Course Status *
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={onChange}
            required
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          >
            <option value="Completed">Completed</option>
            <option value="Ongoing">Ongoing</option>
          </select>
        </div>
      </div>
    </section>
  );
}
