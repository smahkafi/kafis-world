import Link from "next/link";
import Container from "../../components/Container";
import { getPublicCaseStudies } from "../../services/caseStudyService";

const RAW_API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

const API_ORIGIN = RAW_API_BASE_URL.replace(/\/$/, "").endsWith("/api")
  ? RAW_API_BASE_URL.replace(/\/$/, "").replace(/\/api$/, "")
  : RAW_API_BASE_URL.replace(/\/$/, "");

function getImageUrl(image) {
  if (!image || image.trim() === "") {
    return "/images/default-case-study.jpg";
  }

  if (image.startsWith("/uploads")) {
    return `${API_ORIGIN}${image}`;
  }

  return image;
}

async function getCaseStudies() {
  try {
    const data = await getPublicCaseStudies();

    return Array.isArray(data?.data) ? data.data : [];
  } catch (error) {
    return [];
  }
}

export default async function CaseStudiesPage() {
  const caseStudies = await getCaseStudies();

  const visibleCaseStudies = [...caseStudies].sort(
    (a, b) => (a.order || 0) - (b.order || 0)
  );

  return (
    <main className="min-h-screen bg-slate-950 pt-28 pb-20">
      <Container>
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
            Case Studies
          </p>

          <h1 className="text-4xl font-black text-white md:text-6xl">
            Real Work. Real Results.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            এখানে আমার selected case studies দেখানো হয়েছে।
          </p>
        </div>

        {visibleCaseStudies.length === 0 ? (
          <p className="text-center text-slate-400">No case studies found.</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visibleCaseStudies.map((item) => (
              <Link
                key={item._id}
                href={`/case-studies/${item.slug}`}
                className="group block overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 p-5 transition hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-slate-900"
              >
                <div className="mb-5 overflow-hidden rounded-2xl border border-white/10 bg-slate-800">
                  <img
                    src={getImageUrl(item.image)}
                    alt={item.title}
                    className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
                  {item.subtitle || "Case Study"}
                </p>

                <h2 className="text-xl font-bold text-white">{item.title}</h2>

                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">
                  {item.overview}
                </p>

                <span className="mt-5 inline-flex text-sm font-semibold text-cyan-300">
                  View Case Study →
                </span>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </main>
  );
}