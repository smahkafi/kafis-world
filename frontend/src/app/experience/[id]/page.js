
import Container from "@/components/Container";
import ExperienceDetail from "@/components/experience/ExperienceDetail";
import { getPublicExperiences } from "@/services/experienceService";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function SingleExperiencePage({ params }) {
  const { id } = await params;

  let experience = null;

  try {
    const response = await getPublicExperiences();

    if (response?.success && Array.isArray(response.data)) {
      experience = response.data.find(
        (item) => String(item._id) === String(id)
      );
    }
  } catch (error) {
    console.error("Failed to load experience:", error);
  }

  if (!experience) {
    return (
      <main className="min-h-screen bg-slate-950 pt-32">
        <Container>
          <div className="py-20 text-center">
            <h1 className="text-3xl font-bold text-white">
              Experience Not Found
            </h1>

            <p className="mt-3 text-slate-400">
              This experience may have been removed or is unavailable.
            </p>

            <Link
              href="/experience"
              className="mt-6 inline-block rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              View All Experiences
            </Link>
          </div>
        </Container>
      </main>
    );
  }

  return <ExperienceDetail experience={experience} />;
}
