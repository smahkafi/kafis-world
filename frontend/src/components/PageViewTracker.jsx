"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function getApiBaseUrl() {
  const rawBaseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

  const cleanBaseUrl = rawBaseUrl.replace(/\/$/, "");

  if (cleanBaseUrl.endsWith("/api")) {
    return cleanBaseUrl;
  }

  return `${cleanBaseUrl}/api`;
}

const API_BASE_URL = getApiBaseUrl();

export default function PageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;

    const sessionKey = `pv_${pathname}`;

    // Prevent duplicate within same session
    if (sessionStorage.getItem(sessionKey)) {
      return;
    }

    const trackPageView = async () => {
      try {
        await fetch(`${API_BASE_URL}/visitors/track`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            path: pathname,
          }),
        });

        // mark as tracked in this session
        sessionStorage.setItem(sessionKey, "1");
      } catch {
        // silent fail
      }
    };

    trackPageView();
  }, [pathname]);

  return null;
}