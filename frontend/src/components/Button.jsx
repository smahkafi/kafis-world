export default function Button({ children, type = "button", className = "", onClick }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/40 ${className}`}
    >
      {children}
    </button>
  );
}