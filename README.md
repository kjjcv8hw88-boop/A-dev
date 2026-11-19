# Nikita.dev — сайт-портфоліо

Односторінковий сайт-портфоліо з живим конструктором у першому екрані і 4 демо-сайтами (`/demo/coffee`, `/demo/nails`, `/demo/sto`, `/demo/dental`).

Стек: Vite + React 19 + react-router, чистий CSS, тести Vitest + Testing Library.

## Локально

Потрібен Node.js 22.22+.

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # усі тести
npm run build      # збірка в dist/
npm run preview    # перегляд зібраної версії
```

## Де що лежить

- `src/data/niches.js` — усе про ніші: назви, кольори, шрифти, послуги, ціни-приклади. Хочете нову нішу — додайте сюди.
- `src/data/contacts.js` — Telegram та Instagram.
- `src/components/` — розділи головної (Hero, Works, Process, Prices, Contact).
- `src/pages/` — демо-сторінки.
- `src/styles/tokens.css` — кольори, шрифти, відступи.
- `src/components/Prices.jsx` — тексти «що входить» (позначені `draft`, перевірте).

## Деплой на Vercel

1. Залийте репозиторій на GitHub.
2. На vercel.com → **Add New… → Project** → імпортуйте репозиторій.
3. Framework Preset: **Vite** (визначиться сам). Build: `npm run build`, Output: `dist`.
4. **Deploy**. `vercel.json` уже налаштований, тому прямі посилання на `/demo/sto` працюють.

## Свій домен

1. Vercel → Project → **Settings → Domains** → додайте домен і пропишіть DNS, як підкаже Vercel.
2. В `index.html` замініть `https://nikita-dev.vercel.app/` у `og:url` та `og:image` на свій домен, щоб прев'ю посилання в Instagram і Telegram показувало картинку.
