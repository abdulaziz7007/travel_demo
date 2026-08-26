import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PlaneRoute } from "../components/Illustrations";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [ok, setOk] = useState(false);
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.password || !form.confirm) return setError("Iltimos, barcha maydonlarni to'ldiring.");
    if (form.password.length < 6) return setError("Parol kamida 6 ta belgidan iborat bo'lishi kerak.");
    if (form.password !== form.confirm) return setError("Parollar bir-biriga mos kelmadi.");
    const user = { name: form.name.trim(), email: form.email.trim().toLowerCase(), password: form.password, createdAt: new Date().toISOString() };
    localStorage.setItem("sayyoh_user", JSON.stringify(user));
    localStorage.setItem("sayyoh_auth", JSON.stringify({ name: user.name, email: user.email }));
    window.dispatchEvent(new Event("sayyoh-auth-changed"));
    setOk(true);
    setTimeout(() => navigate("/"), 500);
  };

  return <div className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-10">
    <div className="grid w-full overflow-hidden rounded-5xl bg-cream-card shadow-lift lg:grid-cols-2">
      <div className="order-2 p-8 sm:p-12 lg:order-1">
        <span className="eyebrow">Ro'yxatdan o'tish</span>
        <h1 className="mt-4 font-display text-3xl font-semibold text-ink">Hisob yarating</h1>
        <p className="mt-2 font-body text-sm text-ink-soft">Allaqachon hisobingiz bormi? <Link to="/login" className="font-semibold text-teal-600 hover:underline">Kirish</Link></p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div><label className="label-field">To'liq ism</label><input required name="name" value={form.name} onChange={handleChange} placeholder="Ism Familiya" className="input-field"/></div>
          <div><label className="label-field">Email manzil</label><input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="siz@example.com" className="input-field"/></div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label className="label-field">Parol</label><input required minLength="6" type="password" name="password" value={form.password} onChange={handleChange} placeholder="••••••••" className="input-field"/></div>
            <div><label className="label-field">Parolni tasdiqlang</label><input required type="password" name="confirm" value={form.confirm} onChange={handleChange} placeholder="••••••••" className="input-field"/></div>
          </div>
          {error && <p className="font-body text-sm font-semibold text-apricot-600">{error}</p>}
          {ok && <p className="rounded-xl bg-teal-50 p-3 text-sm font-semibold text-teal-700">Hisob yaratildi! Bosh sahifaga o'tilmoqda...</p>}
          <label className="flex items-start gap-2 font-body text-sm text-ink-soft"><input required type="checkbox" className="mt-0.5 h-4 w-4 rounded border-ink/20 text-teal-500"/> <span>Foydalanish shartlariga roziman.</span></label>
          <button type="submit" className="btn-primary w-full">Ro'yxatdan o'tish</button>
        </form>
      </div>
      <div className="relative order-1 hidden flex-col justify-between bg-apricot-500 p-10 text-white lg:order-2 lg:flex">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/15"/>
        <div className="relative"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">✈</span><h2 className="mt-8 font-display text-3xl font-semibold leading-tight">Sayohat oilasiga <br/> qo'shiling.</h2><p className="mt-4 max-w-xs text-sm text-white/85">Profilingizda sevimli yo'nalishlar, bronlar va shaxsiy takliflarni saqlang.</p></div>
        <div className="relative text-white/70"><PlaneRoute /></div>
      </div>
    </div>
  </div>;
}
