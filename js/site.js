// TrueBazis — общая шапка, подвал, тема, окна и формы.
(function () {
  var me = document.currentScript;
  var ROOT = new URL("../", me.src).href;           // корень сайта (работает и на github.io/repo/, и на своём домене)
  var C = window.TB_CONFIG || {};
  var page = document.body.getAttribute("data-page") || "";
  window.TB_ROOT = ROOT;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var ICON = {
    logo: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="3" width="26" height="26" rx="6" fill="var(--accent)"/><path d="M9 10h14M9 16h14M16 10v12" stroke="var(--accent-ink)" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    tg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 4.2 2.9 11.3c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.5zM9.6 14.2l8.1-7.4-6.6 8.2-.3 3.4-1.2-4.2z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1.9 2 1.2 2.3 1.4.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.2 1.2z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'
  };
  window.TB_ICON = ICON;

  // ---------- Тема ----------
  function getTheme() { try { return localStorage.getItem("tb-theme"); } catch (e) { return null; } }
  function setTheme(t) {
    if (t) document.documentElement.setAttribute("data-theme", t); else document.documentElement.removeAttribute("data-theme");
    try { t ? localStorage.setItem("tb-theme", t) : localStorage.removeItem("tb-theme"); } catch (e) {}
  }
  var saved = getTheme();
  if (saved) document.documentElement.setAttribute("data-theme", saved);
  function isDark() {
    var t = document.documentElement.getAttribute("data-theme");
    if (t) return t === "dark";
    return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
  }

  // ---------- Шапка ----------
  var nav = [
    ["3d/", "3D просмотр", "3d"],
    ["learn/", "Обучение", "learn"],
    ["firms/", "Компании", "firms"],
    ["scripts/", "Скрипты", "scripts"],
    ["services/", "Онлайн услуги", "services"],
    ["#about", "Об авторе", ""],
    ["#contact", "Контакты", ""]
  ];
  var navHtml = nav.map(function (n) {
    return '<a href="' + ROOT + n[0] + '"' + (n[2] && n[2] === page ? ' class="active" aria-current="page"' : "") + ">" + n[1] + "</a>";
  }).join("");

  var header = document.createElement("div");
  header.innerHTML =
    (C.announcement ? '<div class="promo">' + esc(C.announcement) + "</div>" : "") +
    '<header class="header"><div class="wrap">' +
    '<a class="logo" href="' + ROOT + '">' + ICON.logo + "<span>True<b>Bazis</b></span></a>" +
    '<nav class="nav" id="tb-nav">' + navHtml + "</nav>" +
    '<button class="icon-btn theme-btn" type="button" aria-label="Сменить тему"></button>' +
    '<button class="icon-btn burger" type="button" aria-label="Меню" aria-expanded="false">' + ICON.menu + "</button>" +
    "</div></header>";
  document.body.insertBefore(header, document.body.firstChild);

  var themeBtn = header.querySelector(".theme-btn");
  function paintThemeBtn() { themeBtn.innerHTML = isDark() ? ICON.sun : ICON.moon; }
  paintThemeBtn();
  themeBtn.addEventListener("click", function () { setTheme(isDark() ? "light" : "dark"); paintThemeBtn(); });

  var burger = header.querySelector(".burger"), navEl = header.querySelector(".nav");
  burger.addEventListener("click", function () {
    var open = navEl.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
    burger.innerHTML = open ? ICON.close : ICON.menu;
  });
  navEl.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { navEl.classList.remove("open"); burger.innerHTML = ICON.menu; }
  });

  // ---------- Контакты ----------
  function contacts() {
    var list = [];
    if (C.telegram) list.push(["https://t.me/" + C.telegram, ICON.tg, "Telegram @" + C.telegram]);
    if (C.whatsapp) list.push(["https://wa.me/" + C.whatsapp, ICON.wa, "WhatsApp"]);
    if (C.instagram) list.push(["https://instagram.com/" + C.instagram, ICON.ig, "Instagram @" + C.instagram]);
    if (C.email) list.push(["mailto:" + C.email, ICON.mail, C.email]);
    return list;
  }
  window.TB_contacts = contacts;
  document.querySelectorAll("[data-contacts]").forEach(function (box) {
    var list = contacts();
    box.innerHTML = list.length
      ? list.map(function (c) { return '<li><a href="' + c[0] + '" target="_blank" rel="noopener">' + c[1] + esc(c[2]) + "</a></li>"; }).join("")
      : '<li><span>' + ICON.tg + "Telegram — скоро здесь появится ссылка</span></li>";
  });

  // ---------- Подвал ----------
  var footer = document.createElement("footer");
  footer.className = "footer";
  var tgLink = C.telegram ? '<li><a href="https://t.me/' + C.telegram + '" target="_blank" rel="noopener">Telegram</a></li>' : "";
  footer.innerHTML =
    '<div class="wrap"><div class="cols">' +
    '<div><a class="logo" href="' + ROOT + '">' + ICON.logo + "<span>True<b>Bazis</b></span></a>" +
    '<p class="muted" style="margin-top:12px;max-width:340px">Скрипты, обучение и онлайн-инструменты для конструкторов корпусной мебели в «Базис-Мебельщик».</p></div>' +
    "<div><h4>Разделы</h4><ul>" +
    '<li><a href="' + ROOT + '">Главная</a></li><li><a href="' + ROOT + 'scripts/">Скрипты</a></li>' +
    '<li><a href="' + ROOT + 'services/">Онлайн услуги</a></li><li><a href="' + ROOT + 'learn/">Обучение</a></li>' +
    '<li><a href="' + ROOT + 'firms/">Компании</a></li></ul></div>' +
    "<div><h4>Связь</h4><ul>" + tgLink +
    '<li><a href="' + ROOT + '#contact">Контакты</a></li><li><a href="' + ROOT + 'learn/slovar.html">Словарь мебельщика</a></li></ul></div>' +
    "<div><h4>Документы</h4><ul>" +
    '<li><a href="' + ROOT + 'docs/oferta.html">Оферта</a></li>' +
    '<li><a href="' + ROOT + 'docs/privacy.html">Политика обработки персональных данных</a></li></ul></div>' +
    "</div>" +
    '<div class="copy">© ' + new Date().getFullYear() + " TrueBazis. «Базис-Мебельщик» — продукт компании «Базис-Центр»; сайт не связан с разработчиком программы.</div></div>";
  document.body.appendChild(footer);

  // ---------- Согласие на обработку персональных данных (152-ФЗ) — в каждой форме ----------
  var consentN = 0;
  function addConsent(form) {
    if (form.querySelector(".consent")) return;
    var id = "consent-" + (++consentN);
    var box = document.createElement("label");
    box.className = "consent";
    box.setAttribute("for", id);
    box.innerHTML = '<input type="checkbox" id="' + id + '" name="consent" value="да" required>' +
      '<span>Согласен на <a href="' + ROOT + 'docs/privacy.html" target="_blank" rel="noopener">обработку персональных данных</a></span>';
    var btn = form.querySelector("[type=submit]");
    form.insertBefore(box, btn);
  }
  document.querySelectorAll("form[data-send]").forEach(addConsent);

  // ---------- Модальные окна ----------
  var modalBg = null, lastFocus = null;
  function closeModal() {
    if (!modalBg) return;
    modalBg.remove(); modalBg = null; document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  function openModal(title, html) {
    closeModal();
    lastFocus = document.activeElement;
    modalBg = document.createElement("div");
    modalBg.className = "modal-bg";
    modalBg.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
      '<button class="icon-btn modal-x" type="button" aria-label="Закрыть">' + ICON.close + "</button>" +
      "<h3>" + esc(title) + "</h3>" + html + "</div>";
    modalBg.addEventListener("click", function (e) { if (e.target === modalBg || e.target.closest(".modal-x")) closeModal(); });
    document.body.appendChild(modalBg);
    document.body.style.overflow = "hidden";
    modalBg.querySelectorAll("form[data-send]").forEach(addConsent);
    var f = modalBg.querySelector("input, select, textarea, button:not(.modal-x)") || modalBg.querySelector(".modal-x");
    if (f) f.focus();
    return modalBg.querySelector(".modal");
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
  window.TB_openModal = openModal;
  window.TB_closeModal = closeModal;

  // ---------- Отправка форм ----------
  function thanks(ok) {
    var msg = ok
      ? "<p>Спасибо! Заявка принята — я напишу вам в ближайшее время.</p>"
      : "<p>Приём заявок через сайт ещё настраивается. " +
        (C.telegram ? 'Пока напишите мне в <a href="https://t.me/' + C.telegram + '" target="_blank" rel="noopener">Telegram</a> — отвечу быстро.' : "Совсем скоро здесь появится Telegram для связи.") +
        "</p>";
    openModal(ok ? "Заявка отправлена" : "Почти готово", msg + '<div class="btns"><button class="btn btn-primary" type="button" onclick="TB_closeModal()">Понятно</button></div>');
  }
  function sendForm(form) {
    var data = { page: location.pathname, sentAt: new Date().toISOString() };
    new FormData(form).forEach(function (v, k) { data[k] = v; });
    if (!C.formEndpoint) { thanks(false); return; }
    var btn = form.querySelector("[type=submit]");
    if (btn) { btn.disabled = true; btn.textContent = "Отправляю…"; }
    fetch(C.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); thanks(true); })
      .catch(function () { thanks(false); })
      .then(function () { if (btn) { btn.disabled = false; btn.textContent = btn.getAttribute("data-label") || "Отправить"; } });
  }
  document.addEventListener("submit", function (e) {
    var form = e.target.closest("form[data-send]");
    if (!form) return;
    e.preventDefault();
    sendForm(form);
  });

  // Кнопки «Заказать / Купить» с data-order="Название"
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-order]");
    if (!b) return;
    e.preventDefault();
    var what = b.getAttribute("data-order");
    var notify = /^Сообщить/.test(what);       // «Сообщить о выходе / о запуске» — подписка, а не заказ
    var label = notify ? "Сообщить мне" : "Отправить заявку";
    openModal(notify ? (what.match(/^Сообщить о (выходе|запуске)/) || ["Сообщить о выходе"])[0] : "Оформление заявки",
      '<p class="muted">' + esc(what.replace(/^Сообщить о (выходе|запуске):?\s*/, "")) + "</p>" +
      '<form class="form" data-send><input type="hidden" name="type" value="' + (notify ? "Подписка" : "Заказ") + '"><input type="hidden" name="item" value="' + esc(what) + '">' +
      '<div class="field"><label for="o-contact">Telegram или телефон</label><input id="o-contact" name="contact" type="text" required placeholder="@ник или +7…"></div>' +
      (notify ? "" : '<div class="field"><label for="o-comment">Комментарий</label><textarea id="o-comment" name="comment" placeholder="Версия Базиса, вопросы"></textarea></div>') +
      '<button class="btn btn-primary" type="submit" data-label="' + label + '">' + label + "</button>" +
      '<p class="form-note">' + (notify ? "Напишу один раз, когда будет готово. Без рассылок." : "Оплата — после того, как я свяжусь с вами и уточню детали.") + "</p></form>");
  });

  // Видео: кнопки с data-video="ссылка" (YouTube, VK Видео, Rutube)
  function embedUrl(u) {
    var m = /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{6,})/.exec(u);
    if (m) return "https://www.youtube-nocookie.com/embed/" + m[1];
    m = /rutube\.ru\/video\/([\w]+)/.exec(u);
    if (m) return "https://rutube.ru/play/embed/" + m[1];
    return u; // VK и другие — вставляйте ссылку для встраивания (video_ext.php…)
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-video]");
    if (!b) return;
    e.preventDefault();
    var m = openModal(b.getAttribute("data-title") || "Видео",
      '<div class="video"><iframe src="' + esc(embedUrl(b.getAttribute("data-video"))) + '" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>');
    m.classList.add("modal-wide");
  });

  // ---------- Кнопка «Помощь» ----------
  var help = document.createElement("button");
  help.className = "btn btn-ghost btn-sm help-fab";
  help.type = "button";
  help.textContent = "Помощь";
  help.addEventListener("click", function () {
    openModal("Чем помочь?",
      '<div class="faq">' +
      "<details><summary>Как установить скрипт?</summary><div>Скачайте файл .js и в Базисе откройте меню «Скрипты» → «Выполнить скрипт». Чтобы скрипт был в меню всегда — положите файл в папку скриптов Базиса.</div></details>" +
      "<details><summary>Как купить платный скрипт?</summary><div>Нажмите «Заказать» на карточке скрипта, оставьте контакт — я напишу, пришлю реквизиты и после оплаты отправлю файл с ключом для вашего компьютера.</div></details>" +
      "<details><summary>Скрипт не запускается</summary><div>Проверьте версию Базиса (нужна с поддержкой JS-скриптов) и напишите мне: пришлите скриншот ошибки — разберёмся.</div></details>" +
      '</div><p style="margin-top:16px"><a href="' + ROOT + '#contact">Написать мне →</a></p>');
  });
  document.body.appendChild(help);

  // Шапка вставлена скриптом — после этого заново прокручиваем к якорю (#about, #contact)
  if (location.hash.length > 1) {
    var target = null;
    try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { }
    var jump = function () { try { target.scrollIntoView({ behavior: "instant", block: "start" }); } catch (e) { target.scrollIntoView(); } };
    // браузер сам прокручивает к якорю после загрузки (плавно) — повторяем после него мгновенно
    if (target) { setTimeout(jump, 0); window.addEventListener("load", function () { setTimeout(jump, 50); }); }
  }
})();
