"use client";

import Container from "../components/Container";
import Button from "../components/Button";

export default function Hero() {
  const handleScroll = () => {
    const section = document.getElementById("projects");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 py-28 text-white"
    >
      <div className="absolute left-10 top-10 h-40 w-40 rounded-full bg-blue-500/20 blur-3xl"></div>
      <div className="absolute bottom-10 right-10 h-52 w-52 rounded-full bg-indigo-500/20 blur-3xl"></div>

      <Container>
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="mb-5 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-blue-100">
            Technical Support Engineer • Future Product Analyst
          </p>

          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Hi, I'm <span className="text-blue-300">Kafi</span> 👋
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-100">
            I have 2+ years of experience in SaaS Technical Support, solving real user problems,
            working closely with developers, and improving product experience.
          </p>

          <div className="mt-8 flex justify-center">
            <Button onClick={handleScroll}>Explore My Work</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}