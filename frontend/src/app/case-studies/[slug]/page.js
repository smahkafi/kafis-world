import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "../../../components/Container";

const RAW_API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

const API_ORIGIN = RAW_API_BASE_URL.replace(/\/$/, "").endsWith("/api")
  ? RAW_API_BASE_URL.replace(/\/$/, "").replace(/\/api$/, "")
  : RAW_API_BASE_URL.replace(/\/$/, "");

async function getCaseStudyBySlug(slug) {
  try {
    const res = await fetch(`${API_ORIGIN}/api/case-studies/public/${slug}`, {
      cache: "no-store",
    });

    if (!res.ok) return null;

    const data = await res.json();
    return data?.data || null;
  } catch (error) {
    return null;
  }
}

function getImageUrl(image) {
  if (!image || image.trim() === "") {
    return "/images/default-case-study.png";
  }

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  if (image.startsWith("/uploads")) {
    return `${API_ORIGIN}${image}`;
  }

  return image;
}

export default async function CaseStudyDetailsPage({ params }) {
  const { slug } = await params;

  if (!slug) {
    notFound();
  }

  const caseStudy = await getCaseStudyBySlug(slug);

  if (!caseStudy) {
    notFound();
  }

  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 pt-28 pb-20">
      <Container>
        <Link
          href="/case-studies"
          className="mb-10 inline-flex rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-semibold text-cyan-300 transition hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-cyan-200"
        >
          ← Back to Case Studies
        </Link>

        <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          {/* LEFT */}
          <div>
            <div className="mb-8">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
                {caseStudy.subtitle || "Case Study"}
              </p>

              <h1 className="max-w-3xl text-4xl font-black leading-tight text-white md:text-6xl">
                {caseStudy.title}
              </h1>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 p-4 shadow-2xl shadow-cyan-950/30">
              <div className="absolute inset-0 bg-cyan-400/5" />

              <div className="relative flex h-[300px] items-center justify-center overflow-hidden rounded-[1.5rem] bg-slate-950 md:h-[440px]">
                <img
                  src={getImageUrl(caseStudy.image)}
                  alt={caseStudy.title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>

            <div className="mt-8 grid gap-6">
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/20 md:p-8">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                  Overview
                </p>

                <p className="text-base leading-8 text-slate-300">
                  {caseStudy.overview || "No overview added yet."}
                </p>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/20 md:p-8">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                  Problem
                </p>

                <p className="text-base leading-8 text-slate-300">
                  {caseStudy.problem || "No problem added yet."}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-6 lg:pt-24">
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/30 md:p-8">
              <p className="mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                Solutions
              </p>

              {caseStudy.solutions?.length > 0 ? (
                <div className="space-y-5">
                  {caseStudy.solutions.map((solution, index) => (
                    <div
                      key={solution._id || index}
                      className="group rounded-3xl border border-white/10 bg-slate-950/70 p-5 transition hover:border-cyan-300/30 hover:bg-slate-950"
                    >
                      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-cyan-300/10 text-sm font-black text-cyan-300">
                        {index + 1}
                      </div>

                      <p className="mb-2 text-lg font-bold text-white">
                        {solution.title}
                      </p>

                      <p className="text-sm leading-7 text-slate-400">
                        {solution.description}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-400">No solutions added yet.</p>
              )}
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-cyan-300/30 bg-cyan-300/10 p-6 shadow-2xl shadow-cyan-950/30 md:p-8">
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-cyan-300/20 blur-3xl" />

              <div className="relative">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                  Result
                </p>

                <p className="text-xl font-semibold leading-8 text-cyan-100">
                  {caseStudy.results || "No result added yet."}
                </p>
              </div>
            </div>
          </div>
        </section>
      </Container>
    </main>
  );
}