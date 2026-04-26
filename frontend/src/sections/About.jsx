import Container from "../components/Container";

export default function About() {
  const stats = [
    {
      value: "2+",
      label: "Years Experience",
      description: "SaaS support & product understanding",
    },
    {
      value: "1000+",
      label: "Users Supported",
      description: "Real user issue handling experience",
    },
    {
      value: "SaaS",
      label: "Core Experience",
      description: "Support, troubleshooting & workflow analysis",
    },
    {
      value: "Tech",
      label: "Support + Dev",
      description: "Product issue analysis with technical mindset",
    },
  ];

  return (
    <section id="about" className="relative overflow-hidden bg-slate-950 py-24">
      <div className="absolute -right-24 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl"></div>
      <div className="absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"></div>

      <Container>
        <div className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
              About Me
            </p>

            <h2 className="mt-5 max-w-3xl text-4xl font-black leading-tight tracking-tight text-white md:text-6xl">
              I build, support & improve digital products
            </h2>

            <div className="mt-8 rounded-3xl border border-cyan-400/20 bg-white/[0.06] p-7 shadow-2xl shadow-cyan-950/20 backdrop-blur">
              <p className="text-lg leading-9 text-slate-200">
                আমি একজন{" "}
                <span className="font-semibold text-white">
                  Technical Support Engineer
                </span>
                , যার ২+ বছরের SaaS experience আছে। আমি real user problem
                solve করি, system analyze করি, এবং product improve করার জন্য
                dev team এর সাথে কাজ করি।
              </p>

              <p className="mt-5 text-lg leading-9 text-slate-200">
                এখন আমি{" "}
                <span className="font-semibold text-cyan-300">
                  Business Analysis, Product Thinking
                </span>{" "}
                এবং{" "}
                <span className="font-semibold text-cyan-300">
                  System Design
                </span>{" "}
                এর দিকে focus করছি — যাতে শুধু problem solve না, বরং product
                better করা যায়।
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl border border-white/10 bg-white/[0.05] p-6 shadow-lg shadow-slate-950/30 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-cyan-400/[0.06]"
              >
                <h3 className="text-4xl font-black text-white">
                  {item.value}
                </h3>

                <p className="mt-4 text-base font-semibold text-cyan-200">
                  {item.label}
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}