export const NICHE_IDS = ['coffee', 'nails', 'sto', 'dental']

export const NICHES = {
  coffee: {
    id: 'coffee',
    label: "Кав'ярня",
    defaultName: 'Зерно',
    tagline: 'Свіжообсмажена кава щодня. Заходьте на чашку.',
    services: [
      { name: 'Капучино', price: '75 грн' },
      { name: 'Фільтр-кава', price: '85 грн' },
      { name: 'Круасан з мигдалем', price: '65 грн' },
    ],
    perks: [
      'Зерно від локальних обсмажувачів',
      'Бариста з сертифікатом SCA',
      'Тихо, є розетки та Wi-Fi',
    ],
    palette: { bg: '#f6efe4', fg: '#2e2118', accent: '#b5562b' },
    fonts: { display: 'Literata', body: 'Golos Text' },
    heroVariant: 'light',
    address: 'вул. Хрещатик, 22, Київ',
    hours: 'Щодня 08:00–21:00',
  },
  nails: {
    id: 'nails',
    label: 'Манікюр',
    defaultName: 'Лак & Шовк',
    tagline: 'Акуратний манікюр без поспіху. Запис на зручний час.',
    services: [
      { name: 'Манікюр із покриттям', price: '650 грн' },
      { name: 'Педикюр', price: '800 грн' },
      { name: 'Зняття та догляд', price: '250 грн' },
    ],
    perks: [
      'Стерильні інструменти для кожного клієнта',
      'Понад 200 відтінків лаків',
      'Запис онлайн за хвилину',
    ],
    palette: { bg: '#fbf7f5', fg: '#3a2f33', accent: '#c98a9b' },
    fonts: { display: 'Tenor Sans', body: 'Golos Text' },
    heroVariant: 'light',
    address: 'вул. Лесі Українки, 14, Київ',
    hours: 'Пн–Сб 10:00–20:00',
  },
  sto: {
    id: 'sto',
    label: 'СТО',
    defaultName: 'Гараж 17',
    tagline: 'Ремонт і обслуговування авто. Чесна діагностика та гарантія на роботи.',
    services: [
      { name: 'Заміна мастила', price: 'від 600 грн' },
      { name: 'Комп’ютерна діагностика', price: 'від 450 грн' },
      { name: 'Ремонт ходової', price: 'від 900 грн' },
    ],
    perks: [
      'Гарантія 6 місяців на виконані роботи',
      'Показуємо замінені запчастини',
      'Узгоджуємо вартість до початку ремонту',
    ],
    palette: { bg: '#15171a', fg: '#eceae4', accent: '#f2a900' },
    fonts: { display: 'Oswald', body: 'Golos Text' },
    heroVariant: 'dark',
    address: 'вул. Берестейська, 17, Київ',
    hours: 'Пн–Сб 09:00–19:00',
  },
  dental: {
    id: 'dental',
    label: 'Стоматологія',
    defaultName: 'Посмішка Плюс',
    tagline: 'Лікуємо без болю та зайвих призначень. Сучасне обладнання.',
    services: [
      { name: 'Консультація та огляд', price: '400 грн' },
      { name: 'Професійна чистка', price: '1 600 грн' },
      { name: 'Лікування карієсу', price: 'від 1 800 грн' },
    ],
    perks: [
      'Анестезія сучасними препаратами',
      'План лікування й ціна до початку',
      'Гарантія на пломби та реставрації',
    ],
    palette: { bg: '#f4f9fb', fg: '#16303d', accent: '#1c7c97' },
    fonts: { display: 'Golos Text', body: 'Golos Text' },
    heroVariant: 'light',
    address: 'просп. Перемоги, 38, Київ',
    hours: 'Пн–Пт 09:00–20:00, Сб 10:00–16:00',
  },
}

export const CTA = {
  coffee: 'Забронювати столик',
  nails: 'Записатися',
  sto: 'Записатися на ремонт',
  dental: 'Записатися на огляд',
}

export function previewName(input, nicheId) {
  const t = String(input ?? '').trim()
  return Array.from(t || NICHES[nicheId].defaultName).slice(0, 32).join('')
}

const MAP = {
  а: 'a', б: 'b', в: 'v', г: 'h', ґ: 'g', д: 'd', е: 'e', є: 'ie', ж: 'zh',
  з: 'z', и: 'y', і: 'i', ї: 'i', й: 'i', к: 'k', л: 'l', м: 'm', н: 'n',
  о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts',
  ч: 'ch', ш: 'sh', щ: 'shch', ю: 'iu', я: 'ia',
}

export function toDomain(name) {
  const latin = Array.from(String(name).toLowerCase(), (c) => MAP[c] ?? c).join('')
  const slug = latin.replace(/[^a-z0-9]/g, '').slice(0, 20)
  return `${slug || 'site'}.kyiv.ua`
}
