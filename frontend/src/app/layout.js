import "./globals.css";
import Navbar from "../components/Navbar";
import ScrollToTop from "../components/ScrollToTop";
import PageViewTracker from "../components/PageViewTracker";
import { getPublicSettings } from "../services/settingsService";

export const metadata = {
  title: "Kafi's World",
  description: "Portfolio Website",
};

export default async function RootLayout({ children }) {
  const settingsResponse = await getPublicSettings();
  const settings = settingsResponse?.success ? settingsResponse.data : {};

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