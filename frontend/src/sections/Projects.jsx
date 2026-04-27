"use client";

import { useEffect, useState } from "react";
import { getPublicProjects } from "@/services/projectService";
import ProjectCard from "@/components/ProjectCard";
import Container from "@/components/Container";
import Link from "next/link";

export default function Projects() {
  const [projects, setProjects] = useState([]);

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

  return (
    <section id="projects" className="py-20">
      <Container>
        <h2 className="text-3xl font-bold text-center mb-10 text-white">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/projects">
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full text-white">
              View All Projects →
            </button>
          </Link>
        </div>
      </Container>
    </section>
  );
}