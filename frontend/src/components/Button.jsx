import { HashLink } from "react-router-hash-link";
function Button({
  children,
  to,
  variant = "primary",
  className = "",
  ...props
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition hover:-translate-y-0.5 disabled:opacity-50 ${variant === "primary" ? "bg-[#12a491] text-white shadow-lg shadow-[#12a491]/20 hover:bg-[#0ba792]" : variant === "secondary" ? "bg-white text-[#12a491] hover:bg-[#12a491] hover:text-white" : variant === "outline" ? "border border-[#55d6c5] bg-white text-[#12a491] hover:bg-[#d4fff9]" : "text-[#12a491] hover:bg-[#d4fff9]"} ${className}`;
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
