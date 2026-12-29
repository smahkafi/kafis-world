
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Container from "@/components/Container";
import { getPublicExperiences } from "@/services/experienceService";
import ExperienceCard from "./ExperienceCard";
import ExperienceRoadmap from "./ExperienceRoadmap";

export default function Experience() {
  const [experiences, setExperiences] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const experienceRef = useRef(null);

  useEffect(() => {
    const loadExperiences = async () => {
      const res = await getPublicExperiences();

      if (res.success && Array.isArray(res.data)) {
        const sorted = [...res.data].sort(
          (a, b) =>
            (a.order ?? 0) - (b.order ?? 0) ||
            new Date(b.startDate) - new Date(a.startDate)
        );

        setExperiences(sorted);
      }
    };

    loadExperiences();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (experienceRef.current) {
      observer.observe(experienceRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const featuredExperiences = experiences.slice(0, 4);

  return (
    <section
      id="experience"
      ref={experienceRef}
      className="py-20"
    >
      <Container>
        <div
          className={`mb-12 text-center transition-all duration-1000 ease-out ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Professional Experience
          </p>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            My Career Journey
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300">
            My professional journey, work experience, and the skills I have
            developed along the way.
          </p>
        </div>

        {experiences.length > 0 ? (
          <>
            {/* Horizontal Career Roadmap */}
            <div
              className={`mb-16 transition-all delay-100 duration-1000 ease-out ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              <ExperienceRoadmap experiences={experiences} />
            </div>

            {/* Career Journey Cards */}
            <div
              className={`grid gap-6 transition-all delay-150 duration-1000 ease-out md:grid-cols-2 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
            >
              {featuredExperiences.map((experience) => (
                <ExperienceCard
                  key={experience._id}
                  experience={experience}
                />
              ))}
            </div>

            {/* View Full Experience */}
            <div className="mt-10 text-center">
              <Link
                href="/experience"
                className="inline-block cursor-pointer rounded-full bg-blue-600 px-6 py-3 text-white transition-colors hover:bg-blue-700"
              >
                View Full Experience →
              </Link>
            </div>
          </>
        ) : (
          <p className="py-10 text-center text-slate-400">
            Professional experience will be updated soon.
          </p>
        )}
      </Container>
    </section>
  );
}
