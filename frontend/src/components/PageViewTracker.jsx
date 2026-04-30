"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

export default function PageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const trackPageView = async () => {
      try {
        await fetch(`${API_BASE_URL}/api/visitors/track`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            path: pathname || "/",
          }),
        });
      } catch {
        // silent fail
      }
    };

    trackPageView();
  }, [pathname]);

  return null;
}