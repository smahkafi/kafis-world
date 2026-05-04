import "./globals.css";
import Navbar from "../components/Navbar";
import ScrollToTop from "../components/ScrollToTop";
import PageViewTracker from "../components/PageViewTracker";
import { getPublicSettings } from "../services/settingsService";

const SITE_URL = "https://smahkafi.xyz";

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Kafi's World | Portfolio",
    template: "%s | Kafi's World",
  },

  description:
    "Kafi's World is the professional portfolio of S. M. Abdulla Hil Kafi, showcasing projects, case studies, blogs, SaaS support experience, product thinking, and web development work.",

  keywords: [
    "Kafi's World",
    "S. M. Abdulla Hil Kafi",
    "Portfolio",
    "Web Developer",
    "Technical Support Engineer",
    "SaaS Support",
    "Business Analyst",
    "Product Analyst",
    "Bangladesh",
  ],

  authors: [{ name: "S. M. Abdulla Hil Kafi" }],
  creator: "S. M. Abdulla Hil Kafi",
  publisher: "Kafi's World",

  alternates: {
    canonical: SITE_URL,
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },

  openGraph: {
    title: "Kafi's World | Portfolio",
    description:
      "Explore projects, case studies, blogs, SaaS support experience, product thinking, and web development work by S. M. Abdulla Hil Kafi.",
    url: SITE_URL,
    siteName: "Kafi's World",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/default-og.png",
        width: 1200,
        height: 630,
        alt: "Kafi's World Portfolio Preview",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Kafi's World | Portfolio",
    description:
      "Explore projects, case studies, blogs, SaaS support experience, product thinking, and web development work by S. M. Abdulla Hil Kafi.",
    images: ["/default-og.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({ children }) {
  const settingsResponse = await getPublicSettings();
  const settings = settingsResponse?.success ? settingsResponse.data : {};

  const faviconUrl = settings.favicon_url || "/favicon.ico";

  const isCustomThemeEnabled = settings.custom_theme_enabled === true;

  const backgroundColor = isCustomThemeEnabled
    ? settings.background_color || "#020617"
    : "#020617";

  const textColor = isCustomThemeEnabled
    ? settings.text_color || "#e5e7eb"
    : "#e5e7eb";

  const primaryColor = isCustomThemeEnabled
    ? settings.primary_color || "#2563eb"
    : "#2563eb";

  const buttonColor = isCustomThemeEnabled
    ? settings.button_color || primaryColor
    : "#2563eb";

  const hoverColor = isCustomThemeEnabled
    ? settings.hover_color || "#1d4ed8"
    : "#1d4ed8";

  return (
    <html lang="en">
      <head>
        <link rel="icon" href={faviconUrl} />
        <link rel="shortcut icon" href={faviconUrl} />
        <link rel="apple-touch-icon" href={faviconUrl} />
      </head>

      <body
        style={{
          backgroundColor,
          color: textColor,
          "--site-bg-color": backgroundColor,
          "--site-text-color": textColor,
          "--site-primary-color": primaryColor,
          "--site-button-color": buttonColor,
          "--site-hover-color": hoverColor,
        }}
      >
        <PageViewTracker />
        <Navbar />
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}