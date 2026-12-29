
import Image from "next/image";
import Link from "next/link";

export default function ExperienceCard({ experience }) {
  const {
    _id,
    companyName,
    designation,
    employmentType,
    startDate,
    endDate,
    currentlyWorking,
    companyLogo,
    location,
    description,
  } = experience;

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };

  return (
    <Link
      href={`/experience/${_id}`}
      className="group block rounded-2xl border border-slate-700/70 bg-slate-900/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-950/20"
    >
      <div className="mb-5 flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-700 bg-slate-800">
          {companyLogo ? (
            <Image
              src={companyLogo}
              alt={`${companyName} logo`}
              width={56}
              height={56}
              unoptimized
              className="h-full w-full object-contain p-1"
            />
          ) : (
            <span className="text-xl font-bold text-cyan-400">
              {companyName?.charAt(0)?.toUpperCase()}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-bold text-white transition-colors group-hover:text-cyan-400">
            {companyName}
          </h3>

          <p className="mt-1 text-sm font-medium text-cyan-400">
            {designation}
          </p>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-blue-500/10 px-3 py-1 text-blue-300">
          {employmentType}
        </span>

        {location && (
          <span className="rounded-full bg-slate-800 px-3 py-1 text-slate-300">
            {location}
          </span>
        )}
      </div>

      <p className="mb-3 text-sm text-slate-400">
        {formatDate(startDate)} –{" "}
        {currentlyWorking ? "Present" : formatDate(endDate)}
      </p>

      <p className="line-clamp-3 text-sm leading-7 text-slate-300">
        {description}
      </p>

      <span className="mt-5 inline-block text-sm font-semibold text-cyan-400 transition-transform group-hover:translate-x-1">
        View Details →
      </span>
    </Link>
  );
}
