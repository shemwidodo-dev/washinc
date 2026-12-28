import { HashLink } from "react-router-hash-link";
function Logo({ light = false, setOpen }) {
  return (
    <HashLink
      smooth
      to="/#top"
      className={`flex items-center gap-2 font-extrabold tracking-tight text-xl ${light ? "text-white" : "text-navy"}`}
      onClick={() => setOpen(false)}
    >
      <span
        className={`grid h-10 w-10 place-items-center rounded-2xl ${light ? "bg-white/15" : "bg-blue-100"} text-blue-600`}
      >
        <span className="text-2xl">👟</span>
      </span>
      <span>
        Shoe
        <span className={light ? "text-blue-200" : "text-blue-600"}>Clean</span>
      </span>
    </HashLink>
  );
}

export default Logo;
