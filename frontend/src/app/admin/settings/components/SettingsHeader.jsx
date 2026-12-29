
export default function SettingsHeader() {
  return (
    <div className="mb-8 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-8 shadow-2xl shadow-blue-950/30">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-blue-300">
        CMS Core
      </p>

      <h1 className="text-3xl font-extrabold md:text-4xl">
        Site Settings
      </h1>

      <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
        এখান থেকে portfolio website-এর basic identity, logo এবং theme
        control করা যাবে।
      </p>
    </div>
  );
}
