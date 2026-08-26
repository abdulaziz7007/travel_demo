import { useMemo, useState } from "react";
import { flights } from "../data/flights";
import FlightCard from "../components/FlightCard";

const sortOptions = [
  { value: "cheap", label: "Avval arzon" },
  { value: "expensive", label: "Avval qimmat" },
];

export default function Flights() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("cheap");

  const filtered = useMemo(() => {
    let list = flights.filter((f) =>
      `${f.from} ${f.to} ${f.country}`.toLowerCase().includes(query.toLowerCase())
    );
    list = [...list].sort((a, b) => (sort === "cheap" ? a.price - b.price : b.price - a.price));
    return list;
  }, [query, sort]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="max-w-2xl">
        <span className="eyebrow">Uchish narxlari</span>
        <h1 className="mt-4 font-display text-4xl font-semibold text-ink">
          Barcha yo'nalishlar bir joyda
        </h1>
        <p className="mt-3 font-body text-ink-soft">
          O'zingizga mos parvozni tanlang — narx, muddat va yo'nalishga qarab saralang.
        </p>
      </div>

      {/* Filter bar */}
      <div className="mt-8 flex flex-col gap-3 rounded-4xl bg-cream-card p-4 shadow-soft sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-faint" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
          </svg>
          <input
            className="input-field pl-11"
            placeholder="Shahar yoki davlat bo'yicha qidiring..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          className="input-field sm:w-56"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {/* Results */}
      <div className="mt-8 space-y-6">
        {filtered.length === 0 ? (
          <div className="rounded-4xl bg-cream-card p-12 text-center shadow-soft">
            <p className="font-display text-xl font-semibold text-ink">Hech narsa topilmadi</p>
            <p className="mt-2 font-body text-sm text-ink-soft">
              Boshqa shahar yoki davlat nomi bilan qidirib ko'ring.
            </p>
          </div>
        ) : (
          filtered.map((f) => <FlightCard key={f.id} flight={f} />)
        )}
      </div>
    </div>
  );
}
