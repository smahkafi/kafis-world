export default function Button({
  children,
  type = "button",
  className = "",
  onClick,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`cursor-pointer rounded-full px-7 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${className}`}
      style={{
        backgroundColor: "var(--site-button-color, #2563eb)",
        boxShadow:
          "0 10px 25px color-mix(in srgb, var(--site-button-color, #2563eb) 30%, transparent)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor =
          "var(--site-hover-color, #1d4ed8)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor =
          "var(--site-button-color, #2563eb)";
      }}
    >
      {children}
    </button>
  );
}