// Каталог скриптов и новости. Добавляйте записи сюда — страницы обновятся сами.
// status: "free" — бесплатно, "paid" — платный, "soon" — скоро.
// price / oldPrice — число в рублях или null («цена уточняется»).
// file — путь к файлу для скачивания (от корня сайта) или "".
// video — ссылка на ролик (YouTube, Rutube или ссылка для встраивания VK) или "" — тогда «Видео скоро».
window.TB_SCRIPTS = [
  {
    id: "analiz", title: "Анализ модели+", status: "paid", price: null, oldPrice: null, version: "1.0", file: "",
    icon: "check",
    short: "Расширенная проверка модели перед запуском в производство и мини-смета.",
    points: [
      "Крепёж (конфирматы, минификсы, эксцентрики, стяжки) — расстояние кратно 10 мм",
      "Открытые торцы без кромки, МДФ и ХДФ с кромкой",
      "Длина названий изделия и заказа",
      "Мини-смета по листам и кромке в Excel"
    ]
  },
  {
    id: "sborka", title: "Сборочный чертёж", status: "soon", price: null, oldPrice: null, version: "", file: "",
    icon: "sheet",
    short: "Лист сборки по блокам: виды, размеры и спецификация деталей.",
    points: ["Отдельный вид для каждого блока (ШК-1, ШК-2…)", "Габариты и размеры по блокам", "Спецификация и фурнитура на листе"]
  },
  {
    id: "dxf", title: "Виды в DXF", status: "soon", price: null, oldPrice: null, version: "", file: "",
    icon: "dxf",
    short: "Выгрузка видов изделия в DXF с настоящими контурами фурнитуры.",
    points: ["Фронт, бок, верх в одном файле", "Фурнитура реальной формы, а не прямоугольники", "Открывается в любой CAD-программе"]
  },
  {
    id: "screen", title: "Скриншот 3 вида", status: "soon", price: null, oldPrice: null, version: "", file: "",
    icon: "camera",
    short: "Снимки изделия спереди, сбоку и сверху с размерами — для клиента и цеха.",
    points: ["Три вида одной кнопкой", "Размеры по каждому блоку", "Готовые картинки для мессенджера"]
  },
  {
    id: "text3d", title: "3D текст", status: "soon", price: null, oldPrice: null, version: "", file: "",
    icon: "text",
    short: "Объёмные надписи и буквы прямо в модели, в том числе на выбранной детали.",
    points: ["Свой шрифт, буквы — единая деталь", "Цвет и толщина панели", "Подписи блоков"]
  },
  {
    id: "stena", title: "Стена по замеру", status: "soon", price: null, oldPrice: null, version: "", file: "",
    icon: "ruler",
    short: "Строит стены помещения по замеру: трубы, выводы кабеля, розетки.",
    points: ["Контур стены по размерам", "Трубы и выводы кабеля", "Удобно проверять мебель «по месту»"]
  },
  {
    id: "bazisqr", title: "BazisQR — модель по ссылке", status: "free", price: 0, oldPrice: null, version: "", file: "",
    icon: "qr", demo: "bazisQrUrl",
    short: "Выгружает модель на сайт: 3D, чертежи деталей, QR-бирки и чек-лист сборки.",
    points: ["3D-просмотр в браузере и на телефоне", "Чертёж каждой детали с присадкой", "QR-бирки 58×40, 70×50, 100×70, A4"]
  }
];

// Мои проекты для блока «Работы» на главной.
// { title: "Кухня 3,2 м", text: "ЛДСП Egger, фасады МДФ", link: "ссылка на 3D (BazisQR)", image: "files/works/kuhnya.jpg" }
// Пока пусто — показываются заглушки. Клиентские данные (ФИО, телефон, адрес) в модели не публиковать!
window.TB_WORKS = [];

window.TB_NEWS = [
  { date: "2026-12-03", title: "«Анализ модели+» — доступен для заказа", text: "Расширенная проверка модели и мини-смета. Ключ привязывается к вашему компьютеру.", link: "scripts/#analiz" },
  { date: "2026-12-03", title: "Открытие сайта TrueBazis", text: "Запустил сайт: здесь будут мои скрипты для Базиса, обучение и онлайн-инструменты.", link: "" },
  { date: "2026-11-25", title: "BazisQR — модель по ссылке", text: "Выгрузка модели из Базиса на сайт: 3D, чертежи деталей, QR-бирки и чек-лист сборки.", link: "services/" },
];

window.TB_SCRIPT_ICONS = {
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/></svg>',
  sheet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 15h18M9 15v6M7 7h4v5H7zM14 7h3"/></svg>',
  dxf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 17l3-4 2 2 3-4"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/></svg>',
  text: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6V4h14v2M12 4v16M9 20h6"/></svg>',
  ruler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17 17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/></svg>',
  qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3M21 14v7h-4M14 21v-3"/></svg>'
};

// Карточка скрипта (используется на главной и на странице скриптов)
window.TB_scriptCard = function (s, full) {
  var C = window.TB_CONFIG || {}, ROOT = window.TB_ROOT || "";
  var tag = s.status === "free" ? '<span class="tag tag-free">Бесплатно</span>'
    : s.status === "paid" ? '<span class="tag tag-new">Платный</span>'
    : '<span class="tag tag-soon">Скоро</span>';
  var price = s.status === "free" ? '<span class="price">0 ₽</span>'
    : s.price ? '<span class="price">' + s.price.toLocaleString("ru-RU") + " ₽" + (s.oldPrice ? "<s>" + s.oldPrice.toLocaleString("ru-RU") + " ₽</s>" : "") + "</span>"
    : '<span class="muted" style="font-size:14px">Цена уточняется</span>';
  var btn;
  if (s.file) btn = '<a class="btn btn-primary btn-sm" href="' + ROOT + s.file + '" download>Скачать</a>';
  else if (s.status === "paid") btn = '<button class="btn btn-primary btn-sm" type="button" data-order="Скрипт «' + s.title + '»">Заказать</button>';
  else if (s.demo && C[s.demo]) btn = '<a class="btn btn-ghost btn-sm" href="' + C[s.demo] + '" target="_blank" rel="noopener">Открыть пример</a>';
  else btn = '<button class="btn btn-ghost btn-sm" type="button" data-order="Сообщить о выходе: «' + s.title + '»">Сообщить о выходе</button>';
  var vid = s.video
    ? '<button class="link-btn" type="button" data-video="' + s.video + '" data-title="' + s.title + '">▶ Смотреть видео</button>'
    : '<span class="muted" style="font-size:13px">▶ Видео скоро</span>';
  var pts = full && s.points ? '<ul style="margin:4px 0 0;padding-left:18px;color:var(--muted);font-size:15px">' + s.points.map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul>" : "";
  return '<article class="card" id="' + s.id + '">' +
    '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px"><div class="card-icon">' + (window.TB_SCRIPT_ICONS[s.icon] || "") + "</div>" + tag + "</div>" +
    "<h3>" + s.title + (s.version ? ' <span class="muted mono" style="font-size:13px;font-weight:500">v' + s.version + "</span>" : "") + "</h3>" +
    "<p>" + s.short + "</p>" + pts + (full ? '<div style="margin-top:2px">' + vid + "</div>" : "") +
    '<div class="card-foot">' + price + btn + "</div></article>";
};
