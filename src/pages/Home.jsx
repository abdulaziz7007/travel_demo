import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { flights, formatPrice } from "../data/flights";
import { DestinationArt, PlaneRoute } from "../components/Illustrations";

const features = [
  {
    title: "Eng qulay narxlar",
    text: "Yuzlab aviakompaniyalarni solishtirib, sizga eng arzon chiptani topamiz.",
    icon: (
      <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
    ),
  },
  {
    title: "24/7 yordam",
    text: "Sayohat davomida yuzaga kelgan har qanday savolga tungi-yu kunduzi javob beramiz.",
    icon: <path d="M12 2C6.48 2 2 6.48 2 12v7a2 2 0 002 2h2v-8H4v-1c0-4.42 3.58-8 8-8s8 3.58 8 8v1h-2v8h2a2 2 0 002-2v-7c0-5.52-4.48-10-10-10z" />,
  },
  {
    title: "Xavfsiz to'lov",
    text: "Barcha to'lovlar shifrlangan tizim orqali himoyalangan — xotirjam bron qiling.",
    icon: <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 15l-4-4 1.41-1.41L11 13.17l5.59-5.58L18 9l-7 7z" />,
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [from, setFrom] = useState("Toshkent");
  const [to, setTo] = useState("Samarqand");
  const [date, setDate] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    navigate("/uchish-narxlari");
  };

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-50 via-cream to-cream pt-16 pb-28 sm:pt-24">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-apricot-100 opacity-60 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-teal-100 opacity-70 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Sayohat sizni kutmoqda</span>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-6xl">
              Dunyoni kashf etish{" "}
              <span className="relative italic text-teal-500">
                bugun
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 9c40-8 158-8 196 0" stroke="#E8935C" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>{" "}
              boshlanadi
            </h1>
            <p className="mx-auto mt-6 max-w-lg font-body text-lg text-ink-soft">
              Eng yaxshi chiptalarni toping, orzuingizdagi manzilga qulay va ishonchli parvoz qiling.
              Sayohat — bu shunchaki yo'l emas, bu his-tuyg'u.
            </p>
          </div>

          {/* Search widget */}
          <form
            onSubmit={handleSearch}
            className="mx-auto mt-12 max-w-3xl rounded-4xl bg-cream-card p-3 shadow-lift sm:p-4"
          >
            <div className="grid gap-3 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-end">
              <div>
                <label className="label-field">Qayerdan</label>
                <input
                  className="input-field"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  placeholder="Toshkent"
                />
              </div>
              <div>
                <label className="label-field">Qayerga</label>
                <input
                  className="input-field"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="Samarqand"
                />
              </div>
              <div>
                <label className="label-field">Sana</label>
                <input
                  type="date"
                  className="input-field"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              <button type="submit" className="btn-apricot w-full sm:w-auto">
                Qidirish
              </button>
            </div>
          </form>

          <div className="mx-auto mt-10 max-w-xs text-teal-500 opacity-70">
            <PlaneRoute />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-4xl border border-ink/5 bg-white p-8 transition-shadow hover:shadow-soft">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-apricot-100 text-apricot-500">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
                  {f.icon}
                </svg>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-ink">{f.title}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-ink-soft">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="bg-teal-50/60 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow">Mashhur yo'nalishlar</span>
              <h2 className="mt-4 font-display text-3xl font-semibold text-ink sm:text-4xl">
                Qayerga borishni orzu qilyapsiz?
              </h2>
            </div>
            <Link to="/uchish-narxlari" className="btn-secondary text-sm">
              Barcha yo'nalishlar
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {flights.slice(0, 6).map((f) => (
              <Link
                key={f.id}
                to={`/detail/${f.id}`}
                className="group overflow-hidden rounded-4xl bg-cream-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
              >
                <div className={`h-40 bg-gradient-to-br ${f.gradient} p-6`}>
                  <DestinationArt type={f.illustration} />
                </div>
                <div className="p-6">
                  <p className="font-body text-xs font-bold uppercase tracking-wider text-ink-faint">{f.country}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-ink">{f.to}</h3>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-body text-sm text-ink-soft">dan boshlab</span>
                    <span className="font-display text-lg font-bold text-teal-600">{formatPrice(f.price)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <span className="eyebrow">Sayohatchilar fikri</span>
        <p className="mx-auto mt-6 max-w-2xl font-display text-2xl font-medium italic leading-relaxed text-ink sm:text-3xl">
          "Sayyoh orqali bron qilish shunchalik oson ediki, o'zim ham hayron qoldim. Buxoroga
          qilgan sayohatim hayotimdagi eng iliq xotiralardan biriga aylandi."
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-apricot-500 font-display font-semibold text-white">
            M
          </div>
          <div className="text-left">
            <p className="font-body text-sm font-bold text-ink">Madina Yusupova</p>
            <p className="font-body text-xs text-ink-faint">Toshkent</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-5xl bg-teal-500 px-8 py-16 text-center sm:px-16">
          <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-apricot-500/20" />
          <h2 className="relative font-display text-3xl font-semibold text-cream sm:text-4xl">
            Birinchi sayohatingizni hoziroq rejalashtiring
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl font-body text-teal-50/90">
            Ro'yxatdan o'ting va eksklyuziv chegirmalar, shaxsiy takliflar hamda tezkor bron qilish imkoniyatidan bahramand bo'ling.
          </p>
          <Link to="/register" className="btn-apricot relative mt-8 inline-flex">
            Bepul ro'yxatdan o'tish
          </Link>
        </div>
      </section>
    </div>
  );
}
