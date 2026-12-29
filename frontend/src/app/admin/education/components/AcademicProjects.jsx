
export default function AcademicProjects({ projects = [], onChange }) {
  const addProject = () => {
    onChange([
      ...projects,
      {
        name: "",
        projectType: "Academic",
        description: "",
        technologies: [],
        liveUrl: "",
        githubUrl: "",
        projectImage: "",
      },
    ]);
  };

  const updateProject = (index, field, value) => {
    const updated = projects.map((project, i) =>
      i === index ? { ...project, [field]: value } : project
    );

    onChange(updated);
  };

  const removeProject = (index) => {
    onChange(projects.filter((_, i) => i !== index));
  };

  return (
    <section className="rounded-xl border border-gray-800 bg-[#111B2E] p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-cyan-400">
          Academic Projects
        </h2>

        <button
          type="button"
          onClick={addProject}
          className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-[#07111F] transition hover:bg-cyan-400"
        >
          + Add Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-700 px-4 py-8 text-center">
          <p className="text-sm text-gray-400">
            No academic projects added yet.
          </p>
          <p className="mt-2 text-xs text-gray-500">
            You can add academic, research or final year projects.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {projects.map((project, index) => (
            <div
              key={index}
              className="rounded-xl border border-gray-700 bg-[#0B1120] p-4 sm:p-5"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <h3 className="font-semibold text-white">
                  Project {index + 1}
                </h3>

                <button
                  type="button"
                  onClick={() => removeProject(index)}
                  className="rounded-lg bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-400 transition hover:bg-red-500/20"
                >
                  Remove
                </button>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Project Name *
                  </label>
                  <input
                    type="text"
                    value={project.name || ""}
                    onChange={(e) =>
                      updateProject(index, "name", e.target.value)
                    }
                    placeholder="Enter project name"
                    className="w-full rounded-lg border border-gray-700 bg-[#111B2E] px-4 py-3 text-white outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Project Type
                  </label>
                  <select
                    value={project.projectType || "Academic"}
                    onChange={(e) =>
                      updateProject(index, "projectType", e.target.value)
                    }
                    className="w-full rounded-lg border border-gray-700 bg-[#111B2E] px-4 py-3 text-white outline-none focus:border-cyan-400"
                  >
                    <option value="Academic">Academic</option>
                    <option value="Research">Research</option>
                    <option value="Final Year Project">
                      Final Year Project
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm text-gray-300">
                    Description
                  </label>
                  <textarea
                    value={project.description || ""}
                    onChange={(e) =>
                      updateProject(index, "description", e.target.value)
                    }
                    rows={3}
                    placeholder="Describe this academic project..."
                    className="w-full resize-y rounded-lg border border-gray-700 bg-[#111B2E] px-4 py-3 text-white outline-none focus:border-cyan-400"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm text-gray-300">
                    Technologies
                  </label>
                  <input
                    type="text"
                    value={
                      Array.isArray(project.technologies)
                        ? project.technologies.join(", ")
                        : project.technologies || ""
                    }
                    onChange={(e) =>
                      updateProject(
                        index,
                        "technologies",
                        e.target.value.split(",").map((item) => item.trim()).filter(Boolean)
                      )
                    }
                    placeholder="React, Node.js, MongoDB..."
                    className="w-full rounded-lg border border-gray-700 bg-[#111B2E] px-4 py-3 text-white outline-none focus:border-cyan-400"
                  />
                  <p className="mt-2 text-xs text-gray-500">
                    Separate technologies with commas.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Live URL
                  </label>
                  <input
                    type="url"
                    value={project.liveUrl || ""}
                    onChange={(e) =>
                      updateProject(index, "liveUrl", e.target.value)
                    }
                    placeholder="https://example.com"
                    className="w-full rounded-lg border border-gray-700 bg-[#111B2E] px-4 py-3 text-white outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={project.githubUrl || ""}
                    onChange={(e) =>
                      updateProject(index, "githubUrl", e.target.value)
                    }
                    placeholder="https://github.com/username/project"
                    className="w-full rounded-lg border border-gray-700 bg-[#111B2E] px-4 py-3 text-white outline-none focus:border-cyan-400"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm text-gray-300">
                    Project Image URL
                  </label>
                  <input
                    type="url"
                    value={project.projectImage || ""}
                    onChange={(e) =>
                      updateProject(index, "projectImage", e.target.value)
                    }
                    placeholder="Project image URL (optional)"
                    className="w-full rounded-lg border border-gray-700 bg-[#111B2E] px-4 py-3 text-white outline-none focus:border-cyan-400"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
