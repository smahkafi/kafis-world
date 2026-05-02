"use client";

import { useEffect, useMemo, useState } from "react";

function getApiBaseUrl() {
  const rawBaseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

  const cleanBaseUrl = rawBaseUrl.replace(/\/$/, "");

  if (cleanBaseUrl.endsWith("/api")) {
    return cleanBaseUrl;
  }

  return `${cleanBaseUrl}/api`;
}

export default function AdminDashboard() {
  const API_BASE_URL = useMemo(() => getApiBaseUrl(), []);

  const [analytics, setAnalytics] = useState({
    today: 0,
    monthly: 0,
    yearly: 0,
  });

  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const loadAnalytics = async () => {
    try {
      setErrorMessage("");

      const res = await fetch(`${API_BASE_URL}/visitors/analytics`);
      const result = await res.json();

      if (!res.ok || !result.success) {
        setErrorMessage(result.message || "Analytics load failed.");
        return;
      }

      setAnalytics({
        today: result.data?.today || 0,
        monthly: result.data?.monthly || 0,
        yearly: result.data?.yearly || 0,
      });
    } catch {
      setErrorMessage("Analytics load failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();

    const todayInterval = setInterval(() => {
      loadAnalytics();
    }, 30 * 60 * 1000);

    const fullAnalyticsInterval = setInterval(() => {
      loadAnalytics();
    }, 60 * 60 * 1000);

    return () => {
      clearInterval(todayInterval);
      clearInterval(fullAnalyticsInterval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white">
      <h1 className="mb-6 text-2xl font-bold">Admin Dashboard</h1>

      {errorMessage && (
        <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {errorMessage}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-xl bg-slate-900 p-6 shadow">
          <h2 className="mb-2 text-lg font-semibold">Today Page Views</h2>
          <p className="text-3xl font-bold text-blue-400">
            {loading ? "..." : analytics.today}
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Updates every 30 minutes
          </p>
        </div>

        <div className="rounded-xl bg-slate-900 p-6 shadow">
          <h2 className="mb-2 text-lg font-semibold">Monthly Page Views</h2>
          <p className="text-3xl font-bold text-blue-400">
            {loading ? "..." : analytics.monthly}
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Updates every 1 hour
          </p>
        </div>

        <div className="rounded-xl bg-slate-900 p-6 shadow">
          <h2 className="mb-2 text-lg font-semibold">Yearly Page Views</h2>
          <p className="text-3xl font-bold text-blue-400">
            {loading ? "..." : analytics.yearly}
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Updates every 1 hour
          </p>
        </div>
      </div>
    </div>
  );
}