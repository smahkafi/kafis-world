
export default function ExperienceRoadmap({ experiences = [] }) {
  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };

  if (!experiences.length) return null;

  return (
    <div className="w-full pb-4">
      <div className="relative w-full px-4 sm:px-8">
        {/* Roadmap Line */}
        <div className="absolute left-4 right-4 sm:left-8 sm:right-8 top-[7px] h-[2px] bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500" />

        {/* Experience Points */}
        <div className="relative flex w-full">
          {experiences.map((experience) => (
            <div
              key={experience._id}
              className="flex-1 min-w-0"
            >
              {/* Point */}
              <div className="relative z-10 mb-5 flex justify-center">
                <div className="h-4 w-4 shrink-0 rounded-full border-[3px] border-cyan-300 bg-slate-950 shadow-lg shadow-cyan-500/50" />
              </div>

              {/* Experience Information */}
              <div className="px-1 sm:px-2 text-center">
                <p className="mb-2 text-[10px] sm:text-xs font-semibold text-cyan-400">
                  {formatDate(experience.startDate)} –{" "}
                  {experience.currentlyWorking
                    ? "Present"
                    : formatDate(experience.endDate)}
                </p>

                <h4 className="text-xs sm:text-sm font-bold text-white break-words">
                  {experience.companyName}
                </h4>

                <p className="mt-1 text-[10px] sm:text-xs leading-5 text-slate-400 break-words">
                  {experience.designation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
