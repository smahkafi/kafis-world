
import ColorInput from "./ColorInput";

export default function ThemeSettings({
  form,
  handleChange,
  handleToggle,
}) {
  return (
    <>
      <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900 p-5">
        <div>
          <h3 className="font-bold">Custom Theme</h3>

          <p className="mt-1 text-sm text-slate-400">
            ON করলে custom color apply হবে, OFF করলে default gradient
            design থাকবে।
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggle}
          className={`relative h-8 w-16 rounded-full transition ${
            form.custom_theme_enabled ? "bg-green-500" : "bg-slate-600"
          }`}
        >
          <span
            className={`absolute top-1 h-6 w-6 rounded-full bg-white transition ${
              form.custom_theme_enabled ? "left-9" : "left-1"
            }`}
          />
        </button>
      </div>

      {form.custom_theme_enabled && (
        <div className="grid gap-5 md:grid-cols-2">
          <ColorInput
            label="Primary Color"
            name="primary_color"
            value={form.primary_color}
            onChange={handleChange}
          />

          <ColorInput
            label="Background Color"
            name="background_color"
            value={form.background_color}
            onChange={handleChange}
          />

          <ColorInput
            label="Text Color"
            name="text_color"
            value={form.text_color}
            onChange={handleChange}
          />

          <ColorInput
            label="Button Color"
            name="button_color"
            value={form.button_color}
            onChange={handleChange}
          />

          <ColorInput
            label="Hover Color"
            name="hover_color"
            value={form.hover_color}
            onChange={handleChange}
          />
        </div>
      )}
    </>
  );
}
