import { useState } from "react";
import { HashLink } from "react-router-hash-link";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import Button from "./Button";

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Beranda", "/#top"],
    ["Layanan", "/#layanan"],
    ["Cara Kerja", "/#cara-kerja"],
    ["Lacak Order", "/tracking"],
    ["Tentang Kami", "/#tentang"],
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-brand-100/70 bg-white/85 backdrop-blur-xl">
      <div className="container-page flex h-19 items-center justify-between">
        <Logo setOpen={setOpen} />
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map(([label, to]) => (
            <HashLink
              smooth
              key={label}
              to={to}
              onClick={() => setOpen(false)}
              className="text-sm font-semibold text-slate-600 transition hover:text-brand-600"
            >
              {label}
            </HashLink>
          ))}
        </nav>
        <div className="hidden items-center gap-3 sm:flex">
          <Button to="/login" variant="outline" className="px-4 py-2.5">
            Login
          </Button>
          <Button to="/register" className="px-4 py-2.5">
            Daftar
          </Button>
        </div>
        <button
          className="rounded-xl p-2 text-navy lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Buka menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full z-50 border-t border-brand-100 bg-white px-5 py-4 lg:hidden">
          <div className="container-page flex flex-col gap-3">
            {links.map(([label, to]) => (
              <HashLink
                smooth
                onClick={() => setOpen(false)}
                key={label}
                to={to}
                className="py-1 font-semibold text-slate-700"
              >
                {label}
              </HashLink>
            ))}
            <div className="flex gap-2 pt-2">
              <Button to="/login" variant="outline" className="flex-1">
                Login
              </Button>
              <Button to="/register" className="flex-1">
                Daftar
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
