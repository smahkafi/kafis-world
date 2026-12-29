export default function CompanyInformation({ formData, onChange }) {
  return (
    <section className="rounded-xl border border-gray-800 bg-[#111B2E] p-5 sm:p-6">
      <h2 className="mb-5 text-lg font-semibold text-cyan-400">
        Company Information
      </h2>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Company Name *
          </label>
          <input
            type="text"
            name="companyName"
            value={formData.companyName}
            onChange={onChange}
            required
            placeholder="Enter company name"
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Designation *
          </label>
          <input
            type="text"
            name="designation"
            value={formData.designation}
            onChange={onChange}
            required
            placeholder="Enter your designation"
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Employment Type
          </label>
          <select
            name="employmentType"
            value={formData.employmentType}
            onChange={onChange}
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          >
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contract</option>
            <option>Internship</option>
            <option>Freelance</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Location
          </label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={onChange}
            placeholder="e.g. Dhaka, Bangladesh / Remote"
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>
      </div>
    </section>
  );
}
