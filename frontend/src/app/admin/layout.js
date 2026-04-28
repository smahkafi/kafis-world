"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  const menu = [
    { name: "Dashboard", path: "/admin" },
    { name: "Projects", path: "/admin/projects" },
    { name: "Hero Settings", path: "/admin/settings/home/hero" },
    { name: "About Settings", path: "/admin/settings/home/about" },
    { name: "Settings", path: "/admin/settings" },
  ];

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
      return;
    }

    setIsCheckingAuth(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.replace("/login");
  };

  const activeMenuPath =
    menu
      .filter((item) => {
        if (item.path === "/admin") {
          return pathname === "/admin";
        }

        return pathname === item.path || pathname.startsWith(`${item.path}/`);
      })
      .sort((a, b) => b.path.length - a.path.length)[0]?.path || "";

  const isMenuActive = (itemPath) => {
    return itemPath === activeMenuPath;
  };

  // =========================
  // Breadcrumb Generator
  // =========================
  const pathSegments = pathname.split("/").filter(Boolean);

  const breadcrumbs = pathSegments.map((segment, index) => {
    const path = "/" + pathSegments.slice(0, index + 1).join("/");

    let label = segment;

    if (segment === "admin") {
      label = "Dashboard";
    } else {
      label = segment
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
    }

    return { label, path };
  });

  const pageTitle = breadcrumbs[breadcrumbs.length - 1]?.label || "Dashboard";

  useEffect(() => {
    document.title = `${pageTitle} | Kafi's World Admin`;
  }, [pageTitle]);

  if (isCheckingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        Checking admin access...
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-slate-950">
      {/* Mobile Top Bar */}
      <div className="flex items-center justify-between px-4 pt-4 md:hidden">
        <button
          type="button"
          onClick={() => setIsSidebarOpen(true)}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-lg"
        >
          Menu
        </button>

        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-800"
        >
          ← Back
        </button>
      </div>

      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      <div className="flex min-h-screen w-full">
        <aside
          className={`fixed left-0 top-0 z-50 h-screen w-64 bg-slate-900 p-5 text-white transition-transform duration-300 md:sticky md:top-[72px] md:z-30 md:h-[calc(100vh-72px)] md:translate-x-0 ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-bold">Admin Panel</h2>

            <button
              type="button"
              onClick={() => setIsSidebarOpen(false)}
              className="rounded-lg bg-slate-800 px-3 py-1 text-sm font-semibold text-white md:hidden"
            >
              X
            </button>
          </div>

          <div className="space-y-4">
            {menu.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setIsSidebarOpen(false)}
              >
                <div
                  className={`cursor-pointer rounded-lg px-4 py-2 transition ${
                    isMenuActive(item.path)
                      ? "bg-blue-600"
                      : "hover:bg-slate-800"
                  }`}
                >
                  {item.name}
                </div>
              </Link>
            ))}

            <button
              type="button"
              onClick={handleLogout}
              className="w-full rounded-lg bg-red-600 px-4 py-2 text-left text-sm font-semibold text-white transition hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </aside>

        <main className="min-h-screen flex-1">
          <div className="hidden px-4 pt-4 md:block">
            <button
              type="button"
              onClick={() => router.back()}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-800"
            >
              ← Back
            </button>
          </div>

          {/* ========================= */}
          {/* Breadcrumb + Page Title */}
          {/* ========================= */}
          <div className="px-4 pt-4">
            <div className="mb-2 flex flex-wrap items-center gap-2 text-sm text-slate-400">
              {breadcrumbs.map((item, index) => (
                <div key={item.path} className="flex items-center gap-2">
                  <Link href={item.path} className="hover:text-white">
                    {item.label}
                  </Link>

                  {index !== breadcrumbs.length - 1 && <span>›</span>}
                </div>
              ))}
            </div>

            <h1 className="text-xl font-bold text-white">{pageTitle}</h1>
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}