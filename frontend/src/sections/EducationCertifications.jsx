
"use client";

import { useEffect, useState } from "react";
import Container from "@/components/Container";
import { getPublicEducations } from "@/services/educationService";
import { getPublicCertifications } from "@/services/certificationService";

export default function EducationCertifications({
  showEducation = true,
  showCertifications = true,
}) {
  const [activeTab, setActiveTab] = useState(
    showEducation ? "education" : "certifications"
  );
  const [educations, setEducations] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    const fetchData = async () => {
      try {
        const [educationResponse, certificationResponse] =
          await Promise.all([
            showEducation
              ? getPublicEducations()
              : Promise.resolve({ success: true, data: [] }),
            showCertifications
              ? getPublicCertifications()
              : Promise.resolve({ success: true, data: [] }),
          ]);

        if (!isActive) return;

        if (showEducation) {
          if (educationResponse?.success) {
            setEducations(
              (educationResponse.data || [])
                .filter((item) => item.isVisible !== false)
                .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
            );
          } else {
            setEducations([]);
            throw new Error("Failed to load education records.");
          }
        }

        if (showCertifications) {
          if (certificationResponse?.success) {
            setCertifications(
              (certificationResponse.data || [])
                .filter((item) => item.isVisible !== false)
                .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
            );
          } else {
            setCertifications([]);
            throw new Error("Failed to load certifications.");
          }
        }
      } catch (err) {
        if (isActive) {
          console.error("Education & Certifications fetch error:", err);
          setError("Unable to load education and certifications.");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isActive = false;
    };
  }, [showEducation, showCertifications]);

  if (!showEducation && !showCertifications) {
    return null;
  }

  const showTabs = showEducation && showCertifications;

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };

  const getDateRange = (startDate, endDate, isOngoing = false) => {
    const start = formatDate(startDate);
    const end = isOngoing ? "Present" : formatDate(endDate);

    if (!start && !end) return "";

    return `${start}${start && end ? " – " : ""}${end}`;
  };

  const sectionTitle =
    showEducation && showCertifications
      ? "Education & Certifications"
      : showEducation
        ? "Education"
        : "Certifications";

  const visibleEducation = activeTab === "education" && showEducation;
  const visibleCertifications =
    activeTab === "certifications" && showCertifications;

  return (
    <section id="education-certifications" className="py-20">
      <Container>
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Academic Background
          </p>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            {sectionTitle}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 md:text-base">
            My academic journey, professional training, and continuous
            learning experiences.
          </p>
        </div>

        {showTabs && (
          <div className="mb-10 flex justify-center">
            <div className="inline-flex rounded-xl border border-slate-700 bg-slate-900 p-1">
              <button
                type="button"
                onClick={() => setActiveTab("education")}
                className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-all ${
                  activeTab === "education"
                    ? "bg-cyan-500 text-slate-950"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Education
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("certifications")}
                className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-all ${
                  activeTab === "certifications"
                    ? "bg-cyan-500 text-slate-950"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Certifications & Courses
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-2xl border border-slate-700/70 bg-slate-900/70 p-6"
              >
                <div className="mb-4 h-5 w-2/3 rounded bg-slate-700" />
                <div className="mb-3 h-4 w-1/2 rounded bg-slate-800" />
                <div className="h-20 rounded bg-slate-800" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-8 text-center">
            <p className="text-sm text-red-400">{error}</p>
          </div>
        ) : (
          <>
            {visibleEducation && (
              <div className="grid gap-6 md:grid-cols-2">
                {educations.length > 0 ? (
                  educations.map((education) => (
                    <article
                      key={education._id}
                      className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-950/20"
                    >
                      <div className="mb-5 flex items-start gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-700 bg-slate-800">
                          {education.institutionLogo ? (
                            <img
                              src={education.institutionLogo}
                              alt={`${education.institution} logo`}
                              className="h-full w-full object-contain p-1"
                            />
                          ) : (
                            <span className="text-xl font-bold text-cyan-400">
                              {education.institution?.charAt(0)?.toUpperCase()}
                            </span>
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3 className="text-lg font-bold text-white">
                            {education.degree}
                          </h3>

                          <p className="mt-1 text-sm font-medium text-cyan-400">
                            {education.institution}
                          </p>

                          {education.department && (
                            <p className="mt-1 text-xs text-slate-400">
                              {education.department}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mb-4 flex flex-wrap gap-2 text-xs">
                        {education.currentlyStudying && (
                          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-emerald-400">
                            Currently Studying
                          </span>
                        )}
                      </div>

                      <p className="mb-4 text-sm text-slate-400">
                        {getDateRange(
                          education.startDate,
                          education.endDate,
                          education.currentlyStudying
                        )}
                      </p>

                      {education.description && (
                        <p className="mb-4 text-sm leading-7 text-slate-300">
                          {education.description}
                        </p>
                      )}

                      {education.achievements?.length > 0 && (
                        <div className="mt-5">
                          <h4 className="mb-3 text-sm font-semibold text-white">
                            Achievements
                          </h4>

                          <ul className="space-y-2">
                            {education.achievements.map(
                              (achievement, index) => (
                                <li
                                  key={index}
                                  className="flex gap-2 text-sm text-slate-400"
                                >
                                  <span className="text-cyan-400">•</span>
                                  {achievement}
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                      )}

                      {education.projects?.length > 0 && (
                        <div className="mt-6 border-t border-slate-700 pt-5">
                          <h4 className="mb-3 text-sm font-semibold text-white">
                            Academic Projects
                          </h4>

                          <div className="space-y-4">
                            {education.projects.map((project, index) => (
                              <div
                                key={project._id || index}
                                className="rounded-xl border border-slate-700/70 bg-slate-800/50 p-4"
                              >
                                <h5 className="font-semibold text-cyan-400">
                                  {project.name}
                                </h5>

                                {project.projectType && (
                                  <p className="mt-1 text-xs text-slate-500">
                                    {project.projectType}
                                  </p>
                                )}

                                {project.description && (
                                  <p className="mt-2 text-sm leading-6 text-slate-400">
                                    {project.description}
                                  </p>
                                )}

                                {project.technologies?.length > 0 && (
                                  <div className="mt-3 flex flex-wrap gap-2">
                                    {project.technologies.map(
                                      (technology, techIndex) => (
                                        <span
                                          key={techIndex}
                                          className="rounded-full bg-cyan-500/10 px-2.5 py-1 text-xs text-cyan-300"
                                        >
                                          {technology}
                                        </span>
                                      )
                                    )}
                                  </div>
                                )}

                                <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold">
                                  {project.liveUrl && (
                                    <a
                                      href={project.liveUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-cyan-400 hover:text-cyan-300"
                                    >
                                      Live Project ↗
                                    </a>
                                  )}

                                  {project.githubUrl && (
                                    <a
                                      href={project.githubUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-slate-300 hover:text-white"
                                    >
                                      GitHub ↗
                                    </a>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </article>
                  ))
                ) : (
                  <div className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-8 text-center md:col-span-2">
                    <p className="text-sm text-slate-400">
                      No education records available yet.
                    </p>
                  </div>
                )}
              </div>
            )}

            {visibleCertifications && (
              <div className="grid gap-6 md:grid-cols-2">
                {certifications.length > 0 ? (
                  certifications.map((certification) => (
                    <article
                      key={certification._id}
                      className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-950/20"
                    >
                      <div className="mb-5">
                        <div className="mb-3 flex flex-wrap items-center gap-2">
                          {certification.category && (
                            <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
                              {certification.category}
                            </span>
                          )}

                          {certification.status && (
                            <span
                              className={`rounded-full px-3 py-1 text-xs ${
                                certification.status === "Completed"
                                  ? "bg-emerald-500/10 text-emerald-400"
                                  : "bg-amber-500/10 text-amber-400"
                              }`}
                            >
                              {certification.status}
                            </span>
                          )}
                        </div>

                        <h3 className="text-lg font-bold text-white">
                          {certification.courseName}
                        </h3>

                        <p className="mt-1 text-sm font-medium text-cyan-400">
                          {certification.provider}
                        </p>

                        {certification.instructor && (
                          <p className="mt-1 text-xs text-slate-400">
                            Instructor: {certification.instructor}
                          </p>
                        )}
                      </div>

                      <p className="mb-4 text-sm text-slate-400">
                        {getDateRange(
                          certification.startDate,
                          certification.completionDate
                        )}
                      </p>

                      {certification.description && (
                        <p className="mb-4 text-sm leading-7 text-slate-300">
                          {certification.description}
                        </p>
                      )}

                      {certification.skills?.length > 0 && (
                        <div className="mt-5">
                          <h4 className="mb-3 text-sm font-semibold text-white">
                            Skills Learned
                          </h4>

                          <div className="flex flex-wrap gap-2">
                            {certification.skills.map((skill, index) => (
                              <span
                                key={index}
                                className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {(certification.credentialId ||
                        certification.verificationUrl ||
                        certification.certificateFile) && (
                        <div className="mt-5 border-t border-slate-700 pt-4">
                          {certification.credentialId && (
                            <p className="mb-3 text-xs text-slate-400">
                              Credential ID:{" "}
                              <span className="text-slate-300">
                                {certification.credentialId}
                              </span>
                            </p>
                          )}

                          <div className="flex flex-wrap gap-4 text-sm font-semibold">
                            {certification.verificationUrl && (
                              <a
                                href={certification.verificationUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-cyan-400 hover:text-cyan-300"
                              >
                                Verify Certificate ↗
                              </a>
                            )}

                            {certification.certificateFile && (
                              <a
                                href={certification.certificateFile}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-slate-300 hover:text-white"
                              >
                                View Certificate ↗
                              </a>
                            )}
                          </div>
                        </div>
                      )}
                    </article>
                  ))
                ) : (
                  <div className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-8 text-center md:col-span-2">
                    <p className="text-sm text-slate-400">
                      No certifications or courses available yet.
                    </p>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </Container>
    </section>
  );
}
