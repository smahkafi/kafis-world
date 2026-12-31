
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

function getApiBaseUrl() {
  const rawBaseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

  const cleanBaseUrl = rawBaseUrl.replace(/\/$/, "");

  if (cleanBaseUrl.endsWith("/api")) {
    return cleanBaseUrl;
  }

  return `${cleanBaseUrl}/api`;
}

function formatPathName(path) {
  if (!path || path === "/") return "Home";

  const clean = path.replace(/^\/+/, "");
  const parts = clean.split("/");

  if (clean === "blog") return "Blogs";
  if (clean === "projects") return "Projects";
  if (clean === "case-studies") return "Case Studies";
  if (clean === "admin") return "Admin Dashboard";

  if (parts[0] === "blog" && parts[1]) {
    return parts[1]
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  return parts
    .map((p) =>
      p
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase())
    )
    .join(" / ");
}

export default function AdminDashboard() {
  const API_BASE_URL = useMemo(() => getApiBaseUrl(), []);

  const [analytics, setAnalytics] = useState({
    today: 0,
    monthly: 0,
    yearly: 0,
    uniqueToday: 0,
    topPages: [],
    last7Days: [],
  });

  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const maxLast7DaysViews = useMemo(() => {
    if (!analytics.last7Days.length) {
      return 1;
    }

    return Math.max(
      ...analytics.last7Days.map((item) => item.views || 0),
      1
    );
  }, [analytics.last7Days]);

  const loadAnalytics = useCallback(async () => {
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
        uniqueToday: result.data?.uniqueToday || 0,
        topPages: Array.isArray(result.data?.topPages)
          ? result.data.topPages
          : [],
        last7Days: Array.isArray(result.data?.last7Days)
          ? result.data.last7Days
          : [],
      });
    } catch {
      setErrorMessage("Analytics load failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [API_BASE_URL]);

  useEffect(() => {
    let isActive = true;

    const initializeAnalytics = async () => {
      await Promise.resolve();

      if (isActive) {
        await loadAnalytics();
      }
    };

    initializeAnalytics();

    const todayInterval = setInterval(() => {
      loadAnalytics();
    }, 30 * 60 * 1000);

    const fullAnalyticsInterval = setInterval(() => {
      loadAnalytics();
    }, 60 * 60 * 1000);

    return () => {
      isActive = false;
      clearInterval(todayInterval);
      clearInterval(fullAnalyticsInterval);
    };
  }, [loadAnalytics]);

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white">
      <h1 className="mb-6 text-2xl font-bold">Admin Dashboard</h1>

      {errorMessage && (
        <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {errorMessage}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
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
          <h2 className="mb-2 text-lg font-semibold">
            Unique Visitors Today
          </h2>
          <p className="text-3xl font-bold text-emerald-400">
            {loading ? "..." : analytics.uniqueToday}
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Counted by unique IP today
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

      <div className="mt-6 rounded-xl bg-slate-900 p-6 shadow">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold">
              Last 7 Days Visitors
            </h2>
            <p className="text-sm text-slate-400">
              Daily page view trend based on tracked visits
            </p>
          </div>

          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            7 Days Trend
          </span>
        </div>

        {loading ? (
          <p className="text-sm text-slate-400">
            Loading visitor graph...
          </p>
        ) : analytics.last7Days.length === 0 ? (
          <p className="text-sm text-slate-400">
            No graph data found.
          </p>
        ) : (
          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-medium text-slate-300">
                Page views by day
              </p>
              <p className="text-xs text-slate-500">
                Highest: {maxLast7DaysViews} views
              </p>
            </div>

            <div className="flex h-72 items-end justify-between gap-4 border-b border-slate-800 pb-4">
              {analytics.last7Days.map((item, index) => {
                const views = item.views || 0;
                const barHeight = views
                  ? Math.max((views / maxLast7DaysViews) * 100, 8)
                  : 3;

                return (
                  <div
                    key={`${item.date}-${index}`}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                  >
                    <p className="text-xs font-semibold text-slate-300">
                      {views}
                    </p>

                    <div className="flex h-52 w-full max-w-16 items-end rounded-md bg-slate-900/80 ring-1 ring-slate-800">
                      <div
                        className="w-full rounded-md bg-gradient-to-t from-blue-600 via-blue-400 to-emerald-300 shadow-md shadow-blue-500/20 transition-all duration-500"
                        style={{
                          height: `${barHeight}%`,
                          opacity: views ? 1 : 0.35,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 grid grid-cols-7 gap-4">
              {analytics.last7Days.map((item, index) => (
                <div
                  key={`${item.label}-${index}`}
                  className="text-center"
                >
                  <p className="text-xs font-semibold text-slate-200">
                    {item.label}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    {item.date}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 rounded-xl bg-slate-900 p-6 shadow">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold">Top Pages</h2>
            <p className="text-sm text-slate-400">
              Most visited pages based on tracked page views
            </p>
          </div>

          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-300">
            Top 5
          </span>
        </div>

        {loading ? (
          <p className="text-sm text-slate-400">
            Loading top pages...
          </p>
        ) : analytics.topPages.length === 0 ? (
          <p className="text-sm text-slate-400">
            No page view data found.
          </p>
        ) : (
          <div className="space-y-3">
            {analytics.topPages.map((page, index) => (
              <div
                key={`${page._id}-${index}`}
                className="flex flex-col gap-3 rounded-lg border border-slate-800 bg-slate-950/60 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-sm font-bold text-blue-300">
                    {index + 1}
                  </span>

                  <div>
                    <p className="break-all text-sm font-medium text-slate-100">
                      {formatPathName(page._id)}
                    </p>

                    <p className="mt-1 inline-flex max-w-full break-all rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-medium text-slate-400">
                      {page._id || "/"}
                    </p>
                  </div>
                </div>

                <p className="text-sm font-semibold text-slate-300">
                  {page.views || 0} views
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
