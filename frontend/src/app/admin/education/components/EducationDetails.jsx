
export default function EducationDetails({ formData, onChange }) {
  return (
    <section className="rounded-xl border border-gray-800 bg-[#111B2E] p-5 sm:p-6">
      <h2 className="mb-5 text-lg font-semibold text-cyan-400">
        Education Details
      </h2>

      <div className="space-y-5">
        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={onChange}
            rows={5}
            placeholder="Describe your academic journey, learning experience and relevant details..."
            className="w-full resize-y rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Academic Achievements
          </label>
          <textarea
            name="achievements"
            value={formData.achievements}
            onChange={onChange}
            rows={4}
            placeholder="Enter each achievement on a new line..."
            className="w-full resize-y rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
          <p className="mt-2 text-xs text-gray-500">
            Enter one achievement per line. This field is optional.
          </p>
        </div>
      </div>
    </section>
  );
}
