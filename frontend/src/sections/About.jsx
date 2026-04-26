const aboutHighlights = [
  {
    title: "SaaS Support",
    description:
      "Experienced in handling real customer issues, product workflows, and support operations.",
  },
  {
    title: "Product Thinking",
    description:
      "Able to understand user pain points and convert feedback into product improvement ideas.",
  },
  {
    title: "Frontend Knowledge",
    description:
      "Familiar with HTML, CSS, JavaScript, React, Next.js, and browser developer tools.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white sm:px-10 lg:px-20"
    >
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="absolute bottom-10 right-0 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        {/* LEFT SIDE */}
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            About Me
          </p>

          <h2 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl">
            I build clean digital experiences with support, product, and web
            knowledge.
          </h2>

          <p className="mb-6 text-lg leading-8 text-slate-300">
            I am S. M. Abdulla Hil Kafi, a SaaS Technical Support professional
            with practical experience in troubleshooting, client communication,
            product feedback analysis, and frontend-related issue investigation.
          </p>

          <p className="text-lg leading-8 text-slate-400">
            My goal is to combine technical support experience, product
            understanding, and web development skills to build useful,
            professional, and business-focused digital solutions.
          </p>
        </div>

        {/* RIGHT SIDE CARD */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-blue-950/40 backdrop-blur">
          <div className="mb-6 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 p-6">
            <h3 className="text-2xl font-bold">What I Focus On</h3>
            <p className="mt-3 text-sm leading-6 text-blue-50">
              Real user problems, clean UI, better workflows, and scalable
              frontend structure.
            </p>
          </div>

          <div className="space-y-4">
            {aboutHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-slate-900/80 p-5 transition hover:border-cyan-400/40 hover:bg-slate-900"
              >
                <h4 className="mb-2 text-lg font-semibold text-white">
                  {item.title}
                </h4>
                <p className="text-sm leading-6 text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}