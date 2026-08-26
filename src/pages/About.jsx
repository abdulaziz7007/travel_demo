const stats = [
  { value: "12,000+", label: "Baxtli mijozlar" },
  { value: "48", label: "Davlatlar bo'ylab yo'nalish" },
  { value: "7 yil", label: "Bozordagi tajriba" },
  { value: "4.9/5", label: "O'rtacha mijoz bahosi" },
];

const values = [
  {
    title: "Samimiylik",
    text: "Har bir mijozga oilaviy iliqlik bilan yondashamiz — sizning qulayligingiz biz uchun birinchi o'rinda.",
  },
  {
    title: "Ishonchlilik",
    text: "Narxlar va shartlar hech qanday yashirin to'lovlarsiz, aynan ko'rsatilganidek qoladi.",
  },
  {
    title: "Qulaylik",
    text: "Bir necha bosishda chipta tanlash, bron qilish va sayohatga tayyorlanish mumkin.",
  },
];

export default function About() {
  return (
    <div>
      <section className="relative overflow-hidden bg-teal-50/60 py-20">
        <div className="pointer-events-none absolute -right-16 top-10 h-64 w-64 rounded-full bg-apricot-100 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <span className="eyebrow">Biz haqimizda</span>
          <h1 className="mt-6 font-display text-4xl font-semibold text-ink sm:text-5xl">
            Sayohatni har kimga <span className="italic text-teal-500">yaqinlashtiramiz</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl font-body text-lg leading-relaxed text-ink-soft">
            2018-yilda kichik jamoa bo'lib boshlagan Sayyoh, bugungi kunda minglab odamlarga
            o'z orzularidagi sayohatni amalga oshirishga yordam bermoqda. Bizning maqsadimiz —
            chiptani topishni emas, balki sayohatning o'zini yodda qolarli qilish.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-4xl border border-ink/5 bg-white p-8 text-center">
              <p className="font-display text-3xl font-bold text-teal-600">{s.value}</p>
              <p className="mt-2 font-body text-sm text-ink-soft">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-teal-700 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-xl text-center">
            <span className="inline-flex rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-cream/70">
              Bizning qadriyatlarimiz
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold text-cream">
              Nima bizni boshqalardan ajratadi
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <div key={v.title} className="rounded-4xl bg-white/5 p-8 backdrop-blur">
                <span className="font-display text-4xl font-bold text-apricot-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-cream">{v.title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-cream/70">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <span className="eyebrow">Bizning missiyamiz</span>
        <p className="mx-auto mt-6 max-w-2xl font-display text-2xl font-medium italic leading-relaxed text-ink sm:text-3xl">
          "Har bir inson o'z hayotida kamida bitta unutilmas sayohatga loyiq. Biz shu yo'lni
          yengil va yoqimli qilish uchun ishlaymiz."
        </p>
        <p className="mt-6 font-body text-sm font-bold text-ink-soft">— Sayyoh jamoasi</p>
      </section>
    </div>
  );
}
