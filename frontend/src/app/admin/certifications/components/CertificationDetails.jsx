
export default function CertificationDetails({ formData, onChange }) {
  return (
    <section className="rounded-xl border border-gray-800 bg-[#111B2E] p-5 sm:p-6">
      <h2 className="mb-5 text-lg font-semibold text-cyan-400">
        Certification Details
      </h2>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Credential ID
          </label>
          <input
            type="text"
            name="credentialId"
            value={formData.credentialId}
            onChange={onChange}
            placeholder="Enter credential ID (optional)"
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Verification URL
          </label>
          <input
            type="url"
            name="verificationUrl"
            value={formData.verificationUrl}
            onChange={onChange}
            placeholder="https://example.com/verify"
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm text-gray-300">
            Skills Learned
          </label>
          <input
            type="text"
            name="skills"
            value={formData.skills}
            onChange={onChange}
            placeholder="e.g. React, Node.js, API Development (comma separated)"
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
          <p className="mt-2 text-xs text-gray-500">
            Separate multiple skills using commas.
          </p>
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm text-gray-300">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={onChange}
            rows={4}
            placeholder="Write a short description about this course or certification..."
            className="w-full resize-y rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>
      </div>
    </section>
  );
}
