
import Container from "@/components/Container";
import ExperienceCard from "@/sections/ExperienceCard";
import { getPublicExperiences } from "@/services/experienceService";

export const dynamic = "force-dynamic";

async function getExperiences() {
  try {
    const response = await getPublicExperiences();

    return Array.isArray(response?.data) ? response.data : [];
  } catch (error) {
    console.error("Failed to load experiences:", error);
    return [];
  }
}

export default async function ExperiencePage() {
  const experiences = await getExperiences();

  const sortedExperiences = [...experiences].sort(
    (a, b) =>
      (a.order ?? 0) - (b.order ?? 0) ||
      new Date(b.startDate) - new Date(a.startDate)
  );

  return (
    <main className="min-h-screen bg-slate-950 pb-20 pt-28">
      <Container>
        <header className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Professional Journey
          </p>

          <h1 className="text-4xl font-black text-white md:text-6xl">
            My Experience
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-400">
            Explore my professional journey, responsibilities, achievements,
            and the skills I have developed throughout my career.
          </p>
        </header>

        {sortedExperiences.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {sortedExperiences.map((experience) => (
              <ExperienceCard
                key={experience._id}
                experience={experience}
              />
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-slate-400">
            No professional experience available yet.
          </p>
        )}
      </Container>
    </main>
  );
}
