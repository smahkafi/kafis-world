"use client";

import { useEffect, useState } from "react";
import {
  Mail,
  MessageCircle,
  Sparkles,
  ArrowRight,
  Zap,
  ShieldCheck,
  Gem,
  Globe,
  Phone,
  Send,
  BriefcaseBusiness,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaGithub,
  FaLinkedinIn,
  FaWhatsapp,
  FaTelegram,
  FaDribbble,
  FaBehance,
  FaXTwitter,
} from "react-icons/fa6";
import { getPublicSettings } from "@/services/settingsService";
import { getFeaturedContacts } from "@/services/contactService";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

const fallbackContactMethods = [
  {
    type: "email",
    label: "Email",
    value: "business.smahkafi@gmail.com",
    url: "mailto:business.smahkafi@gmail.com",
  },
  {
    type: "linkedin",
    label: "LinkedIn",
    value: "sakafim",
    url: "https://www.linkedin.com/in/sakafim/",
  },
  {
    type: "whatsapp",
    label: "WhatsApp",
    value: "+8801703075837",
    url: "https://wa.me/8801703075837",
  },
];

const contactIconMap = {
  email: Mail,
  mail: Mail,
  whatsapp: FaWhatsapp,
  linkedin: FaLinkedinIn,
  github: FaGithub,
  facebook: FaFacebookF,
  instagram: FaInstagram,
  youtube: FaYoutube,
  dribbble: FaDribbble,
  behance: FaBehance,
  website: Globe,
  portfolio: Globe,
  phone: Phone,
  telegram: FaTelegram,
  messenger: MessageCircle,
  twitter: FaXTwitter,
  x: FaXTwitter,
  business: BriefcaseBusiness,
  contact: Send,
};

function getContactIcon(type) {
  const normalizedType = String(type || "").toLowerCase().trim();
  return contactIconMap[normalizedType] || Globe;
}

export default function Contact() {
  const [contactSettings, setContactSettings] = useState({
    header: {
      label: "Contact",
      heading: "Let’s build something meaningful together.",
      description:
        "I am open to professional opportunities, SaaS support roles, frontend projects, product-focused work, and meaningful collaborations.",
    },
  });

  const [contactMethods, setContactMethods] = useState(fallbackContactMethods);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState("");

  useEffect(() => {
    const loadContactData = async () => {
      const settingsRes = await getPublicSettings();

      if (settingsRes.success && settingsRes.data.home_contact_section) {
        setContactSettings({
          header: {
            label:
              settingsRes.data.home_contact_section.header?.label || "Contact",
            heading:
              settingsRes.data.home_contact_section.header?.heading ||
              "Let’s build something meaningful together.",
            description:
              settingsRes.data.home_contact_section.header?.description ||
              "I am open to professional opportunities, SaaS support roles, frontend projects, product-focused work, and meaningful collaborations.",
          },
        });
      }

      const contactsRes = await getFeaturedContacts();

      if (contactsRes.success && contactsRes.data?.length > 0) {
        setContactMethods(contactsRes.data.slice(0, 4));
      }
    };

    loadContactData();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setStatusMessage("");
    setStatusType("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage("");
    setStatusType("");

    try {
      const res = await fetch(`${API_BASE}/leads`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!data.success) {
        setStatusType("error");
        setStatusMessage(data.message || "Failed to send message.");
        return;
      }

      setForm({
        name: "",
        email: "",
        phone: "",
        message: "",
      });

      setStatusType("success");
      setStatusMessage("Message sent successfully. I will get back to you soon.");
    } catch (error) {
      setStatusType("error");
      setStatusMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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
            {contactSettings.header.label}
          </p>

          <h2 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl">
            {contactSettings.header.heading}
          </h2>

          <p className="text-lg leading-8 text-slate-400">
            {contactSettings.header.description}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {contactMethods.map((item) => {
            const Icon = getContactIcon(item.type);

            return (
              <a
                key={item._id || `${item.label}-${item.value}`}
                href={item.url || "#"}
                target="_blank"
                rel="noreferrer"
                className="group relative flex min-h-[150px] items-center gap-5 overflow-hidden rounded-3xl border border-white/10 bg-slate-900 p-7 shadow-2xl shadow-blue-950/40 backdrop-blur transition duration-500 hover:-translate-y-3 hover:border-cyan-300/50 hover:shadow-cyan-500/20"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.20),transparent_38%),radial-gradient(circle_at_85%_85%,rgba(59,130,246,0.18),transparent_42%),linear-gradient(135deg,rgba(255,255,255,0.07),transparent_48%)]" />
                <div className="absolute -left-16 -top-16 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl transition duration-500 group-hover:bg-cyan-300/30" />
                <div className="absolute -bottom-16 -right-16 h-44 w-44 rounded-full bg-blue-500/20 blur-3xl transition duration-500 group-hover:bg-blue-400/30" />
                <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
                <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,transparent_35%,rgba(255,255,255,0.14)_50%,transparent_65%,transparent_100%)] opacity-60 transition duration-700 group-hover:translate-x-12" />

                <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/35 bg-gradient-to-br from-blue-600/90 to-cyan-500/90 shadow-2xl shadow-cyan-500/30 transition duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-cyan-300/50">
                  <Icon className="h-7 w-7 text-white" />
                </div>

                <div className="relative z-10 min-w-0">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.32em] text-cyan-300">
                    {item.label}
                  </p>

                  <h3 className="break-words text-lg font-extrabold leading-snug text-white transition duration-300 group-hover:text-cyan-100">
                    {item.value}
                  </h3>
                </div>
              </a>
            );
          })}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="group relative overflow-hidden rounded-3xl border border-cyan-300/20 bg-slate-950 p-8 shadow-2xl shadow-cyan-950/40 transition duration-500 hover:-translate-y-2 hover:border-cyan-300/50 hover:shadow-cyan-500/20">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(14,165,233,0.25),rgba(8,47,73,0.15)_35%,rgba(15,23,42,0.95)_70%)]" />
            <div className="absolute inset-[1px] rounded-3xl bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.32),transparent_32%),radial-gradient(circle_at_85%_20%,rgba(59,130,246,0.28),transparent_30%),radial-gradient(circle_at_50%_100%,rgba(6,182,212,0.18),transparent_35%),linear-gradient(145deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]" />

            <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl transition duration-500 group-hover:bg-cyan-300/30" />
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl transition duration-500 group-hover:bg-blue-400/30" />
            <div className="absolute bottom-0 left-1/2 h-44 w-96 -translate-x-1/2 rounded-full bg-cyan-300/10 blur-3xl transition duration-500 group-hover:bg-cyan-300/20" />

            <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
            <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />
            <div className="absolute right-0 top-0 h-full w-px bg-gradient-to-b from-cyan-300/60 via-transparent to-transparent" />

            <div className="absolute -right-10 top-8 rotate-12 rounded-2xl border border-white/10 bg-white/10 px-5 py-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-100 shadow-2xl shadow-cyan-950/30 backdrop-blur transition duration-500 group-hover:rotate-6 group-hover:border-cyan-200/40">
              Premium
            </div>

            <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,transparent_38%,rgba(255,255,255,0.13)_48%,transparent_58%,transparent_100%)] opacity-70 transition duration-700 group-hover:translate-x-16" />

            <div className="relative z-10">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-cyan-100 shadow-lg shadow-cyan-950/20 backdrop-blur">
                <Sparkles className="h-4 w-4" />
                Let’s Collaborate
              </div>

              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-200/25 bg-white/10 shadow-2xl shadow-cyan-500/20 backdrop-blur transition duration-500 group-hover:scale-105 group-hover:border-cyan-200/50">
                <Gem className="h-8 w-8 text-cyan-100" />
              </div>

              <h3 className="mb-5 max-w-lg text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">
                Have a project or opportunity?
              </h3>

              <p className="mb-8 max-w-md text-sm leading-7 text-slate-200">
                Send me a message and I will get back to you as soon as possible.
              </p>

              <div className="mb-8 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 shadow-xl shadow-slate-950/20 backdrop-blur transition hover:-translate-y-1 hover:border-cyan-300/30">
                  <Zap className="mb-3 h-5 w-5 text-cyan-200" />
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-white">
                    Fast
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 shadow-xl shadow-slate-950/20 backdrop-blur transition hover:-translate-y-1 hover:border-cyan-300/30">
                  <ShieldCheck className="mb-3 h-5 w-5 text-cyan-200" />
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-white">
                    Reliable
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 shadow-xl shadow-slate-950/20 backdrop-blur transition hover:-translate-y-1 hover:border-cyan-300/30">
                  <Sparkles className="mb-3 h-5 w-5 text-cyan-200" />
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-white">
                    Premium
                  </p>
                </div>
              </div>

              <a
                href="mailto:business.smahkafi@gmail.com"
                className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-slate-950 shadow-2xl shadow-cyan-500/20 transition hover:-translate-y-1 hover:bg-cyan-50 hover:shadow-cyan-300/30"
              >
                <Mail className="h-4 w-4" />
                Send Email
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-blue-950/30 backdrop-blur"
          >
            <h3 className="mb-6 text-2xl font-bold">Send a Message</h3>

            <div className="space-y-5">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30"
              />

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your email"
                required
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30"
              />

              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Your phone number (optional)"
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30"
              />

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message"
                rows={5}
                required
                className="w-full resize-none rounded-2xl border border-white/10 bg-slate-900 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/30"
              />

              {statusMessage && (
                <div
                  className={`rounded-2xl border px-4 py-3 text-sm font-semibold ${
                    statusType === "success"
                      ? "border-green-500/20 bg-green-500/10 text-green-300"
                      : "border-red-500/20 bg-red-500/10 text-red-300"
                  }`}
                >
                  {statusMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-cyan-950/30 transition hover:-translate-y-1 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}