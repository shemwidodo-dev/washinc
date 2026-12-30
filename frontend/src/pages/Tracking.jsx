import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Search,
  Headphones,
  CheckCircle2,
  Clock3,
  Truck,
  WashingMachine,
  ClipboardList,
  Bike,
} from "lucide-react";
import Button from "../components/Button";
const ordersSeed = [
  {
    id: "SC-202612001",
    customer: "Andi Pratama",
    phone: "081234567890",
    shoe: "Nike Air Force 1",
    service: "Deep Clean",
    date: "09 Des 2026",
    price: 45000,
    status: "Dicuci",
  },
  {
    id: "SC-202612002",
    customer: "Sarah Amelia",
    phone: "081298765432",
    shoe: "Adidas Samba",
    service: "Fast Clean",
    date: "09 Des 2026",
    price: 35000,
    status: "Dikeringkan",
  },
  {
    id: "SC-202612003",
    customer: "Rizky Putra",
    phone: "085712345678",
    shoe: "Converse Chuck 70",
    service: "Unyellowing",
    date: "08 Des 2026",
    price: 65000,
    status: "Siap Diantar",
  },
  {
    id: "SC-202612004",
    customer: "Dewi Lestari",
    phone: "081355566677",
    shoe: "New Balance 530",
    service: "Deep Clean",
    date: "08 Des 2026",
    price: 45000,
    status: "Sudah Diambil",
  },
];
const statusList = [
  "Pesanan Diterima",
  "Sudah Diambil",
  "Dicuci",
  "Dikeringkan",
  "Siap Diantar",
  "Selesai",
];
const statusStyle = {
  "Pesanan Diterima": "bg-slate-100 text-slate-600",
  "Sudah Diambil": "bg-brand-50 text-brand-700",
  Dicuci: "bg-brand-100 text-brand-700",
  Dikeringkan: "bg-amber-50 text-amber-700",
  "Siap Diantar": "bg-emerald-50 text-emerald-700",
  Selesai: "bg-green-100 text-green-700",
  Cancel: "bg-rose-50 text-rose-600",
};
function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${statusStyle[status] || "bg-slate-100 text-slate-600"}`}
    >
      {status}
    </span>
  );
}
function Tracking() {
  const { orderId } = useParams();
  const [orders, setOrders] = useState(ordersSeed);
  const [query, setQuery] = useState(orderId || "");
  const [active, setActive] = useState(orderId || "");
  const [error, setError] = useState(
    orderId
      ? "Nomor order tidak ditemukan. Periksa kembali nomor pesanan kamu."
      : "",
  );
  const order = orders.find((o) => o.id.toLowerCase() === active.toLowerCase());
  const stepMap = {
    "Pesanan Diterima": 0,
    "Sudah Diambil": 1,
    Dicuci: 2,
    Dikeringkan: 3,
    "Siap Diantar": 4,
    Selesai: 5,
  };
  const current = order ? (stepMap[order.status] ?? 2) : 2;
  const handleSearch = (e) => {
    e.preventDefault();
    const found = orders.find(
      (o) => o.id.toLowerCase() === query.trim().toLowerCase(),
    );
    if (found) {
      setActive(found.id);
      setError("");
    } else {
      setActive("");
      setError(
        "Nomor order tidak ditemukan. Periksa kembali nomor pesanan kamu.",
      );
    }
  };
  return (
    <main className="container-page min-h-[70vh] py-12 pt-25">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-600"
      >
        <ArrowLeft size={16} /> Kembali ke Home
      </Link>
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <span className="rounded-full bg-brand-100 px-4 py-2 text-xs font-bold text-brand-700">
            ORDER TRACKING
          </span>
          <h1 className="mt-5 text-3xl font-extrabold text-[#002722] sm:text-4xl">
            Lacak Status Pencucian Sepatumu
          </h1>
          <p className="mt-3 text-slate-500">
            Pantau proses pencucian sepatu kamu dengan mudah.
          </p>
        </div>
        <form
          onSubmit={handleSearch}
          className="mt-8 flex flex-col gap-3 rounded-2xl border border-brand-100 bg-white p-3 shadow-lg sm:flex-row"
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Masukkan nomor order"
            className="h-12 flex-1 rounded-xl bg-slate-50 px-4 outline-none focus:ring-2 focus:ring-brand-200"
          />
          <Button type="submit">
            <Search size={17} /> Lacak Order
          </Button>
        </form>
        {error && (
          <p className="mt-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-600">
            {error}
          </p>
        )}
        {order && (
          <div className="mt-8 rounded-3xl border border-brand-100 bg-white p-6 shadow-xl shadow-brand-900/5 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <p className="text-sm text-slate-500">Nomor Order</p>
                <h2 className="mt-1 text-xl font-extrabold">{order.id}</h2>
                <p className="mt-1 text-sm text-slate-500">
                  {order.date} · Estimasi 2-3 hari
                </p>
              </div>
              <StatusBadge status={order.status} />
            </div>
            <h3 className="mt-6 font-bold">Status Pesanan</h3>
            <div className="mt-7 grid grid-cols-3 gap-4 sm:grid-cols-6">
              {statusList.map((s, i) => {
                const done = i <= current;
                const Icon = [
                  ClipboardList,
                  Truck,
                  WashingMachine,
                  Clock3,
                  Bike,
                  CheckCircle2,
                ][i];
                return (
                  <div key={s} className="relative text-center">
                    <div
                      className={`mx-auto grid h-11 w-11 place-items-center rounded-full ${done ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-400"}`}
                    >
                      <Icon size={19} />
                    </div>
                    <p
                      className={`mt-3 text-xs font-bold ${done ? "text-brand-700" : "text-slate-400"}`}
                    >
                      {s}
                    </p>
                    {i < 5 && (
                      <div
                        className={`absolute left-[calc(50%+26px)] top-5 hidden h-0.5 w-[calc(100%-20px)] sm:block ${i < current ? "bg-brand-500" : "bg-slate-200"}`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-brand-50 p-5">
                <p className="text-xs font-semibold text-slate-500">
                  DETAIL SEPATU
                </p>
                <h4 className="mt-2 font-extrabold">{order.shoe}</h4>
                <p className="mt-1 text-sm text-slate-500">
                  1 pasang · {order.service}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-5">
                <p className="text-xs font-semibold text-slate-500">
                  INFORMASI PESANAN
                </p>
                <p className="mt-2 text-sm">
                  <span className="text-slate-500">Nama:</span>{" "}
                  <b>{order.customer}</b>
                </p>
                <p className="mt-1 text-sm">
                  <span className="text-slate-500">Total:</span>{" "}
                  <b>Rp {order.price.toLocaleString("id-ID")}</b>
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-brand-100 p-4 text-sm text-slate-600">
              <Headphones className="shrink-0 text-brand-600" /> Butuh bantuan?
              Hubungi customer service kami di <b>0822-4549-9263</b>.
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default Tracking;
