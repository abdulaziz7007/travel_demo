import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { flights, formatPrice } from "../data/flights";
import FlightCard from "../components/FlightCard";

export default function Profile() {
  const navigate = useNavigate();
  const [user,setUser] = useState(null);
  const [tab,setTab] = useState("profile");
  const [favorites,setFavorites] = useState([]);
  const [bookings,setBookings] = useState([]);

  const load=()=>{
    try { setUser(JSON.parse(localStorage.getItem("sayyoh_user"))); } catch {}
    setFavorites(JSON.parse(localStorage.getItem("sayyoh_favorites")||"[]"));
    setBookings(JSON.parse(localStorage.getItem("sayyoh_bookings")||"[]"));
  };
  useEffect(()=>{load()},[]);

  const logout=()=>{localStorage.removeItem("sayyoh_auth"); window.dispatchEvent(new Event("sayyoh-auth-changed")); navigate("/login");};
  const removeFav=(id)=>{
    const next=favorites.filter(x=>x!==id); localStorage.setItem("sayyoh_favorites",JSON.stringify(next)); setFavorites(next);
  };
  const initials=(user?.name||"U").split(/\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase();

  if(!user) return null;
  const favFlights=flights.filter(f=>favorites.includes(f.id));
  const bookedFlights=bookings.map(id=>flights.find(f=>f.id===id)).filter(Boolean);

  return <div className="mx-auto max-w-6xl px-6 py-12">
    <div className="rounded-5xl bg-gradient-to-br from-teal-500 to-teal-700 p-8 text-white shadow-lift sm:p-10">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-5"><div className="grid h-20 w-20 place-items-center rounded-full bg-white/20 text-2xl font-extrabold ring-4 ring-white/20">{initials}</div><div><p className="text-sm text-white/70">Xush kelibsiz</p><h1 className="font-display text-3xl font-extrabold">{user.name}</h1><p className="mt-1 text-sm text-white/70">{user.email}</p></div></div>
        <button onClick={logout} className="rounded-full bg-white px-5 py-3 text-sm font-bold text-teal-700">Akkauntdan chiqish</button>
      </div>
    </div>
    <div className="mt-8 grid gap-4 sm:grid-cols-3">
      {[["Sevimlilar",favorites.length,"♡"],["Bronlar",bookings.length,"✓"],["Yo'nalishlar",flights.length,"✈"]].map(([a,b,c])=><div key={a} className="rounded-3xl bg-cream-card p-6 shadow-soft"><span className="text-2xl text-apricot-500">{c}</span><p className="mt-3 text-sm text-ink-faint">{a}</p><b className="font-display text-2xl">{b}</b></div>)}
    </div>
    <div className="mt-8 flex gap-2 rounded-2xl bg-cream-card p-2 shadow-soft">
      {[[ "profile","Profilim"],["favorites","Sevimlilar"],["bookings","Bronlar"]].map(([id,label])=><button key={id} onClick={()=>setTab(id)} className={`rounded-xl px-5 py-3 text-sm font-bold ${tab===id?"bg-white text-teal-600 shadow-sm":"text-ink-soft"}`}>{label}</button>)}
    </div>
    {tab==="profile" && <div className="mt-6 grid gap-5 md:grid-cols-2"><div className="rounded-3xl bg-cream-card p-7 shadow-soft"><h2 className="font-display text-xl font-bold">Shaxsiy ma'lumotlar</h2><div className="mt-5 space-y-4"><div><p className="text-xs text-ink-faint">To'liq ism</p><p className="mt-1 font-semibold">{user.name}</p></div><div><p className="text-xs text-ink-faint">Email</p><p className="mt-1 font-semibold">{user.email}</p></div><div><p className="text-xs text-ink-faint">Ro'yxatdan o'tgan</p><p className="mt-1 font-semibold">{new Date(user.createdAt).toLocaleDateString("uz-UZ")}</p></div></div></div><div className="rounded-3xl bg-cream-card p-7 shadow-soft"><h2 className="font-display text-xl font-bold">Tezkor havolalar</h2><div className="mt-5 grid gap-3"><Link to="/uchish-narxlari" className="btn-primary w-full">✈ Yangi parvoz topish</Link><button onClick={()=>setTab("favorites")} className="btn-secondary w-full">♡ Sevimlilarim</button></div></div></div>}
    {tab==="favorites" && <div className="mt-6">{favFlights.length ? <div className="space-y-5">{favFlights.map(f=><div key={f.id} className="relative"><FlightCard flight={f}/><button onClick={()=>removeFav(f.id)} className="absolute right-4 top-4 z-10 rounded-full bg-white px-3 py-2 text-xs font-bold text-apricot-600 shadow">Sevimlidan olib tashlash</button></div>)}</div> : <div className="rounded-3xl bg-cream-card p-12 text-center shadow-soft"><p className="font-display text-xl font-bold">Hali sevimli parvozlar yo'q</p><Link to="/uchish-narxlari" className="btn-primary mt-5">Parvozlarni ko'rish</Link></div>}</div>}
    {tab==="bookings" && <div className="mt-6 space-y-4">{bookedFlights.length ? bookedFlights.map(f=><div key={f.id} className="flex items-center justify-between rounded-3xl bg-cream-card p-6 shadow-soft"><div><p className="text-xs font-bold text-teal-600">{f.fromCode} → {f.toCode}</p><h3 className="mt-1 font-display text-xl font-bold">{f.from} — {f.to}</h3><p className="mt-1 text-sm text-ink-faint">{f.date} · {f.airline}</p></div><div className="text-right"><p className="text-xs text-ink-faint">Narx</p><b className="font-display text-xl text-teal-600">{formatPrice(f.price)}</b></div></div>) : <div className="rounded-3xl bg-cream-card p-12 text-center shadow-soft"><p className="font-display text-xl font-bold">Hali bronlar yo'q</p><Link to="/uchish-narxlari" className="btn-primary mt-5">Sayohat tanlash</Link></div>}</div>}
  </div>;
}
