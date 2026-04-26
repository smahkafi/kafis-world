export default function ProjectCard({ title, description, techStack = [] }) {
  return (
    <div className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="mb-5 h-32 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700"></div>

      <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-gray-600">
        {description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}