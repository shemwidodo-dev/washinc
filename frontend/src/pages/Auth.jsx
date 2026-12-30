import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  ShieldCheck,
  Zap,
  Eye,
  EyeOff,
  LockKeyhole,
  Smartphone,
  User,
} from "lucide-react";
import Logo from "../components/Logo";
import Button from "../components/Button";
function Field({ label, children, wide }) {
  return (
    <label className={`block ${wide ? "sm:col-span-2" : ""}`}>
      <span className="mb-2 block text-sm font-bold">{label}</span>
      {children}
    </label>
  );
}
function Auth({ register = false }) {
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (register && form.password !== form.confirm) {
      setMessage("Konfirmasi password belum sama.");
      return;
    }
    setMessage(
      register
        ? "Akun demo berhasil dibuat. Silakan login."
        : "Login demo berhasil. Pilih dashboard untuk mencoba role.",
    );
    if (!register) setTimeout(() => navigate("/admin"), 700);
  };
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-linear-to-br from-[#0e8070] to-[#56d3c2] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Logo light />
        <div className="relative z-10 max-w-lg">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-100">
            ShoeClean care
          </p>
          <h1 className="mt-5 text-5xl font-extrabold leading-tight">
            {register
              ? "Bergabung dan rawat sepatu kesayanganmu."
              : "Sepatu Bersih, Langkah Lebih Percaya Diri."}
          </h1>
          <p className="mt-5 text-lg leading-8 text-blue-100">
            Layanan cuci sepatu profesional dengan proses mudah, cepat, dan
            terpercaya.
          </p>
          <div className="mt-8 flex gap-3 text-sm font-semibold">
            <ShieldCheck /> Hasil maksimal <Zap /> Proses cepat
          </div>
        </div>
        <p className="text-sm text-blue-100">© 2026 ShoeClean</p>
        <div className="absolute -bottom-28 -right-16 h-96 w-96 rounded-full border-[45px] border-white/10" />
      </div>
      <div className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <div className="mb-10 lg:hidden">
            <Logo />
          </div>
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-600"
          >
            <ArrowLeft size={16} /> Kembali ke Home
          </Link>
          <p className="text-sm font-bold text-blue-600">
            {register ? "BUAT AKUN" : "SELAMAT DATANG KEMBALI"}
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-navy">
            {register ? "Daftar Akun" : "Masuk ke Akun Anda"}
          </h2>
          <p className="mt-2 text-slate-500">
            {register
              ? "Lengkapi data berikut untuk membuat akun."
              : "Silakan login untuk melanjutkan."}
          </p>
          <form onSubmit={submit} className="mt-8 space-y-4">
            {register && (
              <Field label="Nama lengkap">
                <div className="relative">
                  <User
                    className="absolute left-4 top-3.5 text-slate-400"
                    size={18}
                  />
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={update}
                    placeholder="Nama lengkap"
                    className="field pl-11"
                  />
                </div>
              </Field>
            )}
            <Field label="Nomor HP">
              <div className="relative">
                <Smartphone
                  className="absolute left-4 top-3.5 text-slate-400"
                  size={18}
                />
                <input
                  required
                  name="phone"
                  value={form.phone}
                  onChange={update}
                  placeholder="08xxxxxxxxxx"
                  className="field pl-11"
                />
              </div>
            </Field>
            <Field label="Password">
              <div className="relative">
                <LockKeyhole
                  className="absolute left-4 top-3.5 text-slate-400"
                  size={18}
                />
                <input
                  required
                  type={show ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={update}
                  placeholder="Masukkan password"
                  className="field pl-11 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute right-4 top-3.5 text-slate-400"
                >
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </Field>
            {register && (
              <Field label="Konfirmasi password">
                <input
                  required
                  type="password"
                  name="confirm"
                  value={form.confirm}
                  onChange={update}
                  placeholder="Ulangi password"
                  className="field"
                />
              </Field>
            )}
            <Button type="submit" className="w-full">
              {register ? "Daftar Sekarang" : "Login"}
            </Button>
          </form>
          {message && (
            <p className="mt-4 rounded-xl bg-blue-50 p-3 text-sm text-blue-700">
              {message}
            </p>
          )}
          <div className="my-6 flex items-center gap-3 text-xs text-slate-400">
            <span className="h-px flex-1 bg-slate-200" />
            atau lanjut dengan
            <span className="h-px flex-1 bg-slate-200" />
          </div>
          <button
            onClick={() =>
              setMessage(
                "Google Login perlu dihubungkan ke Firebase atau Google OAuth.",
              )
            }
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 py-3 text-sm font-bold hover:bg-slate-50"
          >
            <span className="text-lg font-extrabold text-blue-600">G</span>
            {register ? "Daftar" : "Login"} dengan Google
          </button>
          <p className="mt-7 text-center text-sm text-slate-500">
            {register ? "Sudah punya akun? " : "Belum punya akun? "}
            <Link
              className="font-bold text-blue-600"
              to={register ? "/login" : "/register"}
            >
              {register ? "Login di sini" : "Daftar di sini"}
            </Link>
          </p>
          <div className="mt-8 rounded-xl bg-slate-50 p-3 text-xs text-slate-500">
            Demo role:{" "}
            <Link className="font-bold text-blue-600" to="/admin">
              Admin
            </Link>{" "}
            ·{" "}
            <Link className="font-bold text-blue-600" to="/boss">
              Boss
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Auth;
