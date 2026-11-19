# Nikita.dev Portfolio Implementation Plan (v2)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Сайт-портфоліо в редакційній стилістиці з полем-у-заголовку та живим міні-сайтом у hero, 4 демо-сторінками, цінами зі строками й контактами, готовий до деплою на Vercel.

**Architecture:** Vite + React SPA. Усі дані ніш (палітра, шрифти, тексти, послуги, варіант hero) — в одному модулі `src/data/niches.js`; hero-прев'ю (`MiniSite`), кадри «Роботи» і демо-сторінки читають їх. Шрифти ніш підвантажуються на вимогу через `loadFont()`. Роутинг react-router (BrowserRouter + `vercel.json` rewrite).

**Tech Stack:** Vite, React 19, react-router-dom 7, Vitest + @testing-library/react + jsdom, чистий CSS (custom properties), без UI-бібліотек.

**Spec:** `docs/2026-11-19-portfolio-design.md` (v2) — виконавець читає його повністю перед Task 1.

## Global Constraints
- Кольори сайту: Fog `#ECEDEA`, Graphite `#1E2126`, Ochre `#B8893A`; інші — тільки прозорість graphite (лінії 12%, другорядний текст 60%). Охра як колір тексту — лише ≥ 24px.
- Шрифти сайту: Literata (заголовки, 400–500, курсив для назви), Golos Text (текст), JetBrains Mono (мітки). Тільки потрібні ваги, `display=swap`, `preconnect`.
- Пул шрифтів демо (не більше): Literata, Golos Text, Oswald, Tenor Sans. Перевірити наявність літер «ї є ґ і» у Tenor Sans; якщо немає — замінити на Forum.
- Кути 0–4px, без тіней, без градієнтів, без іконок (крім стрілки ↗), без fade-up при скролі.
- Анімується тільки збирання MiniSite при зміні ніші; `prefers-reduced-motion: reduce` — без анімації.
- Бюджет: JS < 120 КБ gzip (головна), LCP < 1.5 с (Lighthouse mobile).
- Мова інтерфейсу: українська. Контакти: `https://t.me/niikita_dev`, `https://instagram.com/nikita.dev.kyiv`.
- Ціни: «Лендинг — від 3 500 грн — від 5 днів», «Сайт до 5 сторінок — від 7 000 грн — від 10 днів».
- Ніякого `dangerouslySetInnerHTML`.

## Review Focus
1. Швидке перемикання ніш посеред анімації → анімація стартує заново, блоки не «застрягають» напівпрозорими (тест у Task 2).
2. `?name=` у URL демо з HTML / 200 символів / порожній → текст екранується, обрізається до 32, порожній = назва за замовчуванням (тест у Task 4).
3. Назва латиницею, з емодзі чи лише з символів (`!!!`) → домен у рамці не порожній і валідного вигляду (тест у Task 1).
4. 360px + довга назва в реченні-з-полем → поле переноситься/звужується, немає горизонтального скролу (перевірка скріншотом у Task 2).
5. Фокус клавіатурою на полі в заголовку і на нішах → видимий фокус-стан (охряне підкреслення), Tab-порядок: поле → ніші → кнопка (тест у Task 2).

---

### Task 1: Scaffold, git, niche data

**Files:**
- Create: `package.json`, `vite.config.js` (з `test: { environment: 'jsdom' }`), `index.html`, `vercel.json` (rewrite `/(.*)` → `/index.html`), `.gitignore`
- Create: `src/data/niches.js`, `src/data/niches.test.js`
- Create: `src/lib/loadFont.js`

**Interfaces:**
- Produces:
  - `NICHE_IDS = ['coffee','nails','sto','dental']` (порядок = порядок у hero і «Роботи»)
  - `NICHES: Record<id, { id, label, defaultName, tagline, services: {name, price}[3], perks: string[3], palette: {bg, fg, accent}, fonts: {display, body}, heroVariant: 'light'|'dark', address, hours }>`
    - coffee: label «Кав'ярня», defaultName «Зерно»; nails: «Манікюр», «Лак & Шовк»; sto: «СТО», «Гараж 17», heroVariant 'dark', display Oswald; dental: «Стоматологія», «Посмішка Плюс».
  - `previewName(input: string, nicheId): string` — trim, порожнє → defaultName, обрізання до 32 символів.
  - `toDomain(name: string): string` — українська транслітерація (офіційна: г→h, ж→zh, х→kh, ц→ts, ч→ch, ш→sh, щ→shch, ю→iu, я→ia, є→ie, ї→i, й→i, и→y), lowercase, лише `[a-z0-9]`, макс. 20 символів, порожній результат → `'site'`, + `'.kyiv.ua'`.
  - `loadFont(family: string): void` — ідемпотентно додає `<link rel=stylesheet>` Google Fonts для сімейства (ваги 400;500), повторний виклик нічого не робить.

- [ ] **Step 1:** `git init` у `nikita-dev/`, `npm create vite@latest . -- --template react`, додати react-router-dom, vitest, @testing-library/react, @testing-library/jest-dom, jsdom. Прибрати демо-контент Vite.
- [ ] **Step 2: Failing tests** у `niches.test.js`:
```js
expect(NICHE_IDS).toEqual(['coffee','nails','sto','dental'])
expect(previewName('', 'sto')).toBe('Гараж 17')
expect(previewName('  Зерно ', 'coffee')).toBe('Зерно')
expect(previewName('x'.repeat(60), 'coffee')).toHaveLength(32)
expect(toDomain('Зерно')).toBe('zerno.kyiv.ua')
expect(toDomain('Гараж 17')).toBe('harazh17.kyiv.ua')
expect(toDomain('Щастя')).toBe('shchastia.kyiv.ua')
expect(toDomain('<b>x</b>')).toBe('bx.kyiv.ua')
expect(toDomain('!!! 🙂')).toBe('site.kyiv.ua')
expect(toDomain('Coffee Lab')).toBe('coffeelab.kyiv.ua')
// кожна ніша: 3 послуги, 3 переваги, усі поля палітри — валідний #hex
```
- [ ] **Step 3:** `npx vitest run` → FAIL (модуль не існує).
- [ ] **Step 4:** Реалізувати `niches.js` і `loadFont.js`. Тексти послуг/цін-прикладів — правдоподібні для Києва (напр. «Капучино — 75 грн», «Заміна мастила — від 600 грн»).
- [ ] **Step 5:** `npx vitest run` → PASS.
- [ ] **Step 6:** Commit `feat: scaffold and niche data`.

### Task 2: Design prototype — tokens, Header, Hero, MiniSite ⛔ checkpoint з власником

**Files:**
- Create: `src/main.jsx`, `src/App.jsx` (роути `/` і `/demo/:id`, поки Demo — заглушка), `src/styles/tokens.css`, `src/styles/base.css`
- Create: `src/components/Header.jsx`, `src/components/Hero.jsx`, `src/components/MiniSite.jsx`, `src/components/Hero.test.jsx`

**Interfaces:**
- Consumes: `NICHES`, `NICHE_IDS`, `previewName`, `toDomain`, `loadFont`
- Produces: `<MiniSite nicheId name animateKey />` — рендер у палітрі/шрифтах ніші, 5 блоків (навбар, hero з назвою, 3 послуги, кнопка, футер) з `style={{'--i': index}}` для поетапної появи; `tokens.css` з `--fog --graphite --ochre --line --muted --font-display --font-body --font-mono --gutter`.

- [ ] **Step 1: Failing tests** у `Hero.test.jsx`:
  - введення «Кава Тут» → текст «Кава Тут» є і в полі, і в MiniSite; домен `kavatut.kyiv.ua` у рамці
  - введення `<b>x</b>` → у DOM немає елемента `b` всередині MiniSite, текст `<b>x</b>` видно
  - клік «СТО» → `aria-pressed="true"` тільки на ньому, MiniSite показує «Гараж 17» (поле порожнє)
  - два швидкі кліки «СТО» → «Манікюр» → у MiniSite змінився `key` (анімація перезапустилась), показано «Лак & Шовк»
  - Tab-порядок: поле → 4 ніші → «Хочу такий сайт ↗»; посилання веде на `https://t.me/niikita_dev`
- [ ] **Step 2:** `npx vitest run` → FAIL.
- [ ] **Step 3:** Реалізувати. Ключові рішення верстки:
  - Заголовок — `<h1>` Literata ~clamp(40px, 6vw, 88px): «Сайт для «` <input> `», який приводить клієнтів.» Поле без рамки, лише нижня лінія 2px graphite, текст курсив ochre; ширина поля по вмісту (`size` = довжина значення, мін. 5 символів, макс. 100% рядка); `aria-label="Назва вашого бізнесу"`, placeholder = defaultName ніші, maxLength 60.
  - Ніші — текстові кнопки через «/», активна ochre з підкресленням.
  - Header: `Nikita.dev` · `Роботи  Ціни` · `Написати ↗`; < 640px — тільки лого + `Написати ↗`, без бургер-меню.
  - Рамка браузера: лінія 1px `--line`, три кружки 8px, домен JetBrains Mono 12px.
  - Анімація: `@keyframes assemble` (opacity 0→1, translateY 8px→0, 400ms, delay `calc(var(--i) * 70ms)`); під `prefers-reduced-motion` — `animation: none`.
  - При зміні ніші викликати `loadFont` для шрифтів ніші.
- [ ] **Step 4:** `npx vitest run` → PASS; `npm run build` → success.
- [ ] **Step 5:** Запустити dev-сервер, скріншоти 1280×800 і 375×812 (+ 360 з назвою з 60 символів): немає горизонтального скролу, нічого не перекривається, всі українські літери рендеряться обраним шрифтом.
- [ ] **Step 6:** Commit `feat: hero prototype`.
- [ ] **Step 7: ⛔ Показати власнику** скріншоти/живу сторінку. Не переходити до Task 3, доки власник не погодить візуальну мову; правки — в цьому ж таску.

### Task 3: Sections — Works, Process, Prices, Contact, Footer

**Files:**
- Create: `src/components/Section.jsx` (`<Section num="01" title="Роботи" id="works">` — лінія + моно-мітка), `Works.jsx`, `Process.jsx`, `Prices.jsx`, `Contact.jsx`, `Footer.jsx`, `src/components/Works.test.jsx`
- Modify: `src/App.jsx` (головна збирає секції), `Header.jsx` (якорі `#works`, `#prices`)

**Interfaces:**
- Consumes: `NICHES`, `NICHE_IDS`, `loadFont`; `<DemoPage nicheId name />` з Task 4 для кадрів — до Task 4 кадр рендерить `MiniSite`, у Task 4 замінюється.
- Produces: `useInView(ref): boolean` у `src/lib/useInView.js` (IntersectionObserver, `rootMargin: '200px'`, один раз true).

- [ ] **Step 1: Failing test** у `Works.test.jsx`: 4 кадри в порядку NICHE_IDS; кожне посилання «Відкрити ↗» веде на `/demo/<id>`; доки `useInView` = false, всередині кадру немає контенту демо (тільки площина з `background` = palette.bg); кадр має `inert` і `aria-hidden`.
- [ ] **Step 2:** `npx vitest run` → FAIL.
- [ ] **Step 3:** Реалізувати. Тексти:
  - Process: «Розмова — день 1», «Дизайн — дні 2–3», «Розробка — дні 3–6», «Запуск — день 7», по одному реченню опису.
  - Prices: дві колонки (моб. — одна), 4–5 пунктів «що входить» на кожну (адаптив, домен і хостинг на рік — уточнити у власника, позначити в коментарі `// draft`), кнопка «Обговорити ↗» → Telegram.
  - Contact: рядок «Напишіть — відповім сьогодні.» Literata ~clamp(36px, 7vw, 112px); Telegram (ochre фон) і Instagram (graphite лінія) великими посиланнями.
  - Footer: «© 2026 Nikita.dev · Київ».
- [ ] **Step 4:** `npx vitest run` → PASS; `npm run build` → success; скріншоти 1280 і 375 всієї сторінки.
- [ ] **Step 5:** Commit `feat: works, process, prices, contact`.

### Task 4: Demo pages

**Files:**
- Create: `src/pages/DemoPage.jsx` (`<DemoPage nicheId name />` — чиста сторінка), `src/pages/DemoRoute.jsx` (роут `/demo/:id`: читає `id` і `?name=`, невідомий id → редірект на `/`), `src/pages/demo.css`, `src/pages/DemoRoute.test.jsx`
- Modify: `src/App.jsx`, `src/components/Works.jsx` (кадр рендерить `DemoPage` у `transform: scale()`), `src/components/Hero.jsx` (додати посилання «Відкрити демо ↗» → `/demo/<id>?name=<encodeURIComponent(name)>` лише якщо назву введено)

**Interfaces:**
- Consumes: `NICHES`, `previewName`, `loadFont`
- Produces: `DemoPage` (використовується Works)

- [ ] **Step 1: Failing tests** у `DemoRoute.test.jsx`:
  - `/demo/sto` → «Гараж 17», плашка «Демо від Nikita.dev» з посиланням «← назад» на `/`
  - `/demo/sto?name=%3Cb%3Ex%3C%2Fb%3E` → текст `<b>x</b>`, немає елемента `b`
  - `/demo/coffee?name=` + 200×«a» → назва довжиною 32
  - `/demo/unknown` → рендериться головна
  - на кожній демо: 3 послуги з цінами, 3 переваги, адреса, графік
- [ ] **Step 2:** `npx vitest run` → FAIL.
- [ ] **Step 3:** Реалізувати. Характер ніш (через `heroVariant` і палітру/шрифти, один шаблон):
  - coffee — теплий світлий, Literata, велика назва, меню-список з крапковими лідерами до ціни;
  - nails — світлий, багато повітря, Tenor Sans, вузька центрована колонка;
  - sto — темний (`heroVariant: 'dark'`), Oswald великим капсом, щільна таблиця послуг;
  - dental — чистий світлий, Golos Text, акцент на «Записатися» і графіку.
  - Відгуки: 2–3 явно вигадані («Олена, клієнтка» без фото). Кнопки запису — `href="#"` з `aria-disabled`, бо контакти-заглушки.
- [ ] **Step 4:** `npx vitest run` → PASS; `npm run build` → success; скріншоти кожної демо 1280 і 375.
- [ ] **Step 5:** Commit `feat: demo pages`.

### Task 5: Head/OG, performance, verification, README

**Files:**
- Modify: `index.html` (title «Nikita.dev — сайти для малого бізнесу в Києві», description, `og:title/description/image/url`, `twitter:card=summary_large_image`, `lang="uk"`, preconnect до fonts.googleapis.com і fonts.gstatic.com, favicon — літера «N» Literata на fog у SVG)
- Create: `public/og.png` (1200×630: fog фон, «Сайт для «Зерно»» Literata + охра, «nikita.dev» моно), `README.md`

- [ ] **Step 1:** Згенерувати `og.png` (напр. рендер HTML-сторінки скріншотом 1200×630) і перевірити, що файл < 200 КБ.
- [ ] **Step 2:** `npx vitest run` → PASS; `npm run build` → success; розмір JS головної в звіті збірки < 120 КБ gzip.
- [ ] **Step 3:** `npx vite preview`, Lighthouse mobile на `/`: LCP < 1.5 с, Accessibility ≥ 95. Пройти Review Focus 1–5 вручну в браузері; прямий перехід на `/demo/sto` у preview працює.
- [ ] **Step 4:** README: локальний запуск, тести, деплой на Vercel (імпорт репо, Framework: Vite), як змінити `og:url` на власний домен.
- [ ] **Step 5:** Commit `chore: meta, og image, readme`.
