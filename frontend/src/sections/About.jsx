import Container from "../components/Container";

export default function About() {
  return (
    <section id="about" className="py-24 bg-gray-50">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-bold">About Me</h2>

          <p className="text-gray-600">
            I am a Technical Support Engineer with 2+ years of experience in SaaS products.
            I specialize in solving user problems, working with developers, and improving product experience.
          </p>

          <p className="text-gray-600">
            I am currently focusing on transitioning into Product and Business Analysis roles,
            where I can contribute to building better systems and user experiences.
          </p>
        </div>
      </Container>
    </section>
  );
}