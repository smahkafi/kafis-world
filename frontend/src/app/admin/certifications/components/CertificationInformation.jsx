
export default function CertificationInformation({ formData, onChange }) {
  return (
    <section className="rounded-xl border border-gray-800 bg-[#111B2E] p-5 sm:p-6">
      <h2 className="mb-5 text-lg font-semibold text-cyan-400">
        Certification Information
      </h2>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Course / Certification Name *
          </label>
          <input
            type="text"
            name="courseName"
            value={formData.courseName}
            onChange={onChange}
            required
            placeholder="Enter course or certification name"
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Platform / Provider *
          </label>
          <input
            type="text"
            name="provider"
            value={formData.provider}
            onChange={onChange}
            required
            placeholder="e.g. Coursera, Udemy, Google"
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Instructor
          </label>
          <input
            type="text"
            name="instructor"
            value={formData.instructor}
            onChange={onChange}
            placeholder="Enter instructor name (optional)"
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Category
          </label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={onChange}
            placeholder="e.g. Web Development, Programming"
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>
      </div>
    </section>
  );
}
