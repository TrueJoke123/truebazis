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
    logo: '<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="tbLg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f6bff"/><stop offset="1" stop-color="#9a5cff"/></linearGradient></defs><path d="M16 2 29 9v14l-13 7-13-7V9z" fill="url(#tbLg)"/><path d="M16 16 29 9M16 16 3 9M16 16v14" stroke="#fff" stroke-opacity=".6" stroke-width="1.6" fill="none"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    cube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 21 7v10l-9 5-9-5V7z"/><path d="M12 12l9-5M12 12 3 7M12 12v10"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19l1-5.8L3.5 9.2l5.9-.9z"/></svg>',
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
    '<button class="acc-btn" type="button" id="tb-acc-btn" aria-label="Аккаунт"></button>' +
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

/* ===== Аккаунт (вход как в Bazis3D) и раздел «Работы» (админ добавляет сам) ===== */
(function () {
  var C = window.TB_CONFIG || {};
  var ICON = window.TB_ICON || {};
  var ROOT = window.TB_ROOT || "/";
  var openModal = window.TB_openModal, closeModal = window.TB_closeModal;
  function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
  function b3d(){ return (C.bazis3dUrl||C.bazisQrUrl||"").replace(/\/?$/,"/"); }

  // ---- хранилище аккаунта (один логин/пароль с 3D-просмотрщиком) ----
  var ACC = "tb-acc";
  function account(){ try{ var a=JSON.parse(localStorage.getItem(ACC)||"null"); return a&&a.login&&a.folder?a:null; }catch(e){ return null; } }
  function saveAcc(a){ try{ a?localStorage.setItem(ACC,JSON.stringify(a)):localStorage.removeItem(ACC); }catch(e){} }
  function isAdmin(){ var a=account(); return !!(a&&(C.adminLogins||[]).indexOf(a.login)>=0); }
  window.TB_account=account; window.TB_isAdmin=isAdmin;

  // ---- PBKDF2 — точь-в-точь как в Bazis3D (соль как строка, SHA-256, hex) ----
  async function pbkdf2Hex(pass,salt,iter){
    var enc=new TextEncoder();
    var key=await crypto.subtle.importKey("raw",enc.encode(pass),"PBKDF2",false,["deriveBits"]);
    var bits=await crypto.subtle.deriveBits({name:"PBKDF2",salt:enc.encode(salt),iterations:iter,hash:"SHA-256"},key,256);
    return [].map.call(new Uint8Array(bits),function(x){return ("0"+x.toString(16)).slice(-2);}).join("");
  }
  async function doLogin(login,pass){
    login=String(login||"").trim().toLowerCase();
    if(!/^[a-z0-9_-]{3,32}$/.test(login)) throw new Error("Логин: латиница, цифры, «-» или «_», от 3 символов");
    if(!pass) throw new Error("Введите пароль");
    var a;
    try{ var r=await fetch(b3d()+"accounts/"+encodeURIComponent(login)+".json",{cache:"no-store"}); a=r.ok?await r.json():null; }
    catch(e){ throw new Error("Нет связи с облаком Bazis3D"); }
    if(!a||!a.hash) throw new Error("Нет такого аккаунта");
    var h=await pbkdf2Hex(pass,a.salt,a.iter||20000);
    if(h!==a.hash) throw new Error("Неверный пароль");
    saveAcc({login:login,folder:a.folder});
    return account();
  }

  // ---- кнопка аккаунта в шапке ----
  var accBtn=document.getElementById("tb-acc-btn");
  function paintAcc(){
    if(!accBtn) return;
    var a=account();
    if(a){ accBtn.classList.toggle("is-admin",isAdmin()); accBtn.innerHTML=ICON.user+"<span class=\"nm\">"+esc(a.login)+"</span>"; accBtn.setAttribute("aria-label","Аккаунт: "+a.login); }
    else { accBtn.classList.remove("is-admin"); accBtn.innerHTML=ICON.user+"<span class=\"nm\">Войти</span>"; accBtn.setAttribute("aria-label","Войти"); }
  }
  paintAcc();

  function loginModal(){
    openModal("Вход",
      '<p class="hint" style="margin-top:-4px">Тот же логин и пароль, что и в 3D-просмотрщике Bazis3D.</p>'+
      '<form class="auth-form" id="tb-login">'+
      '<div class="field"><label for="li-login">Логин</label><input id="li-login" name="login" autocomplete="username" autocapitalize="none" spellcheck="false" required></div>'+
      '<div class="field"><label for="li-pass">Пароль</label><input id="li-pass" name="pass" type="password" autocomplete="current-password" required></div>'+
      '<div class="err" id="li-err" role="alert"></div>'+
      '<button class="btn btn-primary" type="submit">Войти</button>'+
      '</form>');
    var f=document.getElementById("tb-login"), err=document.getElementById("li-err");
    f.onsubmit=async function(e){
      e.preventDefault(); err.textContent="";
      var btn=f.querySelector("[type=submit]"); btn.disabled=true; btn.textContent="Проверяю…";
      try{ await doLogin(f.login.value,f.pass.value); paintAcc(); renderWorks(); paintHero(); accountModal(); }
      catch(ex){ err.textContent=ex.message||"Не удалось войти"; btn.disabled=false; btn.textContent="Войти"; }
    };
  }
  function accountModal(){
    var a=account();
    if(!a){ loginModal(); return; }
    var admin=isAdmin();
    openModal("Аккаунт",
      '<p class="muted" style="margin-top:-4px">Вы вошли как <b>'+esc(a.login)+'</b>'+(admin?' · <span class="badge-admin">админ</span>':'')+'</p>'+
      '<p class="hint">Папка в облаке: '+esc(a.folder)+'</p>'+
      '<div class="btns" style="margin-top:14px">'+
      (admin?'<button class="btn btn-primary" type="button" id="tb-manage">Управление работами</button>':'')+
      '<a class="btn btn-ghost" href="'+b3d()+"?w="+encodeURIComponent(a.folder)+'" target="_blank" rel="noopener">Мои работы в облаке ↗</a>'+
      '<button class="btn btn-ghost" type="button" id="tb-logout">Выйти</button>'+
      '</div>');
    var lo=document.getElementById("tb-logout"); if(lo) lo.onclick=function(){ saveAcc(null); paintAcc(); renderWorks(); paintHero(); closeModal(); };
    var mg=document.getElementById("tb-manage"); if(mg) mg.onclick=function(){ manageModal(); };
  }
  if(accBtn) accBtn.addEventListener("click",accountModal);

  // ---- опубликованные работы: data/featured.json в репозитории сайта ----
  var featured=null;
  async function loadFeatured(){
    try{ var r=await fetch(ROOT+"data/featured.json?t="+Date.now(),{cache:"no-store"}); featured=r.ok?await r.json():null; }catch(e){ featured=null; }
    if(!featured||typeof featured!=="object") featured={folder:C.adminFolder||"",hero:"",items:[]};
    if(!Array.isArray(featured.items)) featured.items=[];
    return featured;
  }
  function wFolder(){ return (featured&&featured.folder)||C.adminFolder||(account()&&account().folder)||""; }
  function modelLink(id){ return b3d()+"?w="+encodeURIComponent(wFolder())+"&m="+encodeURIComponent(id)+"&c=1"; }
  function cleanFeatured(){ return {folder:wFolder(),hero:(featured&&featured.hero)||"",items:((featured&&featured.items)||[]).map(function(w){return {id:w.id,title:w.title||w.id,note:w.note||""};})}; }

  var houseIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M4 12h8M14 9v2"/></svg>';
  function renderWorks(){
    var box=document.getElementById("works-list"); if(!box) return;
    var items=(featured&&featured.items)||[]; var admin=isAdmin();
    var cards=items.map(function(w){
      return '<article class="card"><div class="work-img">'+houseIcon+'</div>'+
        '<h3>'+esc(w.title||"Работа")+'</h3>'+(w.note?'<p>'+esc(w.note)+'</p>':'<p class="muted">Проект в Базисе — откройте в 3D и покрутите.</p>')+
        '<div class="card-foot"><a class="btn btn-ghost btn-sm" href="'+modelLink(w.id)+'" target="_blank" rel="noopener">Открыть в 3D</a>'+
        (admin?' <button class="btn btn-ghost btn-sm" type="button" data-unfeat="'+esc(w.id)+'">Убрать</button>':'')+'</div></article>';
    });
    if(!cards.length) cards=["Шкаф-купе","Кухня","Прихожая"].map(function(t){ return '<article class="card placeholder"><div class="work-img">'+houseIcon+'</div><h3>'+t+'</h3><p>Скоро здесь появится проект с 3D-просмотром.</p></article>'; });
    if(admin) cards.push('<button class="card work-add" type="button" id="tb-add-work"><span class="plus">+</span><b>Добавить работу</b><span class="muted">из вашего облака Bazis3D</span></button>');
    box.innerHTML=cards.join("");
  }

  function heroUrl(){
    if(C.demoModelUrl) return C.demoModelUrl;
    if(featured&&featured.hero) return modelLink(featured.hero);
    if(featured&&featured.items&&featured.items.length) return modelLink(featured.items[0].id);
    return "";
  }
  function paintHero(){
    var btn=document.getElementById("hero-3d"), art=document.getElementById("hero-art"), demo=document.getElementById("qr-demo");
    var url=heroUrl();
    if(demo){ if(url){ demo.href=url; } else if(C.bazisQrUrl){ demo.href=C.bazisQrUrl; } }
    if(btn&&art){
      if(url){ btn.hidden=false; btn.onclick=function(){ art.classList.add("live"); art.innerHTML='<iframe src="'+esc(url)+'" title="3D-модель из Базиса" allow="fullscreen" loading="lazy"></iframe><div class="live-bar"><span class="muted">Крутите мышью или пальцем</span><a href="'+esc(url)+'" target="_blank" rel="noopener">На весь экран ↗</a></div>'; }; }
      else { btn.hidden=true; }
    }
  }

  function removeWork(id){
    if(!featured) return;
    featured.items=(featured.items||[]).filter(function(it){ return it.id!==id; });
    if(featured.hero===id) featured.hero=featured.items.length?featured.items[0].id:"";
    renderWorks(); paintHero();
  }

  async function folderModels(){
    try{ var r=await fetch(b3d()+"models/"+encodeURIComponent(wFolder())+"/index.json",{cache:"no-store"}); return r.ok?await r.json():[]; }
    catch(e){ return []; }
  }
  function pickModelModal(){
    openModal("Добавить работу",'<div id="tb-pick"><p class="hint">Загружаю список моделей из облака…</p></div>');
    var wrap=document.getElementById("tb-pick");
    folderModels().then(function(all){
      if(!featured.folder) featured.folder=wFolder();
      var have={}; (featured.items||[]).forEach(function(it){ have[it.id]=1; });
      var free=all.filter(function(x){ return !have[x.id]; });
      if(!free.length){ wrap.innerHTML='<p class="hint">Новых моделей нет: всё уже добавлено, либо облако пустое. Загрузите модель в Bazis3D и обновите страницу.</p>'; return; }
      var rows=free.map(function(x){ return '<label class="pick-row"><input type="checkbox" value="'+esc(x.id)+'"><b>'+esc(x.name||x.id)+'</b></label>'; }).join("");
      wrap.innerHTML='<p class="hint">Отметьте модели для раздела «Работы». Клиентам видно только название — имя заказа не показывается.</p><div class="pick-list">'+rows+'</div><div class="btns" style="margin-top:14px"><button class="btn btn-primary" type="button" id="tb-add-ok">Добавить выбранные</button></div>';
      var byId={}; all.forEach(function(x){ byId[x.id]=x; });
      document.getElementById("tb-add-ok").onclick=function(){
        var ids=[].slice.call(wrap.querySelectorAll("input:checked")).map(function(i){return i.value;});
        ids.forEach(function(id){ if(!featured.items.some(function(it){return it.id===id;})) featured.items.push({id:id,title:(byId[id]&&byId[id].name)||id,note:""}); });
        if(!featured.hero&&featured.items.length) featured.hero=featured.items[0].id;
        renderWorks(); paintHero(); manageModal();
      };
    });
  }

  function manageModal(){
    var items=(featured&&featured.items)||[];
    var rows=items.length?items.map(function(w){
      var on=featured.hero===w.id;
      return '<div class="pick-row"><button class="star'+(on?" on":"")+'" type="button" data-hero="'+esc(w.id)+'" title="Показать примером на главной">'+ICON.star+'</button><b>'+esc(w.title||w.id)+'</b><button class="btn btn-ghost btn-sm" type="button" data-unfeat="'+esc(w.id)+'">Убрать</button></div>';
    }).join(""):'<p class="hint">Пока ничего не добавлено.</p>';
    var tok=""; try{ tok=localStorage.getItem("tb-gh-token")||""; }catch(e){}
    openModal("Управление работами",
      '<div class="pick-list">'+rows+'</div>'+
      '<div class="btns" style="margin:12px 0"><button class="btn btn-ghost btn-sm" type="button" id="tb-add-work2">+ Добавить из облака</button></div>'+
      '<hr class="sep"><h4 style="margin:4px 0 8px">Опубликовать для всех</h4>'+
      '<p class="hint">Звёздочка — работа-пример на первом экране. «Опубликовать» сохранит изменения в сайт. Нужен токен GitHub с правом записи в репозиторий — он хранится только в этом браузере и никуда больше не отправляется.</p>'+
      '<div class="field"><label for="tb-tok">Токен GitHub</label><input id="tb-tok" type="password" placeholder="github_pat_… или ghp_…" value="'+esc(tok)+'"></div>'+
      '<div class="hint" id="tb-pub-msg" role="status" style="min-height:1px"></div>'+
      '<div class="btns"><button class="btn btn-primary" type="button" id="tb-publish">Опубликовать</button> <button class="btn btn-ghost" type="button" id="tb-copy">Скопировать JSON</button></div>');
    var modal=document.querySelector(".modal");
    document.getElementById("tb-add-work2").onclick=function(){ pickModelModal(); };
    modal.querySelectorAll("[data-hero]").forEach(function(b){ b.onclick=function(){ var id=b.getAttribute("data-hero"); featured.hero=(featured.hero===id?"":id); renderWorks(); paintHero(); manageModal(); }; });
    modal.querySelectorAll("[data-unfeat]").forEach(function(b){ b.onclick=function(e){ e.stopPropagation(); removeWork(b.getAttribute("data-unfeat")); manageModal(); }; });
    document.getElementById("tb-copy").onclick=function(){ var s=JSON.stringify(cleanFeatured(),null,2); if(navigator.clipboard) navigator.clipboard.writeText(s); document.getElementById("tb-pub-msg").textContent="JSON скопирован — вставьте его в файл data/featured.json репозитория."; };
    document.getElementById("tb-publish").onclick=function(){ publish(); };
  }

  async function publish(){
    var msg=document.getElementById("tb-pub-msg");
    var tok=(document.getElementById("tb-tok").value||"").trim();
    if(!tok){ msg.textContent="Вставьте токен GitHub — или нажмите «Скопировать JSON» и вставьте в файл вручную."; return; }
    try{ localStorage.setItem("tb-gh-token",tok); }catch(e){}
    if(!C.repo){ msg.textContent="В config.js не указан repo."; return; }
    var api="https://api.github.com/repos/"+C.repo+"/contents/data/featured.json";
    var hdr={Authorization:"token "+tok,Accept:"application/vnd.github+json"};
    msg.textContent="Публикую…";
    try{
      var sha=null;
      var g=await fetch(api+"?ref="+(C.branch||"main")+"&t="+Date.now(),{headers:hdr,cache:"no-store"});
      if(g.status===200) sha=(await g.json()).sha;
      else if(g.status!==404) throw new Error("GitHub ответил "+g.status+" при чтении");
      var json=JSON.stringify(cleanFeatured(),null,2);
      var body={message:"Работы: обновление с сайта",content:btoa(unescape(encodeURIComponent(json))),branch:(C.branch||"main")};
      if(sha) body.sha=sha;
      var p=await fetch(api,{method:"PUT",headers:hdr,body:JSON.stringify(body)});
      if(!p.ok) throw new Error("GitHub ответил "+p.status+((p.status===401||p.status===403)?" — проверьте токен и его права на репозиторий":""));
      msg.textContent="Опубликовано! На сайте появится через 1–2 минуты.";
    }catch(ex){ msg.textContent="Не вышло: "+(ex.message||ex)+". Можно нажать «Скопировать JSON» и вставить вручную."; }
  }

  // клики по карточкам «Работы» (вне модалок)
  document.addEventListener("click",function(e){
    if(e.target.closest(".modal")) return;
    var ad=e.target.closest("#tb-add-work"); if(ad){ pickModelModal(); return; }
    var u=e.target.closest("[data-unfeat]"); if(u){ removeWork(u.getAttribute("data-unfeat")); }
  });

  window.TB_initHome=function(){ loadFeatured().then(function(){ renderWorks(); paintHero(); }); };
})();
