"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Container from "@/components/Container";
import { getPublicCaseStudies } from "@/services/caseStudyService";
import { getBackendBaseUrl } from "@/services/settingsService";

const DEFAULT_CASE_STUDY_IMAGE = "/images/default-case-study.png";
const BACKEND_BASE_URL = getBackendBaseUrl();

function getImageUrl(image) {
  if (!image || image.trim() === "") {
    return DEFAULT_CASE_STUDY_IMAGE;
  }

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  if (image.startsWith("/uploads")) {
    return `${BACKEND_BASE_URL}${image}`;
  }

  return image;
}

export default function FeaturedCaseStudies() {
  const [caseStudies, setCaseStudies] = useState([]);

  useEffect(() => {
    const loadCaseStudies = async () => {
      const res = await getPublicCaseStudies();

      if (res.success && Array.isArray(res.data)) {
        const sortedCaseStudies = res.data
          .sort((a, b) => {
            if (a.featured !== b.featured) {
              return a.featured ? -1 : 1;
            }

            return (a.order || 0) - (b.order || 0);
          })
          .slice(0, 3);

        setCaseStudies(sortedCaseStudies);
      }
    };

    loadCaseStudies();
  }, []);

  if (!caseStudies.length) {
    return null;
  }

  return (
    <section id="caseStudies" className="py-20">
      <Container>
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Case Studies
          </p>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Featured Case Studies
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300">
            Practical breakdowns of real-world problems, solutions, and outcomes.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {caseStudies.map((caseStudy) => (
            <Link
              key={caseStudy._id}
              href={`/case-studies/${caseStudy.slug}`}
              className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/60 hover:bg-slate-900"
            >
              <div className="h-56 overflow-hidden bg-slate-800">
                <img
                  src={getImageUrl(caseStudy.image)}
                  alt={caseStudy.title || "Case study image"}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
                  {caseStudy.subtitle || "Case Study"}
                </p>

                <h3 className="text-xl font-bold leading-snug text-white">
                  {caseStudy.title}
                </h3>

                <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-300">
                  {caseStudy.overview ||
                    "Explore the problem, solution, and outcome of this real-world project."}
                </p>

                <div className="mt-6 inline-flex items-center text-sm font-semibold text-cyan-300 transition-colors group-hover:text-cyan-200">
                  View Case Study →
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/case-studies">
            <button className="cursor-pointer rounded-full bg-blue-600 px-6 py-3 text-white hover:bg-blue-700">
              View All Case Studies →
            </button>
          </Link>
        </div>
      </Container>
    </section>
  );
}