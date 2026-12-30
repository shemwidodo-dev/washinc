import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import Logo from "./Logo";

function Footer() {
  return (
    <footer className="mt-20 border-t border-brand-100 bg-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm leading-6 text-slate-500">
            Sepatu bersih, langkah lebih percaya diri. Rawat sepatu kesayanganmu
            bersama Washinc.
          </p>
        </div>
        <div>
          <h4 className="font-bold">Navigasi</h4>
          <div className="mt-4 grid gap-2 text-sm text-slate-500">
            <Link to="/">Beranda</Link>
            <Link to="/tracking">Lacak Order</Link>
            <Link to="/order">Pesan Layanan</Link>
          </div>
        </div>
        <div>
          <h4 className="font-bold">Hubungi Kami</h4>
          <div className="mt-4 grid gap-3 text-sm text-slate-500">
            <span className="flex gap-2">
              <Phone size={16} /> 0822-4549-9263
            </span>
            <span className="flex gap-2">
              <Mail size={16} /> hello@washinc.id
            </span>
            <span className="flex gap-2">
              <MapPin size={16} /> Malang, Indonesia
            </span>
          </div>
        </div>
        <div>
          <h4 className="font-bold">Ikuti Kami</h4>
          <div className="mt-4 flex gap-3 text-brand-600">
            {/* <Instagram /> */}
            {/* <Facebook /> */}
          </div>
        </div>
      </div>
      <div className="border-t border-brand-50 py-5 text-center text-xs text-slate-400">
        © 2026 WASHINC. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
