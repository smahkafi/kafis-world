
export default function SettingsPreview({ form }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/20">
      <h2 className="mb-4 text-xl font-bold">Live Preview</h2>

      <div
        className="rounded-3xl border border-white/10 p-6"
        style={
          form.custom_theme_enabled
            ? {
                backgroundColor: form.background_color || "#020617",
                color: form.text_color || "#e5e7eb",
              }
            : {
                background:
                  "linear-gradient(135deg, #0f172a, #172554, #020617)",
                color: "#e5e7eb",
              }
        }
      >
        <div className="flex items-center gap-3">
          {form.logo_url && (
            <img
              src={form.logo_url}
              alt="Logo"
              className="h-10 w-10 rounded-xl object-contain"
            />
          )}

          <p className="text-sm font-semibold opacity-80">
            {form.site_name || "Kafi's World"}
          </p>
        </div>

        <h3 className="mt-4 text-2xl font-extrabold">
          Portfolio Theme
        </h3>

        <p className="mt-3 text-sm leading-6 opacity-80">
          Preview দেখে setting apply করলে কেমন দেখাবে সেটা বুঝতে পারবে।
        </p>

        <button
          className="mt-5 rounded-full px-5 py-3 text-sm font-bold text-white transition"
          style={{
            backgroundColor: form.custom_theme_enabled
              ? form.button_color || form.primary_color || "#2563eb"
              : "#2563eb",
          }}
        >
          Preview Button
        </button>
      </div>

      <div className="mt-6 rounded-3xl border border-white/10 bg-slate-900 p-5">
        <h3 className="text-sm font-bold text-slate-200">
          Branding Preview
        </h3>

        <div className="mt-4 space-y-5">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Favicon
            </p>

            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
              {form.favicon_url ? (
                <img
                  src={form.favicon_url}
                  alt="Favicon"
                  className="h-8 w-8 object-contain"
                />
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-xs text-slate-500">
                  N/A
                </div>
              )}

              <span className="text-sm text-slate-300">
                Browser tab icon
              </span>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Default OG Image
            </p>

            {form.default_og_image ? (
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                <img
                  src={form.default_og_image}
                  alt="Default OG"
                  className="aspect-[1200/630] w-full object-cover"
                />
              </div>
            ) : (
              <div className="flex aspect-[1200/630] items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm text-slate-500">
                No OG image selected
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
