
export default function VisibilitySettings({
  form,
  handleVisibilityToggle,
}) {
  const visibilityOptions = [
    {
      name: "educationSectionVisible",
      title: "Education Section",
      description:
        "Homepage-এ Education information এবং academic projects দেখাবে।",
    },
    {
      name: "certificationsSectionVisible",
      title: "Certifications & Courses",
      description:
        "Homepage-এ Certifications, Training এবং Courses দেখাবে।",
    },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-bold text-white">
          Homepage Visibility
        </h3>

        <p className="mt-1 text-sm text-slate-400">
          Homepage-এ Education এবং Certifications section
          আলাদাভাবে show বা hide করতে পারবে।
        </p>
      </div>

      <div className="space-y-3">
        {visibilityOptions.map((option) => (
          <div
            key={option.name}
            className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-slate-900 p-5"
          >
            <div>
              <h4 className="font-semibold text-white">
                {option.title}
              </h4>

              <p className="mt-1 text-sm text-slate-400">
                {option.description}
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={Boolean(form[option.name])}
              onClick={() => handleVisibilityToggle(option.name)}
              className={`relative h-8 w-16 shrink-0 rounded-full transition ${
                form[option.name]
                  ? "bg-green-500"
                  : "bg-slate-600"
              }`}
            >
              <span
                className={`absolute top-1 h-6 w-6 rounded-full bg-white transition ${
                  form[option.name] ? "left-9" : "left-1"
                }`}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
