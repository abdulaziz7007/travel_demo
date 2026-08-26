import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PlaneRoute } from "../components/Illustrations";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const handleChange = e => setForm({...form,[e.target.name]:e.target.value});
  const handleSubmit = e => {
    e.preventDefault();
    const saved = JSON.parse(localStorage.getItem("sayyoh_user") || "null");
    if (!saved) return setError("Avval ro'yxatdan o'ting.");
    if (form.email.trim().toLowerCase() !== saved.email || form.password !== saved.password) return setError("Email yoki parol noto'g'ri.");
    localStorage.setItem("sayyoh_auth", JSON.stringify({name:saved.name,email:saved.email}));
    window.dispatchEvent(new Event("sayyoh-auth-changed"));
    navigate("/");
  };
  return <div className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-10">
    <div className="grid w-full overflow-hidden rounded-5xl bg-cream-card shadow-lift lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between bg-teal-500 p-10 text-cream lg:flex">
        <div><span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">✈</span><h2 className="mt-8 font-display text-3xl font-semibold leading-tight">Xush kelibsiz,<br/> sayohatchi.</h2><p className="mt-4 max-w-xs text-sm text-cream/80">Hisobingizga kirib, saqlangan yo'nalishlaringiz va bronlaringizni boshqaring.</p></div>
        <div className="text-cream/70"><PlaneRoute /></div>
      </div>
      <div className="p-8 sm:p-12">
        <span className="eyebrow">Hisobga kirish</span><h1 className="mt-4 font-display text-3xl font-semibold text-ink">Xush kelibsiz!</h1>
        <p className="mt-2 text-sm text-ink-soft">Hisobingiz yo'qmi? <Link to="/register" className="font-semibold text-teal-600 hover:underline">Ro'yxatdan o'ting</Link></p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div><label className="label-field">Email manzil</label><input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="siz@example.com" className="input-field"/></div>
          <div><label className="label-field">Parol</label><input required type="password" name="password" value={form.password} onChange={handleChange} placeholder="••••••••" className="input-field"/></div>
          {error && <p className="font-body text-sm font-semibold text-apricot-600">{error}</p>}
          <button type="submit" className="btn-primary w-full">Kirish</button>
        </form>
      </div>
    </div>
  </div>;
}
