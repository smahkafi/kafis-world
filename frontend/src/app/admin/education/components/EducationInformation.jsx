
export default function EducationInformation({ formData, onChange }) {
  return (
    <section className="rounded-xl border border-gray-800 bg-[#111B2E] p-5 sm:p-6">
      <h2 className="mb-5 text-lg font-semibold text-cyan-400">
        Education Information
      </h2>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Degree / Qualification *
          </label>
          <input
            type="text"
            name="degree"
            value={formData.degree}
            onChange={onChange}
            required
            placeholder="e.g. BSc in Computer Science & Engineering"
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Institution Name *
          </label>
          <input
            type="text"
            name="institution"
            value={formData.institution}
            onChange={onChange}
            required
            placeholder="Enter institution name"
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Department / Subject
          </label>
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={onChange}
            placeholder="e.g. Computer Science & Engineering"
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>
      </div>
    </section>
  );
}
