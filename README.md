# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.


## Yangi funksiyalar
- Birinchi kirishda faqat Register/Login ko'rinadi.
- Register'dan keyin foydalanuvchi avtomatik tizimga kiradi.
- Foydalanuvchi ma'lumotlari `localStorage`da saqlanadi.
- Navbar'da foydalanuvchining ismi va 2 harfli dumaloq avatar ko'rinadi.
- Logout.
- Profil sahifasi `/profil`.
- Sevimli parvozlarni saqlash (`sayyoh_favorites`).
- Bronlarni saqlash (`sayyoh_bookings`).
- Profil ichida sevimlilar va bronlar ko'rinadi.
- Himoyalangan sahifalar: Home, About, Uchish narxlari, Detail, Profil.
- Auth bo'lmagan foydalanuvchi protected sahifalarga kira olmaydi.


## Auth update
- Login va Register sahifalarida parolni ko‘rsatish/yashirish uchun ko‘zcha tugmasi bor.
- Register paytida parol tasdiqlanadi.
- Email takroriy ro‘yxatdan o‘tishdan himoyalangan.
- Login xatolari ekranda ko‘rsatiladi.
- Aktiv foydalanuvchi localStorage'da saqlanadi.
