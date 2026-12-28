import { Link } from "react-router-dom";
function Button({
  children,
  to,
  variant = "primary",
  className = "",
  ...props
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition hover:-translate-y-0.5 disabled:opacity-50 ${variant === "primary" ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700" : variant === "outline" ? "border border-blue-200 bg-white text-blue-700 hover:bg-blue-50" : "text-blue-700 hover:bg-blue-50"} ${className}`;
  return to ? (
    <Link to={to} className={cls}>
      {children}
    </Link>
  ) : (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}

export default Button;
