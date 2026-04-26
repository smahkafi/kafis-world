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
    <section id="hero" className="py-24 bg-gray-50">
      <Container>
        <div className="text-center space-y-6 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Hi, I'm <span className="text-blue-600">Kafi</span> 👋
          </h1>

          <p className="text-blue-600 font-medium">
            Technical Support Engineer • Future Product Analyst
          </p>

          <p className="text-gray-600 text-lg">
            I have 2+ years of experience in SaaS Technical Support, solving real user problems,
            working closely with developers, and improving product experience.
          </p>

          <div className="flex justify-center">
            <Button onClick={handleScroll}>Explore My Work</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}