export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-2">Projects</h2>
          <p className="text-sm text-slate-400">
            Manage all your projects
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-2">Sections</h2>
          <p className="text-sm text-slate-400">
            Control homepage sections
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-2">Settings</h2>
          <p className="text-sm text-slate-400">
            Manage site settings
          </p>
        </div>
      </div>
    </div>
  );
}