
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
    { name: "Experience", path: "/admin/experience" },
    { name: "Education", path: "/admin/education" },
    { name: "Certifications", path: "/admin/certifications" },
    { name: "Case Studies", path: "/admin/case-studies" },
    { name: "Blogs", path: "/admin/blogs" },
    { name: "CV Management", path: "/admin/cv" },
    { name: "Users", path: "/admin/users" },
    { name: "Leads", path: "/admin/leads" },
    { name: "Hero Settings", path: "/admin/settings/home/hero" },
    { name: "About Settings", path: "/admin/settings/home/about" },
    { name: "Contact Settings", path: "/admin/settings/home/contact" },
    { name: "Settings", path: "/admin/settings" },
  ];

  useEffect(() => {
    let isActive = true;

    const checkAdminAccess = async () => {
      await Promise.resolve();

      if (!isActive) return;

      const token = localStorage.getItem("token");

      if (!token) {
        router.replace("/login");
        return;
      }

      setIsCheckingAuth(false);
    };

    checkAdminAccess();

    return () => {
      isActive = false;
    };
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

        return (
          pathname === item.path ||
          pathname.startsWith(`${item.path}/`)
        );
      })
      .sort((a, b) => b.path.length - a.path.length)[0]?.path || "";

  const isMenuActive = (itemPath) => itemPath === activeMenuPath;

  if (isCheckingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        Checking admin access...
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-slate-950 text-white">
      <div className="flex min-h-screen w-full">
        <aside
          className={`fixed left-0 top-0 z-50 h-screen w-64 bg-slate-900 p-5 text-white transition-transform duration-300 md:sticky md:top-0 md:z-30 md:h-screen md:translate-x-0 ${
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
              <Link key={item.path} href={item.path}>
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

        <main className="min-h-screen flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
