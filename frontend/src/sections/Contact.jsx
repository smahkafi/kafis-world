import { Mail, Link2, MessageCircle } from "lucide-react";

const contactMethods = [
  {
    label: "Email",
    value: "business.smahkafi@gmail.com",
    href: "mailto:business.smahkafi@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "sakafim",
    href: "https://www.linkedin.com/in/sakafim/",
    icon: Link2,
  },
  {
    label: "WhatsApp",
    value: "+8801703075837",
    href: "https://wa.me/8801703075837",
    icon: MessageCircle,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-950 px-6 py-24 text-white sm:px-10 lg:px-20"
    >
      <div className="absolute -left-24 bottom-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute -right-24 top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Contact
          </p>

          <h2 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl">
            Let’s build something meaningful together.
          </h2>

          <p className="text-lg leading-8 text-slate-400">
            I am open to professional opportunities, SaaS support roles,
            frontend projects, product-focused work, and meaningful
            collaborations.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {contactMethods.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group rounded-3xl border border-white/10 bg-white/5 p-7 shadow-2xl shadow-blue-950/30 backdrop-blur transition hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-white/10"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500">
                  <Icon className="h-6 w-6 text-white" />
                </div>

                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
                  {item.label}
                </p>

                <h3 className="text-lg font-bold text-white transition group-hover:text-cyan-300">
                  {item.value}
                </h3>
              </a>
            );
          })}
        </div>

        <div className="mt-12 rounded-3xl border border-white/10 bg-gradient-to-br from-blue-600 to-cyan-500 p-8 text-center shadow-2xl shadow-cyan-950/30">
          <h3 className="mb-4 text-2xl font-bold">
            Have a project or opportunity?
          </h3>

          <p className="mx-auto mb-6 max-w-2xl text-sm leading-6 text-blue-50">
            Send me a message and I will get back to you as soon as possible.
          </p>

          <a
            href="mailto:business.smahkafi@gmail.com"
            className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
          >
            <Mail className="h-4 w-4" />
            Send Email
          </a>
        </div>
      </div>
    </section>
  );
}