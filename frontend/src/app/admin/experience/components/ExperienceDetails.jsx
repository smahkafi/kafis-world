export default function ExperienceDetails({ formData, onChange }) {
  return (
    <section className="rounded-xl border border-gray-800 bg-[#111B2E] p-5 sm:p-6">
      <h2 className="mb-5 text-lg font-semibold text-cyan-400">
        Experience Details
      </h2>

      <div className="space-y-5">
        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Short Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={onChange}
            rows={4}
            placeholder="Write a brief overview of your role..."
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Responsibilities
          </label>
          <textarea
            name="responsibilities"
            value={formData.responsibilities}
            onChange={onChange}
            rows={5}
            placeholder="Enter one responsibility per line"
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
          <p className="mt-1 text-xs text-gray-500">
            Write each responsibility on a separate line.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Achievements
          </label>
          <textarea
            name="achievements"
            value={formData.achievements}
            onChange={onChange}
            rows={4}
            placeholder="Enter one achievement per line"
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
          <p className="mt-1 text-xs text-gray-500">
            Write each achievement on a separate line.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Technologies / Tools
          </label>
          <input
            type="text"
            name="technologies"
            value={formData.technologies}
            onChange={onChange}
            placeholder="e.g. React, Node.js, Jira, Google Analytics"
            className="w-full rounded-lg border border-gray-700 bg-[#0B1120] px-4 py-3 text-white outline-none focus:border-cyan-400"
          />
          <p className="mt-1 text-xs text-gray-500">
            Separate technologies with commas.
          </p>
        </div>
      </div>
    </section>
  );
}
