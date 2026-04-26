export default function Button({ children, type = "button", className = "", onClick }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 ${className}`}
    >
      {children}
    </button>
  );
}