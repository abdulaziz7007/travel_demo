import { Link, useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { getFlightById, flights, formatPrice } from "../data/flights";
import { DestinationArt } from "../components/Illustrations";

const amenities = [
  { label: "Yo'lda ovqatlanish", icon: "M8.1 13.34l2.83-2.83L3.91 3.5a4.008 4.008 0 000 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.9-1.9 2.37-4.55 1.02-5.9-1.35-1.35-4-.88-5.9 1.02-1.59 1.59-2.09 3.74-1.38 5.27L3.7 21.78l1.41 1.41L12 16.29l6.88 6.88 1.41-1.41L13.31 14.9l1.57-1.37z" },
  { label: "Bagaj 23kg", icon: "M10 2a2 2 0 00-2 2v1H5.5A1.5 1.5 0 004 6.5v13A1.5 1.5 0 005.5 21h13a1.5 1.5 0 001.5-1.5v-13A1.5 1.5 0 0018.5 5H16V4a2 2 0 00-2-2h-4zm0 2h4v1h-4V4zm-4 3h12v12H6V7z" },
  { label: "Wi-Fi mavjud", icon: "M12 21l3-3.25C13.72 16.65 12.9 16 12 16s-1.72.65-3 1.75L12 21zm0-18C7.31 3 3.07 4.9.29 7.9L2 9.7C4.35 7.16 7.98 5.5 12 5.5s7.65 1.66 10 4.2l1.71-1.8C20.93 4.9 16.69 3 12 3zm0 6c-2.76 0-5.26 1.12-7.07 2.93l1.72 1.81C7.98 12.42 9.87 11.5 12 11.5s4.02.92 5.35 2.24l1.72-1.81C17.26 10.12 14.76 9 12 9z" },
  { label: "O'zgartirish mumkin", icon: "M12 5V2L7 7l5 5V9c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46A7.93 7.93 0 0020 15c0-4.42-3.58-8-8-8zm-6 8c0-1.01.25-1.97.7-2.8L5.24 8.74A7.93 7.93 0 004 13c0 4.42 3.58 8 8 8v3l5-5-5-5v3c-3.31 0-6-2.69-6-6z" },
];

export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const flight = getFlightById(id);
  const [booked, setBooked] = useState(() => JSON.parse(localStorage.getItem("sayyoh_bookings") || "[]").includes(id));

  if (!flight) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <p className="font-display text-2xl font-semibold text-ink">Parvoz topilmadi</p>
        <p className="mt-2 font-body text-ink-soft">Bu yo'nalish mavjud emas yoki o'chirilgan bo'lishi mumkin.</p>
        <Link to="/uchish-narxlari" className="btn-primary mt-6 inline-flex">
          Barcha parvozlarga qaytish
        </Link>
      </div>
    );
  }

  const related = flights.filter((f) => f.id !== flight.id).slice(0, 3);
  const book = () => {
    const current = JSON.parse(localStorage.getItem("sayyoh_bookings") || "[]");
    if (!current.includes(flight.id)) localStorage.setItem("sayyoh_bookings", JSON.stringify([...current, flight.id]));
    setBooked(true);
  };

  return (
    <div>
      {/* Hero header */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${flight.gradient} py-16`}>
        <div className="mx-auto max-w-6xl px-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 font-body text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Orqaga
          </button>

          <div className="mt-6 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <span className="eyebrow">{flight.country}</span>
              <h1 className="mt-4 font-display text-4xl font-semibold text-ink sm:text-5xl">
                {flight.from} — {flight.to}
              </h1>
              <p className="mt-3 max-w-lg font-body text-ink-soft">{flight.description}</p>
            </div>
            <div className="h-40 w-56 shrink-0">
              <DestinationArt type={flight.illustration} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Left: flight info */}
          <div className="space-y-8 lg:col-span-2">
            {/* Route timeline */}
            <div className="rounded-4xl bg-cream-card p-8 shadow-soft">
              <h2 className="font-display text-xl font-semibold text-ink">Parvoz tafsilotlari</h2>
              <div className="mt-8 flex items-center gap-4">
                <div className="text-center">
                  <p className="font-display text-2xl font-bold text-ink">{flight.fromCode}</p>
                  <p className="font-body text-xs text-ink-faint">{flight.from}</p>
                </div>
                <div className="relative flex-1">
                  <div className="dotted-divider" />
                  <svg viewBox="0 0 24 24" className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rotate-90 bg-cream-card text-teal-500" fill="currentColor">
                    <path d="M2 16l4-1 4.5 4.5 1.5-.5-3-6 6-2 6.5 2 1-1.5-9-6-1.5 1L15 9l-6 2-4-1.5L4 11l3 2.5L2 16z" />
                  </svg>
                </div>
                <div className="text-center">
                  <p className="font-display text-2xl font-bold text-ink">{flight.toCode}</p>
                  <p className="font-body text-xs text-ink-faint">{flight.to}</p>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-dashed border-ink/10 pt-6 text-center">
                <div>
                  <p className="font-body text-xs text-ink-faint">Davomiyligi</p>
                  <p className="mt-1 font-body text-sm font-bold text-ink">{flight.duration}</p>
                </div>
                <div>
                  <p className="font-body text-xs text-ink-faint">Sana</p>
                  <p className="mt-1 font-body text-sm font-bold text-ink">{flight.date}</p>
                </div>
                <div>
                  <p className="font-body text-xs text-ink-faint">Bekatlar</p>
                  <p className="mt-1 font-body text-sm font-bold text-ink">{flight.stops}</p>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div className="rounded-4xl bg-cream-card p-8 shadow-soft">
              <h2 className="font-display text-xl font-semibold text-ink">Xizmatlar</h2>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {amenities.map((a) => (
                  <div key={a.label} className="flex flex-col items-center gap-2 rounded-2xl bg-teal-50 p-4 text-center">
                    <svg viewBox="0 0 24 24" className="h-6 w-6 text-teal-600" fill="currentColor">
                      <path d={a.icon} />
                    </svg>
                    <span className="font-body text-xs font-semibold text-ink-soft">{a.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <div className="rounded-4xl bg-cream-card p-8 shadow-soft">
              <h2 className="font-display text-xl font-semibold text-ink">Manzildagi diqqatga sazovor joylar</h2>
              <ul className="mt-5 space-y-3">
                {flight.gallery.map((g) => (
                  <li key={g} className="flex items-center gap-3 font-body text-sm text-ink-soft">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-apricot-500" />
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: booking card */}
          <div>
            <div className="sticky top-24 rounded-4xl bg-cream-card p-8 shadow-lift">
              <p className="font-body text-xs font-bold uppercase tracking-wider text-ink-faint">Narxi</p>
              <p className="mt-1 font-display text-3xl font-bold text-teal-600">{formatPrice(flight.price)}</p>
              <p className="mt-1 font-body text-xs text-ink-faint">bir yo'lovchi uchun, bir tomonlama</p>

              <div className="mt-6 space-y-3 border-t border-dashed border-ink/10 pt-6 font-body text-sm">
                <div className="flex justify-between text-ink-soft">
                  <span>Aviakompaniya</span>
                  <span className="font-semibold text-ink">{flight.airline}</span>
                </div>
                <div className="flex justify-between text-ink-soft">
                  <span>Sinf</span>
                  <span className="font-semibold text-ink">Ekonom</span>
                </div>
                <div className="flex justify-between text-ink-soft">
                  <span>Bekor qilish</span>
                  <span className="font-semibold text-ink">24 soat ichida bepul</span>
                </div>
              </div>

              <button onClick={book} className="btn-primary mt-8 w-full">
                {booked ? "✓ Bron qilingan" : "Hoziroq bron qilish"}
              </button>
              <p className="mt-3 text-center font-body text-xs text-ink-faint">
                Bron qilish uchun hisobga kirish talab qilinadi
              </p>
            </div>
          </div>
        </div>

        {/* Related flights */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-2xl font-semibold text-ink">O'xshash yo'nalishlar</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {related.map((f) => (
                <Link
                  key={f.id}
                  to={`/detail/${f.id}`}
                  className="group overflow-hidden rounded-4xl bg-cream-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
                >
                  <div className={`h-32 bg-gradient-to-br ${f.gradient} p-5`}>
                    <DestinationArt type={f.illustration} />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-semibold text-ink">{f.to}</h3>
                    <p className="mt-1 font-display text-base font-bold text-teal-600">{formatPrice(f.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
