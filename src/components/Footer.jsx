import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-ink/5 bg-teal-700 text-cream">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-apricot-500 text-white">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  <path d="M2 16l4-1 4.5 4.5 1.5-.5-3-6 6-2 6.5 2 1-1.5-9-6-1.5 1L15 9l-6 2-4-1.5L4 11l3 2.5L2 16z" />
                </svg>
              </span>
              <span className="font-display text-xl font-semibold">Sayyoh.</span>
            </div>
            <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-cream/70">
              Har bir sayohat — yangi hikoya. Biz sizga eng qulay narx va eng iliq xizmatni taklif qilamiz.
            </p>
          </div>

          <div>
            <h4 className="font-body text-sm font-bold uppercase tracking-wider text-cream/50">Sahifalar</h4>
            <ul className="mt-4 space-y-2.5 font-body text-sm text-cream/80">
              <li><Link to="/" className="hover:text-apricot-300">Bosh sahifa</Link></li>
              <li><Link to="/uchish-narxlari" className="hover:text-apricot-300">Uchish narxlari</Link></li>
              <li><Link to="/about" className="hover:text-apricot-300">Biz haqimizda</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-body text-sm font-bold uppercase tracking-wider text-cream/50">Hisob</h4>
            <ul className="mt-4 space-y-2.5 font-body text-sm text-cream/80">
              <li><Link to="/login" className="hover:text-apricot-300">Kirish</Link></li>
              <li><Link to="/register" className="hover:text-apricot-300">Ro'yxatdan o'tish</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-body text-sm font-bold uppercase tracking-wider text-cream/50">Aloqa</h4>
            <ul className="mt-4 space-y-2.5 font-body text-sm text-cream/80">
              <li><a href="tel:+998932135544" className="hover:text-apricot-300">+998 93 213 55 44</a></li>
              <li>
                <a href="http://t.me/uzb_codes" target="_blank" rel="noopener noreferrer" className="hover:text-apricot-300">Telegram</a>
              </li>
              <li><a href="http://instagram.com/abdulaziz.khatam0v" target="_blank" rel="noopener noreferrer" className="hover:text-apricot-300">Instagram</a></li>
              <li>Toshkent, O'zbekiston</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-6 font-body text-xs text-cream/50 md:flex-row">
          <p>© {new Date().getFullYear()} Sayyoh. Barcha huquqlar himoyalangan.</p>
          <p>Yaxshi sayohat — yaxshi kayfiyat bilan boshlanadi.</p>
        </div>
      </div>
    </footer>
  );
}
