
export default function ColorInput({ label, name, value, onChange }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-300">
        {label}
      </label>

      <div className="flex overflow-hidden rounded-2xl border border-white/10 bg-slate-900 focus-within:border-blue-400 focus-within:ring-2 focus:ring-blue-500/30">
        <input
          type="color"
          value={value || "#2563eb"}
          onChange={(e) =>
            onChange({
              target: {
                name,
                value: e.target.value,
              },
            })
          }
          className="h-14 w-16 cursor-pointer rounded-l-2xl border-0 bg-transparent p-1"
        />

        <input
          type="text"
          name={name}
          value={value}
          onChange={onChange}
          placeholder="#2563eb"
          className="w-full bg-transparent px-3 text-white outline-none"
        />
      </div>
    </div>
  );
}
