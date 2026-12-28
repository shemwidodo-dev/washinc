import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Search,
  PackageSearch,
  ShieldCheck,
  Zap,
  Headphones,
  Sparkles,
  CheckCircle2,
  Clock3,
  Package,
  WashingMachine,
  ClipboardList,
  Bike,
  Star,
} from "lucide-react";
import Button from "../components/Button";
function Home() {
  const [code, setCode] = useState("");
  const navigate = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    if (code.trim()) navigate(`/tracking/${encodeURIComponent(code.trim())}`);
  };

  return (
    <main className="pt-20">
      <section className="relative flex min-h-[calc(100svh-72px)] flex-col justify-center overflow-hidden bg-linear-to-br from-blue-50 via-white to-blue-100">
        <div className="container-page grid flex-1 grid-cols-1 items-center gap-3 py-5 sm:gap-6 sm:py-10 lg:grid-cols-2 lg:gap-8 lg:py-10">
          {/* HERO TEXT */}
          <div className="relative z-10 order-1">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1.5 text-[10px] font-bold text-blue-700 sm:px-4 sm:py-2 sm:text-xs">
              <Sparkles size={13} />
              Sepatu Bersih, Langkah Lebih Percaya Diri
            </span>

            <h1 className="mt-3 max-w-xl text-[30px] font-extrabold leading-[1.12] tracking-tight text-navy sm:mt-5 sm:text-4xl lg:mt-6 lg:text-6xl">
              Layanan Cuci Sepatu{" "}
              <span className="text-blue-600">Profesional</span> & Terpercaya
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600 sm:mt-5 sm:text-base sm:leading-7 lg:text-lg lg:leading-8">
              Bersihkan sepatu kesayanganmu dengan mudah, cepat, dan hasil
              maksimal hanya di ShoeClean!
            </p>

            <div className="mt-4 flex flex-wrap gap-2 sm:mt-7 sm:gap-3">
              <Button
                to="/order"
                className="px-4 py-2.5 text-xs sm:px-5 sm:py-3 sm:text-sm"
              >
                Pesan Sekarang <ArrowRight size={15} />
              </Button>

              <Button
                to="/#cara-kerja"
                variant="outline"
                className="px-4 py-2.5 text-xs sm:px-5 sm:py-3 sm:text-sm"
              >
                <Clock3 size={15} /> Lihat Cara Kerja
              </Button>
            </div>

            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[11px] font-semibold text-slate-600 sm:mt-7 sm:gap-6 sm:text-sm">
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={16} className="text-blue-600" />
                Bersih Maksimal
              </span>

              <span className="flex items-center gap-1.5">
                <Zap size={16} className="text-blue-600" />
                Proses 2-3 Hari
              </span>

              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-blue-600" />
                Harga Terjangkau
              </span>
            </div>
          </div>

          {/* SEARCH TRACKING */}
          <div className="container-page relative z-20 order-2 w-full! px-0! lg:order-3 lg:col-span-2">
            <form
              onSubmit={submit}
              className="mx-auto flex max-w-2xl flex-col gap-2 rounded-2xl border border-blue-100 bg-white p-2.5 shadow-xl shadow-blue-900/10 sm:flex-row sm:gap-3 sm:p-3"
            >
              <div className="flex flex-1 items-center gap-3 rounded-xl bg-slate-50 px-3 sm:px-4">
                <Search size={19} className="shrink-0 text-blue-600" />

                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="h-11 w-full bg-transparent text-xs outline-none placeholder:text-slate-400 sm:text-sm"
                  placeholder="Masukkan nomor order untuk tracking..."
                  aria-label="Nomor order untuk tracking"
                />
              </div>

              <Button
                type="submit"
                className="w-full py-3 text-xs sm:w-auto sm:min-w-44 sm:text-sm"
              >
                <PackageSearch size={17} />
                Lacak Pesanan
              </Button>
            </form>

            <p className="mt-2 text-center text-[10px] text-slate-500 sm:mt-3 sm:text-xs">
              Sudah order? Masukkan nomor pesanan untuk melihat status
              pencucian.
            </p>
          </div>

          {/* HERO IMAGE */}
          <div className="relative order-3 flex h-32 items-center justify-center sm:h-52 lg:order-2 lg:h-auto lg:min-h-[340px]">
            <div className="hero-orb absolute inset-0 rounded-full blur-2xl" />

            <img
              className="relative z-10 h-full w-full object-contain drop-shadow-2xl lg:h-auto lg:max-h-[480px] lg:max-w-[570px]"
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1100&q=85"
              alt="Sneaker bersih"
            />

            <div className="absolute bottom-1 right-0 z-20 rounded-xl border border-white bg-white/90 px-3 py-2 shadow-xl sm:bottom-3 sm:p-4">
              <p className="text-xs font-extrabold text-blue-700 sm:text-base">
                Clean Shoes,
              </p>
              <p className="text-[10px] font-semibold text-navy sm:text-sm">
                Happy You! ✨
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="layanan" className="container-page py-16 scroll-mt-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [
              "Hasil Bersih Maksimal",
              "Perawatan detail untuk sepatu kesayangan",
              ShieldCheck,
            ],
            ["Proses Cepat", "Estimasi pengerjaan 2-3 hari", Zap],
            [
              "Aman & Terpercaya",
              "Ditangani oleh tim berpengalaman",
              CheckCircle2,
            ],
            ["Customer Support", "Kami siap membantu kebutuhanmu", Headphones],
          ].map(([title, desc, Icon]) => (
            <div
              key={title}
              className="rounded-2xl border border-blue-100 bg-white p-6 soft-shadow"
            >
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-blue-600">
                <Icon size={25} />
              </div>
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="cara-kerja" className="container-page py-10 scroll-mt-15">
        <div className="mb-8 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Simple & praktis
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-navy">
            Cara Kerja ShoeClean
          </h2>
          <p className="mt-2 text-slate-500">
            Proses mudah, tinggal duduk manis sepatu kamu beres!
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {[
            [
              "01",
              "Pesan Layanan",
              "Pilih layanan dan isi detail sepatu",
              ClipboardList,
            ],
            ["02", "Antar / Jemput", "Kami atur pengambilan sepatu", Bike],
            [
              "03",
              "Proses Pembersihan",
              "Sepatu dibersihkan secara profesional",
              WashingMachine,
            ],
            ["04", "Sepatu Kembali", "Sepatu bersih diantar ke rumah", Package],
          ].map(([n, t, d, I]) => (
            <div
              key={n}
              className="rounded-2xl border border-blue-100 bg-white p-6 text-center"
            >
              <span className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-blue-600 text-sm font-extrabold text-white">
                {n}
              </span>
              <I className="mx-auto my-5 text-blue-600" size={30} />
              <h3 className="font-bold">{t}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section
        id="tentang"
        className="container-page mt-12 grid gap-6 lg:grid-cols-[1fr_1.2fr] scroll-mt-25"
      >
        <div className="rounded-3xl bg-navy p-8 text-white">
          <p className="text-sm font-bold text-blue-200">DIPERCAYA PELANGGAN</p>
          <h2 className="mt-3 text-3xl font-extrabold">
            Sepatu bersih, kamu makin percaya diri.
          </h2>
          <p className="mt-4 leading-7 text-blue-100">
            Kami percaya setiap sepatu punya cerita. ShoeClean hadir untuk
            menjaga setiap langkah tetap nyaman dan penuh percaya diri.
          </p>
          <Button
            to="/order"
            className="mt-7 bg-white text-blue-700 hover:bg-blue-50"
          >
            Mulai Pesan <ArrowRight size={17} />
          </Button>
        </div>
        <div className="rounded-3xl border border-blue-100 bg-white p-8">
          <h3 className="text-xl font-extrabold">Apa kata pelanggan kami?</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              [
                "Sarah Amelia",
                "Hasilnya benar-benar bersih! Pelayanannya juga cepat banget.",
              ],
              [
                "Rizky Pratama",
                "Website-nya mudah, prosesnya jelas, sepatu jadi kayak baru lagi!",
              ],
            ].map(([name, quote]) => (
              <div key={name} className="rounded-2xl bg-blue-50/70 p-5">
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="my-3 text-sm leading-6 text-slate-600">
                  “{quote}”
                </p>
                <p className="text-sm font-bold text-navy">{name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container-page mt-12">
        <div className="flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 to-blue-500 p-8 text-white md:flex-row md:items-center md:p-12">
          <div>
            <p className="text-sm font-semibold text-blue-100">
              Waktunya sepatu kamu tampil maksimal
            </p>
            <h2 className="mt-2 max-w-xl text-3xl font-extrabold">
              Pesan sekarang dan rasakan perbedaannya!
            </h2>
          </div>
          <Button
            to="/order"
            className="shrink-0 bg-white text-blue-700 hover:bg-blue-50"
          >
            Pesan Sekarang <ArrowRight size={17} />
          </Button>
        </div>
      </section>
    </main>
  );
}

export default Home;
