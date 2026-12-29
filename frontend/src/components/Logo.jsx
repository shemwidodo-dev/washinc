import { HashLink } from "react-router-hash-link";
import LogoWashinc from "../assets/logo.png";
function Logo({ light = false, setOpen }) {
  return (
    <HashLink
      smooth
      to="/#top"
      className={`flex items-center gap-2 font-extrabold tracking-tight text-xl ${light ? "text-white" : "text-navy"}`}
      onClick={() => setOpen(false)}
    >
      <span
        className={`grid h-10 w-10 place-items-center rounded-2xl ${light ? "bg-white/15" : "bg-blue-100"} text-[#12a491]`}
      >
        <span className="text-2xl">
          <img src={LogoWashinc} />
        </span>
      </span>
      <span>
        WASH
        <span className={light ? "text-[#55d6c5]" : "text-[#12a491]"}>INC</span>
      </span>
    </HashLink>
  );
}

export default Logo;
