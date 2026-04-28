"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menu = [
    { name: "Dashboard", path: "/admin" },
    { name: "Projects", path: "/admin/projects" },
    { name: "Hero Settings", path: "/admin/settings/home/hero" },
    { name: "About Settings", path: "/admin/settings/home/about" },
    { name: "Settings", path: "/admin/settings" },
  ];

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
          className={`fixed left-0 top-0 z-50 h-screen w-64 bg-slate-900 p-5 text-white transition-transform duration-300 md:static md:translate-x-0 ${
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
                    pathname === item.path ? "bg-blue-600" : "hover:bg-slate-800"
                  }`}
                >
                  {item.name}
                </div>
              </Link>
            ))}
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

          {children}
        </main>
      </div>
    </div>
  );
}