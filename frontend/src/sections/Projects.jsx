"use client";

import { useEffect, useRef, useState } from "react";
import { getPublicProjects } from "@/services/projectService";
import ProjectCard from "@/components/ProjectCard";
import Container from "@/components/Container";
import Link from "next/link";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const projectsRef = useRef(null);

  useEffect(() => {
    const loadProjects = async () => {
      const res = await getPublicProjects();

      if (res.success) {
        const featured = res.data
          .filter((p) => p.featured)
          .sort((a, b) => a.order - b.order)
          .slice(0, 3);

        setProjects(featured);
      }
    };

    loadProjects();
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

    if (projectsRef.current) {
      observer.observe(projectsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={projectsRef} className="py-20">
      <Container>
        <div
          className={`mb-12 text-center transition-all duration-1000 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Projects
          </p>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Featured Projects
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300">
            A selected collection of my practical work, including SaaS support,
            full-stack development, product-focused systems, and real-world
            problem-solving projects.
          </p>
        </div>

        <div
          className={`grid gap-6 transition-all delay-150 duration-1000 ease-out md:grid-cols-3 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>

        <div
          className={`mt-10 text-center transition-all delay-300 duration-1000 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <Link href="/projects">
            <button className="cursor-pointer rounded-full bg-blue-600 px-6 py-3 text-white hover:bg-blue-700">
              View All Projects →
            </button>
          </Link>
        </div>
      </Container>
    </section>
  );
}