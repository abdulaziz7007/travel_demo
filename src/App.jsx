import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Flights from "./pages/Flights";
import Detail from "./pages/Detail";
import Profile from "./pages/Profile";

const isAuthed = () => !!localStorage.getItem("sayyoh_auth");

function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-32 text-center">
      <p className="font-display text-6xl font-bold text-teal-500">404</p>
      <p className="mt-4 font-display text-2xl font-semibold text-ink">Sahifa topilmadi</p>
      <p className="mt-2 font-body text-ink-soft">Siz izlayotgan sahifa mavjud emas.</p>
    </div>
  );
}

function ProtectedRoute({ children }) {
  return isAuthed() ? children : <Navigate to="/register" replace />;
}

function AuthOnly({ children }) {
  return isAuthed() ? <Navigate to="/" replace /> : children;
}

function Layout() {
  const location = useLocation();
  const authPage = ["/login", "/register"].includes(location.pathname);
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      {!authPage && <Navbar />}
      <main className="flex-1">
        <Routes>
          <Route path="/login" element={<AuthOnly><Login /></AuthOnly>} />
          <Route path="/register" element={<AuthOnly><Register /></AuthOnly>} />
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
          <Route path="/uchish-narxlari" element={<ProtectedRoute><Flights /></ProtectedRoute>} />
          <Route path="/detail/:id" element={<ProtectedRoute><Detail /></ProtectedRoute>} />
          <Route path="/profil" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!authPage && <Footer />}
    </div>
  );
}

export default function App() {
  return <Layout />;
}


function Auth({ register = false }) {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    setError("");

    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim().toLowerCase();
    const password = String(fd.get("password") || "");
    const confirm = String(fd.get("confirm") || "");

    const accounts = JSON.parse(localStorage.getItem("skytrip_accounts") || "[]");

    if (register) {
      if (!name) return setError("Ismingizni kiriting.");
      if (password.length < 6) return setError("Parol kamida 6 ta belgidan iborat bo‘lsin.");
      if (password !== confirm) return setError("Parollar bir xil emas.");
      if (accounts.some((a) => a.email === email)) return setError("Bu email allaqachon ro‘yxatdan o‘tgan.");

      const account = {
        id: Date.now(),
        name,
        email,
        password,
        createdAt: new Date().toISOString()
      };
      localStorage.setItem("skytrip_accounts", JSON.stringify([...accounts, account]));
      localStorage.setItem("skytrip_user", JSON.stringify(account));
      window.dispatchEvent(new Event("skytrip-auth"));
      navigate("/");
      return;
    }

    const account = accounts.find((a) => a.email === email && a.password === password);
    if (!account) return setError("Email yoki parol noto‘g‘ri.");

    localStorage.setItem("skytrip_user", JSON.stringify(account));
    window.dispatchEvent(new Event("skytrip-auth"));
    navigate("/");
  };

  return (
    <main className="flex min-h-[calc(100vh-74px)] items-center justify-center bg-[#faf9f6] px-5 py-14">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[36px] bg-white shadow-soft md:grid-cols-2">
        <div className="hidden bg-ink p-10 text-white md:block">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10">
            <Plane size={25} />
          </div>
          <h2 className="mt-20 font-display text-4xl font-extrabold leading-tight">
            Keyingi sarguzashtingiz shu yerdan boshlanadi.
          </h2>
          <p className="mt-5 leading-7 text-slate-300">
            SkyTrip bilan dunyoning eng chiroyli joylariga bir necha bosqichda boring.
          </p>
        </div>

        <div className="p-7 sm:p-10">
          <h1 className="font-display text-3xl font-extrabold">
            {register ? "Hisob yaratish" : "Xush kelibsiz!"}
          </h1>
          <p className="mt-2 text-slate-500">
            {register
              ? "Bepul akkaunt oching va sayohatni boshlang."
              : "Akkauntingizga kiring va sayohatni davom ettiring."}
          </p>

          {error && (
            <div className="mt-5 rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={submit} className="mt-8 space-y-4">
            {register && (
              <label className="block">
                <span className="mb-2 block text-sm font-bold">Ismingiz</span>
                <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
                  <User size={18} className="text-slate-400" />
                  <input
                    name="name"
                    required
                    className="w-full bg-transparent outline-none"
                    placeholder="Ismingiz"
                  />
                </div>
              </label>
            )}

            <label className="block">
              <span className="mb-2 block text-sm font-bold">Email</span>
              <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
                <Mail size={18} className="text-slate-400" />
                <input
                  name="email"
                  required
                  type="email"
                  className="w-full bg-transparent outline-none"
                  placeholder="siz@email.com"
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-bold">Parol</span>
              <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
                <Lock size={18} className="text-slate-400" />
                <input
                  name="password"
                  required
                  minLength="6"
                  type={showPassword ? "text" : "password"}
                  className="w-full bg-transparent outline-none"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Parolni yashirish" : "Parolni ko‘rsatish"}
                  className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white hover:text-brand"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </label>

            {register && (
              <label className="block">
                <span className="mb-2 block text-sm font-bold">Parolni tasdiqlang</span>
                <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
                  <Lock size={18} className="text-slate-400" />
                  <input
                    name="confirm"
                    required
                    minLength="6"
                    type={showConfirm ? "text" : "password"}
                    className="w-full bg-transparent outline-none"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((v) => !v)}
                    aria-label={showConfirm ? "Parolni yashirish" : "Parolni ko‘rsatish"}
                    className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white hover:text-brand"
                  >
                    {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </label>
            )}

            <button className="w-full rounded-2xl bg-brand px-5 py-4 font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5">
              {register ? "Ro‘yxatdan o‘tish" : "Kirish"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            {register ? "Akkauntingiz bormi? " : "Akkauntingiz yo‘qmi? "}
            <Link className="font-bold text-brand" to={register ? "/login" : "/register"}>
              {register ? "Kirish" : "Ro‘yxatdan o‘tish"}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
