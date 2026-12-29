
import Image from "next/image";
import Link from "next/link";

function formatDate(date) {
  if (!date) return "";

  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

export default function ExperienceDetail({ experience }) {
  const {
    companyName,
    designation,
    employmentType,
    startDate,
    endDate,
    currentlyWorking,
    companyLogo,
    location,
    description,
    responsibilities = [],
    achievements = [],
    technologies = [],
  } = experience;

  const duration = `${formatDate(startDate)} – ${
    currentlyWorking ? "Present" : formatDate(endDate)
  }`;

  return (
    <main className="min-h-screen bg-slate-950 pb-20 pt-28">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <div className="mb-8">
          <Link
            href="/experience"
            className="text-sm font-medium text-cyan-400 transition hover:text-cyan-300"
          >
            ← Back to All Experiences
          </Link>
        </div>

        <article className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-700 bg-white">
              {companyLogo ? (
                <Image
                  src={companyLogo}
                  alt={`${companyName} logo`}
                  width={64}
                  height={64}
                  unoptimized
                  className="h-full w-full object-contain p-1"
                />
              ) : (
                <span className="text-2xl font-bold text-cyan-500">
                  {companyName?.charAt(0)?.toUpperCase()}
                </span>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h1 className="text-xl font-bold text-white sm:text-2xl">
                {designation}
              </h1>

              <p className="mt-1 text-lg font-semibold text-cyan-400">
                {companyName}
              </p>

              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                {employmentType && (
                  <span className="rounded-full bg-blue-500/10 px-3 py-1 text-blue-300">
                    {employmentType}
                  </span>
                )}

                {location && (
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-slate-300">
                    {location}
                  </span>
                )}
              </div>

              <p className="mt-3 text-sm text-slate-400">{duration}</p>
            </div>
          </div>

          {description && (
            <p className="mt-6 whitespace-pre-line text-sm leading-7 text-slate-300">
              {description}
            </p>
          )}

          {responsibilities.length > 0 && (
            <section className="mt-7">
              <h2 className="mb-3 text-lg font-bold text-white">
                Responsibilities
              </h2>

              <ul className="space-y-2">
                {responsibilities.map((item, index) => (
                  <li
                    key={index}
                    className="flex gap-3 text-sm leading-6 text-slate-300"
                  >
                    <span className="text-cyan-400">▹</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {achievements.length > 0 && (
            <section className="mt-7">
              <h2 className="mb-3 text-lg font-bold text-white">
                Achievements
              </h2>

              <ul className="space-y-2">
                {achievements.map((item, index) => (
                  <li
                    key={index}
                    className="flex gap-3 text-sm leading-6 text-slate-300"
                  >
                    <span className="text-cyan-400">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {technologies.length > 0 && (
            <section className="mt-7">
              <h2 className="mb-3 text-lg font-bold text-white">
                Skills & Technologies
              </h2>

              <div className="flex flex-wrap gap-2">
                {technologies.map((technology, index) => (
                  <span
                    key={index}
                    className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-cyan-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </main>
  );
}
