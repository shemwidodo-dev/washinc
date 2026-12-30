import { HashLink } from "react-router-hash-link";
function Button({
  children,
  to,
  variant = "primary",
  className = "",
  ...props
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition hover:-translate-y-0.5 disabled:opacity-50 ${variant === "primary" ? "bg-brand-600 text-white shadow-lg shadow-brand-600/20 hover:bg-brand-700" : variant === "secondary" ? "bg-white text-brand-700 hover:bg-brand-700 hover:text-white" : variant === "outline" ? "border border-brand-200 bg-white text-brand-700 hover:bg-brand-50" : "text-brand-700 hover:bg-brand-50"} ${className}`;
  return to ? (
    <HashLink smooth to={to} className={cls}>
      {children}
    </HashLink>
  ) : (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}

export default Button;
