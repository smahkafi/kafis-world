import Link from "next/link";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href="/admin/projects"
          className="bg-slate-900 p-6 rounded-xl shadow cursor-pointer hover:bg-slate-800 transition block"
        >
          <h2 className="text-lg font-semibold mb-2">Projects</h2>
          <p className="text-sm text-slate-400">
            Manage all your projects
          </p>
        </Link>

        <Link
          href="/admin/settings/home"
          className="bg-slate-900 p-6 rounded-xl shadow cursor-pointer hover:bg-slate-800 transition block"
        >
          <h2 className="text-lg font-semibold mb-2">Sections</h2>
          <p className="text-sm text-slate-400">
            Control homepage sections
          </p>
        </Link>

        <Link
          href="/admin/settings"
          className="bg-slate-900 p-6 rounded-xl shadow cursor-pointer hover:bg-slate-800 transition block"
        >
          <h2 className="text-lg font-semibold mb-2">Settings</h2>
          <p className="text-sm text-slate-400">
            Manage site settings
          </p>
        </Link>

        {/* ✅ FIXED */}
        <Link
          href="/admin/settings/home/hero"
          className="bg-slate-900 p-6 rounded-xl shadow cursor-pointer hover:bg-slate-800 transition block"
        >
          <h2 className="text-lg font-semibold mb-2">Hero Settings</h2>
          <p className="text-sm text-slate-400">
            Update hero section content
          </p>
        </Link>

        {/* ✅ FIXED */}
        <Link
          href="/admin/settings/home/about"
          className="bg-slate-900 p-6 rounded-xl shadow cursor-pointer hover:bg-slate-800 transition block"
        >
          <h2 className="text-lg font-semibold mb-2">About Settings</h2>
          <p className="text-sm text-slate-400">
            Update about section content and stats
          </p>
        </Link>
      </div>
    </div>
  );
}