import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { DestinationArt } from "./Illustrations";
import { formatPrice } from "../data/flights";

export default function FlightCard({ flight }) {
  const [fav, setFav] = useState(false);
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("sayyoh_favorites") || "[]");
    setFav(saved.includes(flight.id));
  }, [flight.id]);
  const toggleFavorite = () => {
    const saved = JSON.parse(localStorage.getItem("sayyoh_favorites") || "[]");
    const next = saved.includes(flight.id) ? saved.filter(x => x !== flight.id) : [...saved, flight.id];
    localStorage.setItem("sayyoh_favorites", JSON.stringify(next));
    setFav(next.includes(flight.id));
  };
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-4xl bg-cream-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift sm:flex-row">
      {/* Illustration side */}
      <div className={`relative h-40 shrink-0 bg-gradient-to-br ${flight.gradient} sm:h-auto sm:w-48`}>
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <DestinationArt type={flight.illustration} />
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 font-body text-[11px] font-bold uppercase tracking-wide text-teal-600 backdrop-blur">
          {flight.country}
        </span>
      </div>

      {/* Perforated divider */}
      <div className="relative hidden w-0 sm:block">
        <div className="perforation absolute inset-y-0 left-0 w-px border-l-2 border-dashed border-ink/15" />
      </div>
      <div className="relative block h-0 sm:hidden">
        <div className="perforation absolute inset-x-0 top-0 h-px border-t-2 border-dashed border-ink/15" />
      </div>

      {/* Details side */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-body text-xs font-bold uppercase tracking-wider text-ink-faint">
              {flight.fromCode} → {flight.toCode}
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
              {flight.from} — {flight.to}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={toggleFavorite} aria-label="Sevimliga qo'shish" className="rounded-full bg-white px-3 py-1.5 text-lg text-apricot-500 shadow-sm transition hover:scale-105">{fav ? "♥" : "♡"}</button>
            <span className="rounded-full bg-teal-50 px-3 py-1.5 font-body text-xs font-bold text-teal-600 whitespace-nowrap">{flight.stops}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-body text-sm text-ink-soft">
          <span className="flex items-center gap-1.5">
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-apricot-500" fill="currentColor">
              <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm.75 5v5.25l4.5 2.67-.75 1.23-5.25-3.15V7h1.5z" />
            </svg>
            {flight.duration}
          </span>
          <span className="flex items-center gap-1.5">
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-apricot-500" fill="currentColor">
              <path d="M17 3H7a2 2 0 00-2 2v16l7-3 7 3V5a2 2 0 00-2-2z" />
            </svg>
            {flight.date}
          </span>
          <span className="flex items-center gap-1.5">
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-apricot-500" fill="currentColor">
              <path d="M2 16l4-1 4.5 4.5 1.5-.5-3-6 6-2 6.5 2 1-1.5-9-6-1.5 1L15 9l-6 2-4-1.5L4 11l3 2.5L2 16z" />
            </svg>
            {flight.airline}
          </span>
        </div>

        <div className="flex items-end justify-between border-t border-dashed border-ink/10 pt-4">
          <div>
            <p className="font-body text-xs text-ink-faint">Narxi (bir yo'nalish)</p>
            <p className="font-display text-2xl font-bold text-teal-600">{formatPrice(flight.price)}</p>
          </div>
          <Link to={`/detail/${flight.id}`} className="btn-primary !px-5 !py-2.5 text-sm">
            Batafsil
          </Link>
        </div>
      </div>
    </div>
  );
}
