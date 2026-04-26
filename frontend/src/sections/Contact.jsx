import Container from "../components/Container";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gray-50">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-bold">Contact</h2>

          <p className="text-gray-600">
            Interested in working together or discussing a project? Feel free to contact me.
          </p>

          <p className="font-medium text-blue-600">
            pesonalkafi@gmail.com
          </p>
        </div>
      </Container>
    </section>
  );
}