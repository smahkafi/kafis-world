import Button from "../components/Button";
import Container from "../components/Container";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <Container>
        <div className="flex justify-center">
          <Button>Click Me</Button>
        </div>
      </Container>
    </main>
  );
}