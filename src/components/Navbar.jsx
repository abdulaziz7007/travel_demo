import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

const links = [
  { to: "/", label: "Bosh sahifa" },
  { to: "/uchish-narxlari", label: "Uchish narxlari" },
  { to: "/about", label: "Biz haqimizda" },
];

const initials = (name = "") =>
  name.trim().split(/\s+/).map((x) => x[0]).join("").slice(0, 2).toUpperCase() || "U";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [menu, setMenu] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const sync = () => {
      try { setUser(JSON.parse(localStorage.getItem("sayyoh_auth"))); } catch { setUser(null); }
    };
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("sayyoh-auth-changed", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("sayyoh-auth-changed", sync);
    };
  }, []);

  const logout = () => {
    localStorage.removeItem("sayyoh_auth");
    setUser(null);
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-500 text-cream shadow-card">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M2 16l4-1 4.5 4.5 1.5-.5-3-6 6-2 6.5 2 1-1.5-9-6-1.5 1L15 9l-6 2-4-1.5L4 11l3 2.5L2 16z" /></svg>
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-ink">Sayyoh<span className="text-apricot-500">.</span></span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => <NavLink key={l.to} to={l.to} className={({isActive}) => `font-body text-sm font-semibold transition-colors ${isActive ? "text-teal-600" : "text-ink-soft hover:text-teal-600"}`}>{l.label}</NavLink>)}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/profil" className="group flex items-center gap-2 rounded-full bg-white/80 py-1.5 pl-1.5 pr-3 shadow-sm transition hover:shadow-card">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-teal-500 to-teal-700 text-xs font-bold text-white">{initials(user?.name)}</span>
            <span className="max-w-28 truncate text-sm font-bold text-ink">{user?.name?.split(" ")[0] || "Profil"}</span>
          </Link>
          <button onClick={logout} className="rounded-full border border-ink/10 px-4 py-2 text-sm font-semibold text-ink-soft transition hover:bg-white hover:text-apricot-600">Chiqish</button>
        </div>

        <button className="flex h-10 w-10 items-center justify-center rounded-full text-ink md:hidden" onClick={() => setOpen(o=>!o)} aria-label="Menyuni ochish">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">{open ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round"/> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round"/>}</svg>
        </button>
      </div>

      {open && <div className="border-t border-ink/5 bg-cream px-6 py-4 md:hidden">
        <nav className="flex flex-col gap-3">
          {links.map(l=><NavLink key={l.to} to={l.to} onClick={()=>setOpen(false)} className="rounded-xl px-3 py-2 font-body text-sm font-semibold text-ink-soft">{l.label}</NavLink>)}
          <Link to="/profil" onClick={()=>setOpen(false)} className="flex items-center gap-3 rounded-2xl bg-white p-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-teal-500 text-xs font-bold text-white">{initials(user?.name)}</span>
            <span><b className="block">{user?.name}</b><span className="text-xs text-ink-faint">Profilim</span></span>
          </Link>
          <button onClick={logout} className="rounded-xl border border-ink/10 px-4 py-3 text-sm font-semibold text-apricot-600">Chiqish</button>
        </nav>
      </div>}
    </header>
  );
}
