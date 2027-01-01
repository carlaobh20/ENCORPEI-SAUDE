(function () {
  var Data = window.EncorpeiData;
  var Charts = window.EncorpeiCharts;

  var liveTimer = { workoutRunning: false, workoutSeconds: 1125, restSecondsLeft: 0, intervalId: null };
  var lastV360Pct = null;

  var ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/></svg>',
    watch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="6" width="10" height="12" rx="3"/><path d="M9 6V3h6v3M9 18v3h6v-3"/><path d="M9.5 12h2l1-2 1.5 4 1-2h.5"/></svg>',
    meal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 4v2M20 12h-2"/></svg>',
    dumbbell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 7.5v9M17.5 7.5v9M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/></svg>',
    body: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="6" r="2.5"/><path d="M7 11h10M10 11l-1 9M14 11l1 9"/></svg>',
    lab: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v5.5L5.2 18a2 2 0 0 0 1.8 2.9h10a2 2 0 0 0 1.8-2.9L14 8.5V3"/><path d="M7.5 14.5h9"/></svg>',
    pill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="9" width="16" height="6" rx="3" transform="rotate(-35 12 12)"/><path d="M9.5 9.5l5 5"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.5-9-9.5C1.5 7.5 4.2 4 7.8 4c2 0 3.5 1 4.2 2.4C12.7 5 14.2 4 16.2 4 19.8 4 22.5 7.5 21 11.5 19 16.5 12 21 12 21z"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="19" cy="12" r="1.5" fill="currentColor"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9" r="2.2"/><path d="M15.5 18.5a4 4 0 0 1 5-1.5"/></svg>',
    record: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16h12l-1.5-2.5V10a4.5 4.5 0 0 0-9 0v3.5L6 16z"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>',
    sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.2" fill="currentColor"/><circle cx="15" cy="17" r="2.2" fill="currentColor"/></svg>',
    building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="17" rx="2"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h2l1.4-2h4.2l1.4 2h2A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-9Z"/><circle cx="12" cy="13" r="3.2"/></svg>',
    physio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5.5" r="2.2"/><path d="M5 10.5c2.2 1 4.5 1.5 7 1.5s4.8-.5 7-1.5"/><path d="M12 12v4.5M12 16.5l-3.5 4.5M12 16.5l3.5 4.5"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>'
  };

  var PATIENT_NAV = [
    { id: "hoje", label: "Hoje", shortLabel: "Hoje", icon: "home" },
    { id: "visao360", label: "CEO 360º", shortLabel: "CEO 360º", icon: "spark" },
    { id: "nutricao", label: "Nutrição & Calorias IA", shortLabel: "Comer", icon: "meal" },
    { id: "jejum", label: "Jejum & Endócrino", shortLabel: "Jejum", icon: "clock" },
    { id: "fisioterapia", label: "Fisioterapia & Tratamento", shortLabel: "Fisio", icon: "physio" },
    { id: "treinos", label: "Treinos e Aparelhos", shortLabel: "Treinar", icon: "dumbbell" },
    { id: "corpo", label: "Corpo, Peso & Músculos", shortLabel: "Corpo", icon: "body" },
    { id: "exames", label: "Exames e Leitura IA", shortLabel: "Exames", icon: "lab" },
    { id: "remedios", label: "Remédios & Suplementação", shortLabel: "Suplem.", icon: "pill" },
    { id: "pulseira", label: "Pulseira, ECG e Vitais", shortLabel: "Pulseira", icon: "watch" },
    { id: "bemestar", label: "Médico, Equipe e LGPD", shortLabel: "Médico", icon: "heart" }
  ];

  var PRO_NAV = [
    { id: "mesa", label: "Mesa de Controle", shortLabel: "Mesa", icon: "home" },
    { id: "pacientes", label: "Carteira de Pacientes", shortLabel: "Pacientes", icon: "users" },
    { id: "prontuario", label: "Prontuário Vivo 360°", shortLabel: "Prontuário", icon: "record" },
    { id: "alertas", label: "Alertas e Regras", shortLabel: "Alertas", icon: "bell" },
    { id: "protocolos", label: "Protocolos e Padrões", shortLabel: "Protocolos", icon: "sliders" },
    { id: "clinica", label: "Clínica e White-Label", shortLabel: "Clínica", icon: "building" }
  ];

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  function formatMmSs(sec) {
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function ensureTimerLoop() {
    if (liveTimer.intervalId) return;
    liveTimer.intervalId = setInterval(function () {
      var changed = false;
      if (liveTimer.workoutRunning) { liveTimer.workoutSeconds += 1; changed = true; }
      if (liveTimer.restSecondsLeft > 0) {
        liveTimer.restSecondsLeft -= 1;
        changed = true;
        if (liveTimer.restSecondsLeft === 0) showToast("Descanso concluído! Próxima série liberada.");
      }
      if (changed) {
        var wt = document.getElementById("live-workout-clock");
        if (wt) wt.textContent = formatMmSs(liveTimer.workoutSeconds);
        var rt = document.getElementById("live-rest-clock");
        if (rt) { if (liveTimer.restSecondsLeft > 0) rt.textContent = formatMmSs(liveTimer.restSecondsLeft); else renderMain(); }
      }
      var fastClock = document.getElementById("live-fasting-clock");
      if (fastClock && Data.state.patient && Data.state.patient.fasting && Data.state.patient.fasting.active && !Data.state.patient.fasting.paused) {
        var fLive = Data.computeFastingLive(Data.state.patient.fasting);
        fastClock.textContent = fLive.elapsedText;
        var fastSub = document.getElementById("live-fasting-sub");
        if (fastSub) fastSub.textContent = fLive.pct + "% · " + fLive.remainingText;
      }
    }, 1000);
  }

  function startRestTimer(seconds) { if (seconds > 0) { liveTimer.restSecondsLeft = seconds; ensureTimerLoop(); } }

  function showToast(msg) {
    var root = document.getElementById("toast-root");
    root.innerHTML = "";
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    root.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2800);
  }

  function openModal(title, bodyHtml) {
    var root = document.getElementById("modal-root");
    root.innerHTML = '<div class="modal-card" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><div class="modal-head"><h2 class="section-title">' + esc(title) + '</h2><button type="button" class="btn btn-subtle btn-sm" data-action="close-modal">Fechar</button></div>' + bodyHtml + '</div>';
    root.classList.add("is-open");
    root.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    var root = document.getElementById("modal-root");
    root.classList.remove("is-open");
    root.setAttribute("aria-hidden", "true");
    root.innerHTML = "";
  }

  function getSheetRoot() {
    if (Data.state.ui.mobileSim) {
      var phoneSheet = document.getElementById("phone-sheet-root");
      if (phoneSheet) return phoneSheet;
    }
    return document.getElementById("mobile-sheet-root");
  }

  function effectiveAppTheme() {
    var ui = Data.state.ui;
    if (ui.route === "landing") {
      var skin = ui.landingPhoneSkin || "auto";
      if (skin === "dark" || skin === "light") return skin;
    }
    return ui.theme === "light" ? "light" : "dark";
  }

  function themedImg(darkPath, lightPath) {
    return effectiveAppTheme() === "light" ? lightPath : darkPath;
  }

  function renderModulePhotoHero(opts) {
    var img = themedImg(opts.imgDark, opts.imgLight);
    return (
      '<section class="ep-mod-hero">' +
        '<img class="ep-mod-hero-bg" src="' + img + '" alt="" aria-hidden="true">' +
        '<div class="ep-mod-hero-scrim" aria-hidden="true"></div>' +
        '<div class="ep-mod-hero-inner">' +
          '<div class="ep-mod-hero-copy">' +
            (opts.kicker ? '<div class="ep-mod-kicker">' + esc(opts.kicker) + '</div>' : '') +
            '<h1 class="ep-mod-title">' + esc(opts.title) + '</h1>' +
            (opts.subtitle ? '<p class="ep-mod-sub">' + opts.subtitle + '</p>' : '') +
          '</div>' +
          (opts.actionsHtml ? '<div class="ep-mod-actions">' + opts.actionsHtml + '</div>' : '') +
        '</div>' +
      '</section>'
    );
  }

  function getPatientExp() {
    return Data.getPatientExperienceConfig ? Data.getPatientExperienceConfig(Data.state) : {
      origin: "b2c", scope: "completo", isFocused: false, specialty: "cardiologista",
      pack: null, allowedPages: PATIENT_NAV.map(function (n) { return n.id; }),
      hasWearable: true, scopeLabel: "Encorpei Saúde · B2C Completo (360º)"
    };
  }

  function syncVerticalUrl(verticalKey) {
    try {
      var isLocal = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
      var pack = verticalKey !== "b2c" && Data.SPECIALTY_PATIENT_PACKS ? Data.SPECIALTY_PATIENT_PACKS[verticalKey] : null;
      var target = isLocal
        ? (pack ? "/index.html?para=" + encodeURIComponent(pack.slug) : "/index.html")
        : (pack ? pack.path : "/");
      window.history.pushState({ vertical: verticalKey }, "", target);
    } catch (err) {}
  }

  function openMobileSheet() {
    var s = Data.state, root = getSheetRoot(), exp = getPatientExp();
    var allExtra = [
      { id: "fisioterapia", label: "Fisioterapia & Tratamento", sub: "Plano clínico, vídeos de execução e acompanhamento remoto", icon: "physio" },
      { id: "treinos", label: "Treinos e Aparelhos", sub: "Ficha semanal, cargas, descanso e PRs", icon: "dumbbell" },
      { id: "corpo", label: "Corpo, Peso & Músculos", sub: "Peso, gordura %, mapa muscular, meta e DEXA IA", icon: "body" },
      { id: "exames", label: "Exames e Leitura IA", sub: "Upload/download de laudos, leitura IA e alvos médicos", icon: "lab" },
      { id: "remedios", label: "Remédios & Suplementação", sub: "Modo com/sem remédios, suplementos e estoque", icon: "pill" },
      { id: "pulseira", label: "Pulseira H59, ECG e Vitais", sub: "FC, ECG, Zonas Z1-Z5, HRV, SpO2 e Sono", icon: "watch" },
      { id: "bemestar", label: "Médico, Equipe e Privacidade (LGPD)", sub: "Suporte 3 níveis, cuidador e permissões", icon: "heart" }
    ];
    var extraItems = allExtra.filter(function (it) { return exp.allowedPages.indexOf(it.id) !== -1; });
    root.innerHTML =
      '<div class="mobile-sheet" role="dialog" aria-modal="true"><div class="sheet-handle"></div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><h2 class="section-title">Todos os módulos</h2><button type="button" class="btn btn-subtle btn-sm" data-action="close-sheet">Fechar</button></div>' +
      '<div class="list-stack">' + extraItems.map(function (it) { return '<button type="button" class="nav-item ' + (s.ui.patientPage === it.id ? "is-active" : "") + '" data-patient-page="' + it.id + '" style="padding:10px;"><span class="nav-item-left">' + ICONS[it.icon] + '<span><div style="font-weight:700;">' + esc(it.label) + '</div><div class="section-meta">' + esc(it.sub) + '</div></span></span></button>'; }).join("") + '</div>' +
      '<div class="divider"></div>' +
      '<div style="display:flex;gap:8px;">' +
        '<button type="button" class="btn btn-danger-ghost" style="flex:1;" data-action="open-emergency">Emergência 192</button>' +
        '<button type="button" class="btn btn-secondary" style="flex:1;" data-action="logout">Sair da conta</button>' +
      '</div></div>';
    root.classList.add("is-open");
    root.setAttribute("aria-hidden", "false");
  }

  function openProMobileSheet() {
    var s = Data.state, root = getSheetRoot();
    var extraItems = [
      { id: "alertas", label: "Alertas e Regras", sub: "Triagem clínica e operacional", icon: "bell" },
      { id: "protocolos", label: "Protocolos e Padrões", sub: "Alvos clínicos pré-configurados", icon: "sliders" },
      { id: "clinica", label: "Clínica e White-Label", sub: "Marca própria, logo e estoque H59", icon: "building" }
    ];
    root.innerHTML =
      '<div class="mobile-sheet" role="dialog" aria-modal="true"><div class="sheet-handle"></div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><h2 class="section-title">Menu Clínico</h2><button type="button" class="btn btn-subtle btn-sm" data-action="close-sheet">Fechar</button></div>' +
      '<div class="field-group" style="margin-bottom:10px;"><label class="field-label" for="mobile-specialty-select">Especialidade ativa (RBAC LGPD)</label><select class="select" id="mobile-specialty-select">' +
        Object.keys(s.specialties).map(function (k) { return '<option value="' + k + '" ' + (s.ui.proSpecialty === k ? "selected" : "") + '>' + esc(s.specialties[k].label) + ' · ' + esc(s.specialties[k].doctorName) + '</option>'; }).join("") +
      '</select></div>' +
      '<div class="list-stack">' + extraItems.map(function (it) { return '<button type="button" class="nav-item ' + (s.ui.proPage === it.id ? "is-active" : "") + '" data-pro-page="' + it.id + '" style="padding:10px;"><span class="nav-item-left">' + ICONS[it.icon] + '<span><div style="font-weight:700;">' + esc(it.label) + '</div><div class="section-meta">' + esc(it.sub) + '</div></span></span></button>'; }).join("") + '</div>' +
      '<div class="divider"></div><button type="button" class="btn btn-secondary" style="width:100%;" data-action="logout">Sair do Painel Saúde</button></div>';
    root.classList.add("is-open");
    root.setAttribute("aria-hidden", "false");
  }

  function closeMobileSheet() {
    ["mobile-sheet-root", "phone-sheet-root"].forEach(function (id) {
      var root = document.getElementById(id);
      if (!root) return;
      root.classList.remove("is-open");
      root.setAttribute("aria-hidden", "true");
      root.innerHTML = "";
    });
  }

  function syncWlDraftFromForm() {
    var s = Data.state;
    var nEl = document.getElementById("wl-name-input");
    var tgEl = document.getElementById("wl-tagline-input");
    var slEl = document.getElementById("wl-slug-input");
    var ivEl = document.getElementById("wl-invite-input");
    if (nEl && nEl.value.trim()) {
      s.clinic.customBrandName = nEl.value.trim();
      if (s.clinic.whiteLabelEnabled) s.clinic.name = s.clinic.customBrandName;
    }
    if (tgEl) s.clinic.customTagline = tgEl.value.trim();
    if (slEl && slEl.value.trim()) {
      s.clinic.customSlug = Data.sanitizeBrandSlug(slEl.value.trim());
      s.clinic.customDomain = "app." + s.clinic.customSlug + ".com.br";
    }
    if (ivEl && ivEl.value.trim()) s.clinic.inviteCode = ivEl.value.trim().toUpperCase();
  }

  function renderEcCareIconHtml(size) {
    var s = size || 26;
    return (
      '<span class="ec-icon-swap" style="width:' + s + 'px;height:' + s + 'px;" aria-hidden="true">' +
        '<img class="ec-img-dark" src="assets/brand/encorpei-care/icone-escuro-512.png" alt="" />' +
        '<img class="ec-img-light" src="assets/brand/encorpei-care/icone-claro-512.png" alt="" />' +
      '</span>'
    );
  }

  function renderBrandMarkHtml(brand, size) {
    var s = size || 28;
    if (!brand || !brand.isWhiteLabel) {
      return (
        '<span class="ec-logo-swap">' +
          '<img class="ec-img-dark" src="assets/brand/encorpei-care/logo-horizontal-escuro.png" alt="Encorpei Care" style="height:' + Math.min(26, s) + 'px;width:auto;" />' +
          '<img class="ec-img-light" src="assets/brand/encorpei-care/logo-horizontal-claro.png" alt="Encorpei Care" style="height:' + Math.min(26, s) + 'px;width:auto;" />' +
        '</span>'
      );
    }
    if (brand.logoDataUrl) {
      return '<img src="' + esc(brand.logoDataUrl) + '" alt="' + esc(brand.name) + '" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" />';
    }
    var fs = Math.max(9, Math.round(s * 0.38));
    return '<span class="wl-mono-inline" style="background:' + esc(brand.accent) + ';font-size:' + fs + 'px;">' + esc(brand.initials || "MC") + '</span>';
  }

  function renderWlPatientStripHtml() {
    var s = Data.state, brand = Data.getActiveBrand(s), exp = getPatientExp();
    if (!brand.isWhiteLabel && !s.ui.wlPreviewReturnPro && exp.origin !== "b2b") return "";
    var mark = brand.isWhiteLabel
      ? (brand.logoDataUrl
          ? '<span class="wl-logo-medallion" style="width:26px;height:26px;border-color:' + esc(brand.accent) + ';"><img src="' + esc(brand.logoDataUrl) + '" alt="" /></span>'
          : '<span class="wl-mono-medallion" style="width:26px;height:26px;background:' + esc(brand.accent) + ';font-size:10px;">' + esc(brand.initials) + '</span>')
      : renderEcCareIconHtml(26);
    var subParts = [];
    if (brand.isWhiteLabel && brand.showPoweredBy) subParts.push("Tecnologia Encorpei Saúde");
    if (exp.origin === "b2b") subParts.push(exp.hasWearable ? "Pulseira H59 habilitada" : "100% no celular (sem pulseira)");
    var scopeToggleHtml = exp.origin === "b2b"
      ? '<div class="segmented" role="group" aria-label="Alternar escopo do paciente"><button type="button" class="segmented-btn ' + (exp.isFocused ? "is-active" : "") + '" data-action="set-clinic-scope" data-value="focado">Focado</button><button type="button" class="segmented-btn ' + (!exp.isFocused ? "is-active" : "") + '" data-action="set-clinic-scope" data-value="completo">360º</button></div>'
      : '';
    return (
      '<div class="wl-patient-strip">' +
        '<div class="wl-patient-strip-left">' +
          mark +
          '<div>' +
            '<div class="wl-patient-strip-title">' + (exp.origin === "b2b" ? ('Visão do Paciente · <strong>' + esc(exp.pack.label) + '</strong>' + (brand.isWhiteLabel ? ' · ' + esc(brand.name) : '')) : (brand.isWhiteLabel ? 'Acompanhamento exclusivo · <strong>' + esc(brand.name) + '</strong>' : 'Prévia Encorpei Saúde (B2C · Não White-Label)')) + '</div>' +
            (subParts.length ? '<div class="wl-patient-strip-sub">' + esc(subParts.join(" · ")) + '</div>' : '') +
          '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
          scopeToggleHtml +
          (s.ui.wlPreviewReturnPro ? '<button type="button" class="btn btn-subtle btn-sm" data-action="return-wl-studio">← Voltar ao Painel</button>' : '') +
        '</div>' +
      '</div>'
    );
  }

  function applyThemeFromClinic() {
    var s = Data.state, brand = Data.getActiveBrand(s);
    var isLight = s.ui.theme === "light";
    if (isLight) document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");

    // Apply custom clinic accent only when White-Label is active with a non-default brand color
    var isDefaultGold = brand.accent === "#D4AF6A" || brand.accent === "#D9B46B" || brand.accent === "#E8CF96";
    if (!brand.isWhiteLabel || isDefaultGold) {
      document.documentElement.style.removeProperty("--accent");
      document.documentElement.style.removeProperty("--accent-hover");
      document.documentElement.style.removeProperty("--accent-soft");
    } else {
      document.documentElement.style.setProperty("--accent", brand.accent);
      document.documentElement.style.setProperty("--accent-hover", brand.accentHover);
      document.documentElement.style.setProperty("--accent-soft", brand.accentSoft);
    }
    var markSlot = document.getElementById("brand-mark-slot");
    if (markSlot) {
      markSlot.classList.toggle("is-wl", brand.isWhiteLabel);
      markSlot.classList.toggle("is-ec-care", !brand.isWhiteLabel);
      markSlot.innerHTML = renderBrandMarkHtml(brand, 25);
    }
    var brandEl = document.getElementById("brand-name");
    if (brandEl) {
      if (!brand.isWhiteLabel) {
        brandEl.style.display = "none";
        brandEl.textContent = "Encorpei Care";
      } else {
        brandEl.style.display = "";
        brandEl.textContent = brand.name;
      }
    }
    document.title = brand.isWhiteLabel
      ? brand.name + " · Saúde 360º"
      : "Encorpei Care · Seja o CEO da sua própria saúde";
  }

  function syncPortfolioLivePatient() {
    var s = Data.state, liveItem = s.portfolio.find(function (p) { return p.isLiveSynced; });
    if (!liveItem) return;
    var readiness = Data.computeReadinessScore(s), ldlMarker = s.patient.labs.biomarkers.find(function (b) { return b.id === "ldl"; }), ldlEval = Data.evaluateBiomarker(ldlMarker);
    var outCount = s.patient.labs.biomarkers.filter(function (b) { return !Data.evaluateBiomarker(b).inDoctorRange; }).length;
    var taken = s.patient.medsAndSupps.filter(function (m) { return m.taken; }).length;
    liveItem.readiness = readiness;
    liveItem.wearableSummary = "H59 · FC " + s.patient.wearable.restingHr + " · HRV " + s.patient.wearable.hrvMs + " ms";
    liveItem.adherencePct = Math.round((91 + Math.round((taken / s.patient.medsAndSupps.length) * 100)) / 2);
    liveItem.lastActive = s.patient.wearable.lastSync;
    liveItem.status = outCount === 0 ? "ok" : "atencao";
    liveItem.labFlag = outCount === 0 ? "Todos no alvo" : (ldlEval.inDoctorRange ? outCount + " fora do alvo" : "LDL " + ldlEval.current.value + " (< " + ldlMarker.doctorMax + ")");
  }

  function buildPatientAiSummary() {
    var s = Data.state, p = s.patient, totals = Data.computeNutritionTotals(s), proj = Data.computeWeightGoalProjection(p), idx = Data.computeClinicalIndices(p);
    var protLeft = Math.max(0, Math.round(p.nutrition.targets.protein - totals.protein));
    return "Idade biológica estimada em " + idx.bioAge + " anos (" + idx.bioDelta + "a vs. cronológica). " + p.performance.correlationInsight + " " +
      (protLeft > 0 ? "Faltam " + protLeft + " g de proteína hoje. " : "Meta proteica batida hoje. ") +
      (proj.remainingKg > 0 ? "No ritmo atual, meta de peso em " + proj.etaDateLabel + "." : "Meta de peso alcançada.");
  }

  function renderThemeSwitchHtml() {
    var isLight = Data.state.ui.theme === "light";
    var nextTheme = isLight ? "dark" : "light";
    var label = isLight ? "Ativar modo escuro" : "Ativar modo claro";
    var iconSvg = isLight
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2 12h2.2M19.8 12H22M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56"/></svg>';
    return '<button type="button" class="theme-icon-btn" data-action="set-theme" data-value="' + nextTheme + '" title="' + label + '" aria-label="' + label + '">' + iconSvg + '</button>';
  }

  function renderTopbarActions() {
    var s = Data.state, el = document.getElementById("topbar-actions");
    var themeHtml = renderThemeSwitchHtml();
    var simToggleHtml = '<div class="segmented hide-mobile" role="group" aria-label="Alternar modo de visualização"><button type="button" class="segmented-btn ' + (!s.ui.mobileSim ? "is-active" : "") + '" data-action="set-mobile-sim" data-value="0">Desktop</button><button type="button" class="segmented-btn ' + (s.ui.mobileSim ? "is-active" : "") + '" data-action="set-mobile-sim" data-value="1">Celular</button></div>';
    if (s.ui.route === "patient") {
      var showTopbarTheme = s.ui.patientPage !== "hoje";
      el.innerHTML = (showTopbarTheme ? themeHtml : "") + simToggleHtml +
        '<button type="button" class="btn btn-subtle btn-sm" data-action="logout">Sair</button>';
    } else if (s.ui.route === "pro") {
      el.innerHTML = themeHtml + simToggleHtml +
        '<select class="select select-compact hide-mobile" id="specialty-select" aria-label="Especialidade">' +
          Object.keys(s.specialties).map(function (k) { return '<option value="' + k + '" ' + (s.ui.proSpecialty === k ? "selected" : "") + '>' + esc(s.specialties[k].label) + '</option>'; }).join("") +
        '</select>' +
        '<button type="button" class="btn btn-subtle btn-sm" data-action="logout">Sair</button>';
    }
  }

  function renderPatientTabBarHtml() {
    var cur = Data.state.ui.patientPage;
    var exp = getPatientExp();
    if (exp.isFocused && exp.pack) {
      var tabs = exp.pack.dockTabs || ["hoje", "bemestar"];
      var needsMore = exp.allowedPages.some(function (pg) { return tabs.indexOf(pg) === -1; });
      var moreActive = needsMore && tabs.indexOf(cur) === -1;
      var iconByPage = { hoje: "grid", pulseira: "watch", exames: "lab", remedios: "pill", bemestar: "heart", jejum: "clock", nutricao: "meal", corpo: "body", fisioterapia: "physio", treinos: "dumbbell" };
      return tabs.map(function (pg) {
        var lbl = (exp.pack.patientTabLabels && exp.pack.patientTabLabels[pg]) || pg;
        return '<button type="button" class="mnav-btn ' + (cur === pg ? "is-active" : "") + '" data-patient-page="' + pg + '">' + (ICONS[iconByPage[pg]] || ICONS.grid) + '<span>' + esc(lbl) + '</span></button>';
      }).join("") + (needsMore ? '<button type="button" class="mnav-btn ' + (moreActive ? "is-active" : "") + '" data-action="open-mobile-sheet">' + ICONS.more + '<span>Mais</span></button>' : '');
    }
    var v360 = Data.computeVision360Stats(Data.state);
    var isMoreActive = ["fisioterapia", "treinos", "corpo", "exames", "remedios", "pulseira", "bemestar"].indexOf(cur) !== -1;
    var r = 20, circ = 2 * Math.PI * r, dashOff = circ * (1 - v360.pct / 100);
    return (
      '<button type="button" class="mnav-btn ' + (cur === "hoje" ? "is-active" : "") + '" data-patient-page="hoje">' + ICONS.grid + '<span>Início</span></button>' +
      '<button type="button" class="mnav-btn ' + (cur === "nutricao" ? "is-active" : "") + '" data-patient-page="nutricao">' + ICONS.meal + '<span>Nutrição</span></button>' +
      '<button type="button" class="mnav-btn mnav-btn-360 ' + (cur === "visao360" ? "is-active" : "") + '" data-patient-page="visao360" aria-label="CEO 360º (' + v360.pct + '% preenchido)">' +
        '<span class="mnav-360-ring">' +
          '<svg class="mnav-360-arc" viewBox="0 0 44 44" aria-hidden="true">' +
            '<circle cx="22" cy="22" r="' + r + '" fill="none" stroke="currentColor" stroke-opacity="0.14" stroke-width="2.4"/>' +
            '<circle cx="22" cy="22" r="' + r + '" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + dashOff.toFixed(1) + '" transform="rotate(-90 22 22)"/>' +
          '</svg>' +
          '<span class="mnav-360-stack"><span class="mnav-360-ceo">CEO</span><span class="mnav-360-txt">360º</span></span>' +
        '</span>' +
      '</button>' +
      '<button type="button" class="mnav-btn ' + (cur === "jejum" ? "is-active" : "") + '" data-patient-page="jejum">' + ICONS.clock + '<span>Jejum</span></button>' +
      '<button type="button" class="mnav-btn ' + (isMoreActive ? "is-active" : "") + '" data-action="open-mobile-sheet">' + ICONS.more + '<span>Mais</span></button>'
    );
  }

  function renderProTabBarHtml() {
    var cur = Data.state.ui.proPage, isMoreActive = ["alertas", "protocolos"].indexOf(cur) !== -1;
    var tabs = [
      { id: "mesa", label: "Mesa", icon: "home" },
      { id: "pacientes", label: "Pacientes", icon: "users" },
      { id: "prontuario", label: "Prontuário", icon: "record" },
      { id: "clinica", label: "White-Label", icon: "building" }
    ];
    return tabs.map(function (t) { return '<button type="button" class="mnav-btn ' + (cur === t.id ? "is-active" : "") + '" data-pro-page="' + t.id + '">' + ICONS[t.icon] + '<span>' + t.label + '</span></button>'; }).join("") +
      '<button type="button" class="mnav-btn ' + (isMoreActive ? "is-active" : "") + '" data-action="open-pro-mobile-sheet">' + ICONS.more + '<span>Mais</span></button>';
  }

  function renderSidebarAndMobileNav() {
    var s = Data.state, shell = document.getElementById("app-shell"), sidebar = document.getElementById("sidebar"), mnav = document.getElementById("mobile-nav");
    shell.classList.toggle("no-sidebar", false);
    shell.classList.toggle("mobile-sim", (s.ui.route === "patient" || s.ui.route === "pro") && s.ui.mobileSim);

    if (s.ui.route === "patient") {
      var p = s.patient, exp = getPatientExp(), outCount = p.labs.biomarkers.filter(function (b) { return !Data.evaluateBiomarker(b).inDoctorRange; }).length;
      var careMode = s.ui.patientCareMode || "team";
      var v360Side = Data.computeVision360Stats(s);
      var fLiveSide = Data.computeFastingLive(p.fasting);
      var physListSide = (p.physiotherapy && p.physiotherapy.homeExercises) || [];
      var physDoneSide = physListSide.filter(function (ex) { return ex.doneToday; }).length;
      var visibleNav = PATIENT_NAV.filter(function (it) { return exp.allowedPages.indexOf(it.id) !== -1; });
      var profileSub = exp.hasWearable
        ? ("Pulseira H59 · " + p.wearable.battery + "%")
        : (exp.isFocused ? (exp.pack.label + " · Focado") : "100% no celular");
      sidebar.innerHTML =
        '<div class="sidebar-profile"><span class="avatar-circle">' + esc(p.initials) + '</span><div><div class="sidebar-profile-name">' + esc(p.name.split(" ").slice(0, 2).join(" ")) + '</div><div class="sidebar-profile-sub">' + esc(profileSub) + '</div></div></div>' +
        '<nav class="nav-list">' + visibleNav.map(function (item) {
          var badge = item.id === "visao360"
            ? '<span class="nav-pct-badge tabular">' + v360Side.pct + '%</span>'
            : (item.id === "jejum" && fLiveSide.active
              ? '<span class="nav-pct-badge tabular">' + fLiveSide.targetH + 'h</span>'
              : (item.id === "fisioterapia"
                ? '<span class="nav-pct-badge tabular">' + physDoneSide + '/' + physListSide.length + '</span>'
                : (item.id === "exames" && outCount > 0 ? '<span class="nav-count">' + outCount + '</span>' : (item.id === "bemestar" && careMode === "team" ? '<span class="app2-live-dot" aria-hidden="true"></span>' : ""))));
          return '<button type="button" class="nav-item ' + (s.ui.patientPage === item.id ? "is-active" : "") + '" data-patient-page="' + item.id + '"><span class="nav-item-left">' + ICONS[item.icon] + '<span>' + esc(item.label) + '</span></span>' + badge + '</button>';
        }).join("") + '</nav>' +
        '<div class="sidebar-support-box">' +
          '<button type="button" class="btn btn-primary btn-sm" style="width:100%;" data-action="open-medical-support">Suporte Médico · 1 toque</button>' +
          '<div class="sidebar-footer" style="padding:8px 2px 0;border-top:none;"><div>' + esc(exp.isFocused ? exp.scopeLabel : (careMode === "team" ? "Equipe ativa: " + p.careTeam.length + " especialistas" : "Modo Autônomo (B2C)")) + '</div><div>LGPD · Consentimento ativo</div></div>' +
        '</div>';
      mnav.innerHTML = renderPatientTabBarHtml();
      mnav.classList.toggle("is-4-cols", exp.isFocused && exp.allowedPages.length === 4);
      return;
    }

    var sp = s.specialties[s.ui.proSpecialty], pendingAlerts = s.alerts.filter(function (a) { return !a.reviewed; }).length;
    var activeBrand = Data.getActiveBrand(s);
    sidebar.innerHTML =
      '<div class="sidebar-profile"><span class="avatar-circle">' + esc(sp.doctorName.replace("Dr. ", "").replace("Dra. ", "").split(" ").map(function (w) { return w[0]; }).slice(0, 2).join("")) + '</span><div><div class="sidebar-profile-name">' + esc(sp.doctorName) + '</div><div class="sidebar-profile-sub">' + esc(sp.label) + ' · RBAC</div></div></div>' +
      '<nav class="nav-list">' + PRO_NAV.map(function (item) {
        var badge = item.id === "alertas" && pendingAlerts > 0
          ? '<span class="nav-count">' + pendingAlerts + '</span>'
          : (item.id === "clinica"
              ? '<span class="nav-pct-badge" style="' + (activeBrand.isWhiteLabel ? 'color:var(--ok);border-color:rgba(58,209,149,0.35);background:rgba(58,209,149,0.12);' : '') + '">' + (activeBrand.isWhiteLabel ? "Ativo" : "B2C") + '</span>'
              : "");
        return '<button type="button" class="nav-item ' + (s.ui.proPage === item.id ? "is-active" : "") + '" data-pro-page="' + item.id + '"><span class="nav-item-left">' + ICONS[item.icon] + '<span>' + esc(item.label) + '</span></span>' + badge + '</button>';
      }).join("") + '</nav>' +
      '<div class="sidebar-footer"><div>' + esc(activeBrand.isWhiteLabel ? "White-Label · " + activeBrand.name : "Encorpei Saúde · B2C") + '</div><div>MFA AAL2 · CFM 2.454/2026</div></div>';
    mnav.classList.remove("is-4-cols");
    mnav.innerHTML = renderProTabBarHtml();
  }

  function renderQuickMobilePillStrip() {
    var cur = Data.state.ui.patientPage;
    return '<div class="quick-pill-strip">' + PATIENT_NAV.map(function (n) { return '<button type="button" class="quick-pill ' + (cur === n.id ? "is-active" : "") + '" data-patient-page="' + n.id + '">' + esc(n.shortLabel) + '</button>'; }).join("") + '</div>';
  }

  /* ==================== PATIENT PAGES ==================== */

  function generateInviteCode() {
    var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", out = "";
    for (var i = 0; i < 8; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  function computeValidatedMrpaStats(bpReadings) {
    var valids = (bpReadings || []).filter(function (r) { return r.validationStatus === "validated"; });
    var inTarget = valids.filter(function (r) { return r.sys < 130 && r.dia < 80; });
    var avgSys = valids.length ? Math.round(valids.reduce(function (a, r) { return a + r.sys; }, 0) / valids.length) : 0;
    var avgDia = valids.length ? Math.round(valids.reduce(function (a, r) { return a + r.dia; }, 0) / valids.length) : 0;
    return {
      count: valids.length,
      inTargetCount: inTarget.length,
      pct: valids.length ? Math.round((inTarget.length / valids.length) * 100) : 0,
      avgSys: avgSys,
      avgDia: avgDia,
      latest: valids[0] || null
    };
  }

  function portfolioStatusMeta(st) {
    if (st === "critico") return { cls: "status-alert", label: "Crítico", rank: 0 };
    if (st === "atencao") return { cls: "status-warn", label: "Atenção", rank: 1 };
    if (st === "sem_dados") return { cls: "status-neutral", label: "Sem dados", rank: 2 };
    return { cls: "status-ok", label: "No alvo", rank: 3 };
  }

  function alertStageMeta(stage) {
    if (stage === "em_avaliacao") return { cls: "status-warn", label: "Em avaliação", next: "contato_feito", btn: "Marcar contato" };
    if (stage === "contato_feito") return { cls: "status-info", label: "Contato feito", next: "resolvido", btn: "Resolver" };
    if (stage === "resolvido") return { cls: "status-ok", label: "Resolvido", next: null, btn: null };
    return { cls: "status-alert", label: "Aberto", next: "em_avaliacao", btn: "Avaliar" };
  }

  function openQuickActionsModal() {
    var html =
      '<div class="app2-support-stack">' +
        '<p class="section-meta">Registre em 1 toque e atualize seu painel e a visão do seu médico em tempo real.</p>' +
        '<div class="grid-2" style="gap:9px;">' +
          '<button type="button" class="btn btn-primary" data-action="add-water" data-ml="250">+250 ml de água</button>' +
          '<button type="button" class="btn btn-secondary" data-action="open-add-weight">Registrar peso</button>' +
          '<button type="button" class="btn btn-secondary" data-action="open-add-bp">Pressão (MRPA)</button>' +
          '<button type="button" class="btn btn-secondary" data-patient-page="nutricao">Fotografar prato IA</button>' +
          '<button type="button" class="btn btn-subtle" data-action="open-como-estou">Como estou agora?</button>' +
          '<button type="button" class="btn btn-subtle" data-action="open-monthly-report">Resumo 30d PDF</button>' +
        '</div>' +
      '</div>';
    openModal("Registro rápido · Encorpei Saúde", html);
  }

  function openMedicalSupportModal() {
    var s = Data.state, p = s.patient, totals = Data.computeNutritionTotals(s);
    var careMode = s.ui.patientCareMode || "team";
    var ctxLine = "Contexto anexado automaticamente: FC " + p.wearable.restingHr + " bpm · HRV " + p.wearable.hrvMs + " ms · Sono " + p.wearable.sleepHours + " · Proteína hoje " + Math.round(totals.protein) + "g.";
    var html =
      '<div class="app2-support-stack">' +
        '<p class="section-meta">Suporte clínico estruturado em 3 níveis com privacidade LGPD e protocolo de segurança CFM.</p>' +
        '<form id="medical-support-msg-form" class="app2-support-tier is-ok">' +
          '<div class="app2-support-tier-head"><strong>1. ' + (careMode === "team" ? "Falar com sua Equipe Médica" : "Enviar dúvida para um Especialista") + '</strong><span class="status-cell status-ok">Rotina</span></div>' +
          '<p class="section-meta">' + esc(ctxLine) + '</p>' +
          '<div class="grid-2" style="gap:8px;margin-top:6px;">' +
            '<select name="recipient" class="select">' +
              '<option value="Dr. Ricardo Mendes (Cardiologia)">Dr. Ricardo Mendes · Cardiologia</option>' +
              '<option value="Dra. Marina Costa (Nutrição)">Dra. Marina Costa · Nutrição</option>' +
              '<option value="Lucas Ferreira (Personal)">Lucas Ferreira · Personal</option>' +
              '<option value="Equipe Multidisciplinar Encorpei">Toda a equipe autorizada</option>' +
            '</select>' +
            '<input type="text" name="message" class="input" placeholder="Ex: dúvida sobre carga, prato ou exame..." required>' +
          '</div>' +
          '<div style="display:flex;justify-content:flex-end;margin-top:8px;"><button type="submit" class="btn btn-primary btn-sm">Enviar com meus dados de hoje</button></div>' +
        '</form>' +
        '<div class="app2-support-tier is-gold">' +
          '<div class="app2-support-tier-head"><strong>2. ' + (careMode === "team" ? "Agendar Teleconsulta ou Adicionar Especialista" : "Ativar Acompanhamento Médico / Profissional") + '</strong><span class="status-cell status-info">Rede Encorpei</span></div>' +
          '<p class="section-meta">Conecte Cardiologista, Endocrinologista, Nutricionista, Fisioterapeuta ou Personal em planos Mensal, Semestral ou Anual.</p>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">' +
            '<button type="button" class="btn btn-primary btn-sm" data-action="open-connect-pro" data-mode="medico">Conectar Médico</button>' +
            '<button type="button" class="btn btn-secondary btn-sm" data-action="open-connect-pro" data-mode="profissional">Nutri / Personal</button>' +
            '<button type="button" class="btn btn-subtle btn-sm" data-action="open-invite-code">Tenho código do meu médico</button>' +
          '</div>' +
        '</div>' +
        '<div class="app2-support-tier is-alert">' +
          '<div class="app2-support-tier-head"><strong>3. Sinal de Alarme · Emergência 192</strong><span class="status-cell status-alert">Imediato</span></div>' +
          '<p class="section-meta">Dor no peito, falta de ar súbita, tontura forte ou desmaio não aguardam resposta no aplicativo.</p>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">' +
            '<button type="button" class="btn btn-danger-ghost btn-sm" data-action="open-como-estou">Fazer triagem "Como estou agora?"</button>' +
            '<button type="button" class="btn btn-danger-ghost btn-sm" data-action="open-emergency">Ver telefones 192 / 193</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    openModal("Suporte Médico · Encorpei Saúde", html);
  }

  function openComoEstouModal() {
    var html =
      '<form id="como-estou-form" style="display:flex;flex-direction:column;gap:10px;">' +
        '<p class="section-meta">Triagem rápida e espelho dos seus números. Nunca substitui avaliação médica: se houver qualquer sinal de alarme abaixo, vá direto ao 192.</p>' +
        '<div style="display:flex;flex-direction:column;gap:6px;">' +
          Data.ALARM_SIGNS.map(function (a) {
            return '<label class="alarm-check-item"><input type="checkbox" class="check-box" name="alarm" value="' + a.id + '"><div><div style="font-weight:600;font-size:13px;">' + esc(a.question) + '</div>' + (a.help ? '<div class="section-meta" style="font-size:12px;">' + esc(a.help) + '</div>' : '') + '</div></label>';
          }).join("") +
        '</div>' +
        '<div class="field-group"><label class="field-label" for="como-estou-score">Como você se sente agora? (0 = muito mal · 10 = muito bem)</label><input id="como-estou-score" type="range" name="score" min="0" max="10" value="8" style="width:100%;accent-color:var(--accent);"></div>' +
        '<div class="field-group"><label class="field-label" for="como-estou-note">Observação para o seu médico (opcional)</label><input id="como-estou-note" type="text" name="note" class="input" placeholder="Ex: leve cansaço após o treino ou noite curta..."></div>' +
        '<div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Ver meu espelho</button></div>' +
      '</form>';
    openModal("Como estou agora?", html);
  }

  function openMonthlyReportModal() {
    var s = Data.state, p = s.patient, idx = Data.computeClinicalIndices(p), mrpa = computeValidatedMrpaStats(p.wearable.bpReadings);
    var totals = Data.computeNutritionTotals(s), proj = Data.computeWeightGoalProjection(p);
    var medAdh = Math.round(p.medsAndSupps.reduce(function (a, m) { return a + m.adherence30d; }, 0) / Math.max(1, p.medsAndSupps.length));
    var outLabs = p.labs.biomarkers.filter(function (b) { return !Data.evaluateBiomarker(b).inDoctorRange; });
    var html =
      '<div style="display:flex;flex-direction:column;gap:12px;">' +
        '<div class="surface-tint"><strong>' + esc(p.name) + '</strong> · ' + p.age + ' anos · Período: últimos 30 dias<div class="section-meta">Relatório clínico para consulta · Origem e tamanho de amostra (n=) discriminados em cada indicador.</div></div>' +
        '<div class="grid-2">' +
          '<div class="surface-tint"><div class="metric-label">Pressão validada (manguito)</div><div class="metric-value tabular" style="font-size:1.1rem;">' + (mrpa.count ? mrpa.avgSys + 'x' + mrpa.avgDia + ' mmHg' : 'Sem medidas') + '</div><div class="section-meta">' + mrpa.pct + '% dentro da meta (&lt; 130/80) · n=' + mrpa.count + ' · Estimativas ópticas excluídas</div></div>' +
          '<div class="surface-tint"><div class="metric-label">Adesão autorrelatada (30d)</div><div class="metric-value tabular delta-up" style="font-size:1.1rem;">' + medAdh + '%</div><div class="section-meta">' + p.medsAndSupps.length + ' itens na rotina · Registro do paciente</div></div>' +
          '<div class="surface-tint"><div class="metric-label">Pulseira H59 e longevidade</div><div class="metric-value tabular text-gold" style="font-size:1.1rem;">' + idx.bioAge + ' anos (' + idx.bioDelta + 'a)</div><div class="section-meta">FC ' + p.wearable.restingHr + ' bpm · HRV ' + p.wearable.hrvMs + ' ms · Sono ' + p.wearable.sleepHours + '</div></div>' +
          '<div class="surface-tint"><div class="metric-label">Corpo, meta e nutrição</div><div class="metric-value tabular" style="font-size:1.1rem;">' + p.weightCurrentKg.toFixed(1) + ' kg (meta ' + p.weightGoalKg.toFixed(1) + ')</div><div class="section-meta">RCE ' + idx.rce + ' · Previsão ' + esc(proj.etaDateLabel) + ' · Proteína hoje ' + Math.round(totals.protein) + 'g</div></div>' +
        '</div>' +
        '<div class="surface-tint"><strong>Exames vs. Alvos do Médico (' + outLabs.length + ' fora do alvo):</strong><div class="section-meta" style="margin-top:4px;">HOMA-IR ' + idx.homaIr + ' (' + idx.homaStatus + ') · TG/HDL ' + idx.tgHdl + ' · ' + (outLabs.length ? outLabs.map(function (b) { return b.name + ': ' + Data.evaluateBiomarker(b).current.value + ' ' + b.unit + ' (alvo ' + Data.formatRange(b.doctorMin, b.doctorMax, b.unit) + ')'; }).join(" · ") : "Todos os marcadores dentro do alvo médico.") + '</div></div>' +
        (p.clinicianOrientations.length ? '<div class="surface-tint"><strong>Última orientação médica:</strong><div class="section-meta" style="margin-top:4px;">' + esc(p.clinicianOrientations[0].author) + ': ' + esc(p.clinicianOrientations[0].text) + '</div></div>' : '') +
        '<div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Fechar</button><button type="button" class="btn btn-primary" data-action="print-monthly-report">Imprimir / Salvar PDF</button></div>' +
      '</div>';
    openModal("Resumo do Mês para Consulta", html);
  }

  function renderCsvPreviewBlock(csvText) {
    var parsed = window.EncorpeiWearableH59 ? window.EncorpeiWearableH59.parseWearableCsv(csvText) : { rows: [], previewRows: [], counts: { fc: 0, spo2: 0, pa: 0, passos: 0, sono: 0 }, duplicatesIgnored: 0, errors: [] };
    if (!csvText.trim()) return '<div class="section-meta">Cole o CSV do app da pulseira ou clique em "Carregar exemplo H59" para ver a prévia antes de gravar.</div>';
    if (parsed.errors.length && !parsed.rows.length) return '<div class="delta-alert" style="font-size:13px;">' + esc(parsed.errors.join(" ")) + '</div>';
    return (
      '<div class="surface-tint" style="display:flex;flex-direction:column;gap:6px;">' +
        '<div style="font-weight:700;font-size:13px;">Prévia validada: ' + parsed.rows.length + ' leituras prontas' + (parsed.duplicatesIgnored ? ' · ' + parsed.duplicatesIgnored + ' duplicada(s) ignorada(s)' : '') + '</div>' +
        '<div class="section-meta tabular">FC: ' + parsed.counts.fc + ' · SpO2: ' + parsed.counts.spo2 + ' · Passos: ' + parsed.counts.passos + ' · Sono: ' + parsed.counts.sono + ' · PA óptica (estimativa): ' + parsed.counts.pa + '</div>' +
        '<div class="list-stack">' + parsed.previewRows.map(function (r) { return '<div class="list-row" style="padding:4px 0;font-size:12.5px;"><span>' + esc(r.date) + ' · <strong>' + esc(r.type.toUpperCase()) + ': ' + esc(r.rawValue) + '</strong></span><span class="status-cell status-warn">Estimativa</span></div>'; }).join("") + '</div>' +
        '<div class="section-meta" style="font-size:12px;">Regra ANVISA/Auditoria: medidas ópticas importadas entram marcadas como <strong>Estimativa</strong> e não alteram a média de MRPA validada.</div>' +
      '</div>'
    );
  }

  function openCsvImportModal(prefillText) {
    var txt = prefillText || "";
    var html =
      '<form id="csv-import-form" style="display:flex;flex-direction:column;gap:10px;">' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
          '<button type="button" class="btn btn-secondary btn-sm" data-action="load-sample-csv">Carregar exemplo H59</button>' +
          '<label class="btn btn-subtle btn-sm" style="cursor:pointer;">Subir arquivo .csv<input type="file" id="csv-file-input" accept=".csv,text/csv" style="display:none;"></label>' +
        '</div>' +
        '<textarea id="csv-raw-input" name="csv" class="textarea" rows="5" placeholder="data;tipo;valor;origem&#10;07/12/2026 07:10;fc;57;Pulseira H59">' + esc(txt) + '</textarea>' +
        '<div id="csv-preview-box">' + renderCsvPreviewBlock(txt) + '</div>' +
        '<div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Confirmar importação</button></div>' +
      '</form>';
    openModal("Importar CSV da Pulseira (Plano B Universal)", html);
  }

  function openCaregiverPreviewModal() {
    var p = Data.state.patient, cg = (p.caregivers || [])[0];
    if (!cg) { showToast("Nenhum cuidador ativo no momento."); return; }
    var taken = p.medsAndSupps.filter(function (m) { return m.taken; }).length;
    var mrpa = computeValidatedMrpaStats(p.wearable.bpReadings);
    var html =
      '<div style="display:flex;flex-direction:column;gap:10px;">' +
        '<div class="surface-tint"><strong>Visão somente leitura · ' + esc(cg.name) + ' (' + esc(cg.relation) + ')</strong><div class="section-meta">Acesso convidado pelo paciente (código ' + esc(cg.inviteCode) + ') · Revogável a qualquer momento.</div></div>' +
        (cg.scopes.remedios ? '<div class="list-row"><span>Rotina de medicações hoje (autorrelatada)</span><strong class="delta-up tabular">' + taken + '/' + p.medsAndSupps.length + ' confirmadas</strong></div>' : '<div class="list-row"><span class="section-meta">Medicações ocultas pelo paciente</span><span class="status-cell status-neutral">Restrito</span></div>') +
        (cg.scopes.pressao ? '<div class="list-row"><span>Última pressão validada (manguito)</span><strong class="tabular">' + (mrpa.latest ? mrpa.latest.sys + 'x' + mrpa.latest.dia + ' mmHg (' + mrpa.pct + '% no alvo)' : 'Sem registro') + '</strong></div>' : '<div class="list-row"><span class="section-meta">Pressão arterial oculta pelo paciente</span><span class="status-cell status-neutral">Restrito</span></div>') +
        (cg.scopes.resumo ? '<div class="list-row"><span>Última sincronização da pulseira</span><strong class="text-gold">' + esc(p.wearable.lastConfirmedSync || p.wearable.lastSync) + '</strong></div>' : '') +
        '<div class="section-meta">O cuidador nunca pode alterar metas médicas nem editar as próprias permissões (LGPD).</div>' +
        '<div class="modal-actions"><button type="button" class="btn btn-primary" data-action="close-modal">Fechar prévia</button></div>' +
      '</div>';
    openModal("Tela do Cuidador / Familiar", html);
  }

  function renderFocusedPatientHoje(exp) {
    var s = Data.state, p = s.patient, pk = exp.pack, totals = Data.computeNutritionTotals(s);
    var idx = Data.computeClinicalIndices(p), lastA = p.bodyAssessments[p.bodyAssessments.length - 1] || { bodyFatPct: 18.4, skeletalMuscleKg: 37.8 };
    var fLive = Data.computeFastingLive(p.fasting);
    var tp = (p.physiotherapy && p.physiotherapy.treatmentPlan) || { title: "Reabilitação articular", sessionsDone: 6, sessionsTotal: 12 };
    var homeEx = (p.physiotherapy && p.physiotherapy.homeExercises) || [];
    var homeDone = homeEx.filter(function (ex) { return ex.doneToday; }).length;
    var mrpa = computeValidatedMrpaStats(p.wearable.bpReadings);
    var outLabs = p.labs.biomarkers.filter(function (b) { return !Data.evaluateBiomarker(b).inDoctorRange; });
    var todayWorkout = p.workouts.days[p.workouts.selectedDayKey] || p.workouts.days.seg;
    var dStats = Data.computeDayStats(todayWorkout);
    var isLight = effectiveAppTheme() === "light";
    var heroMeta = "", cardsHtml = "", extraHtml = "";

    if (exp.specialty === "cardiologista") {
      heroMeta = 'FC repouso ' + p.wearable.restingHr + ' bpm · HRV ' + p.wearable.hrvMs + ' ms · Sono ' + p.wearable.sleepHours + ' · MRPA ' + mrpa.pct + '% no alvo';
      extraHtml = '<div class="ep-hero-ecg-bar">' + Charts.renderEcgStrip(p.wearable.restingHr, { hrv: p.wearable.hrvMs }) + '</div>';
      cardsHtml =
        '<div class="ep-bento-grid">' +
          '<button type="button" class="ep-bento-card" data-patient-page="pulseira"><img class="ep-bento-bg" src="' + themedImg("assets/pulseira-fullbleed-dark.jpg", "assets/pulseira-fullbleed-light.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Pulseira H59 & ECG</span><strong class="ep-bento-val tabular">' + p.wearable.restingHr + ' bpm</strong><span class="ep-bento-sub">' + esc(p.cardiology.rhythmStatus) + '</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="exames"><img class="ep-bento-bg" src="' + themedImg("assets/doctor-fullbleed-dark.jpg", "assets/doctor-fullbleed-light.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Exames Cardio</span><strong class="ep-bento-val tabular">' + (outLabs.length ? outLabs.length + ' fora do alvo' : 'No alvo ✓') + '</strong><span class="ep-bento-sub">LDL, ApoB, PCR-us</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="remedios"><img class="ep-bento-bg" src="' + themedImg("assets/app-supplements-dark.jpg", "assets/app-supplements-light.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Medicações</span><strong class="ep-bento-val tabular">' + p.medsAndSupps.filter(function (m) { return m.taken; }).length + '/' + p.medsAndSupps.length + '</strong><span class="ep-bento-sub">Adesão diária</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="bemestar"><img class="ep-bento-bg" src="' + themedImg("assets/app-hero-horizon-dark.jpg", "assets/app-hero-horizon-light.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Meu Cardiologista</span><strong class="ep-bento-val">MRPA ' + mrpa.avgSys + 'x' + mrpa.avgDia + '</strong><span class="ep-bento-sub">Orientação & 192</span></div></button>' +
        '</div>';
    } else if (exp.specialty === "endocrinologista") {
      heroMeta = 'GLP-1: ' + p.endocrinology.glp1Drug + ' ' + p.endocrinology.glp1Dose + ' · HOMA-IR ' + idx.homaIr + ' · Peso ' + p.weightCurrentKg.toFixed(1) + ' kg';
      cardsHtml =
        '<div class="ep-bento-grid">' +
          '<button type="button" class="ep-bento-card" data-patient-page="jejum"><img class="ep-bento-bg" src="' + themedImg("assets/app-fasting-dark.jpg", "assets/app-fasting-light.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Jejum ao vivo</span><strong class="ep-bento-val tabular">' + fLive.elapsedShort + '</strong><span class="ep-bento-sub">' + esc(fLive.phase.shortTitle) + '</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="nutricao"><img class="ep-bento-bg" src="' + themedImg("assets/meal-salmon-dark.jpg", "assets/meal-salmon.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Proteína & Calorias</span><strong class="ep-bento-val tabular">' + Math.round(totals.protein) + ' / ' + p.nutrition.targets.protein + 'g</strong><span class="ep-bento-sub">Proteção muscular</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="corpo"><img class="ep-bento-bg" src="' + themedImg("assets/hero-runner-diagonal.jpg", "assets/hero-runner-diagonal-light.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Peso & DEXA</span><strong class="ep-bento-val tabular">' + p.weightCurrentKg.toFixed(1) + ' kg</strong><span class="ep-bento-sub">' + lastA.skeletalMuscleKg.toFixed(1) + ' kg músculo</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="exames"><img class="ep-bento-bg" src="' + themedImg("assets/doctor-fullbleed-dark.jpg", "assets/doctor-fullbleed-light.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Exames Metabólicos</span><strong class="ep-bento-val tabular">HOMA ' + idx.homaIr + '</strong><span class="ep-bento-sub">HbA1c ' + (function () { var hm = p.labs.biomarkers.find(function (b) { return b.id === "hba1c"; }); return hm ? String(hm.history[hm.history.length - 1].value).replace(".", ",") : "5,3"; })() + '% · IA</span></div></button>' +
        '</div>';
    } else if (exp.specialty === "nutricionista") {
      heroMeta = 'Consumo hoje: ' + Math.round(totals.kcal) + ' / ' + p.nutrition.targets.kcal + ' kcal · Proteína ' + Math.round(totals.protein) + 'g · Água ' + p.hydration.currentMl + ' ml';
      cardsHtml =
        '<div class="ep-bento-grid">' +
          '<button type="button" class="ep-bento-card" data-patient-page="nutricao"><img class="ep-bento-bg" src="' + themedImg("assets/meal-salmon-dark.jpg", "assets/meal-salmon.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Fotografar Prato IA</span><strong class="ep-bento-val tabular">' + Math.round(totals.kcal) + ' kcal</strong><span class="ep-bento-sub">Café, Almoço, Lanche, Jantar</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-action="add-water" data-ml="250"><img class="ep-bento-bg" src="' + themedImg("assets/app-hydration-dark.jpg", "assets/app-hydration-light.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Hidratação (+250ml)</span><strong class="ep-bento-val tabular">' + p.hydration.currentMl.toLocaleString("pt-BR") + ' ml</strong><span class="ep-bento-sub">Meta ' + p.hydration.goalMl.toLocaleString("pt-BR") + ' ml</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="corpo"><img class="ep-bento-bg" src="' + themedImg("assets/hero-runner-diagonal.jpg", "assets/hero-runner-diagonal-light.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Composição Corporal</span><strong class="ep-bento-val tabular">' + lastA.bodyFatPct.toFixed(1) + '% gord.</strong><span class="ep-bento-sub">' + p.weightCurrentKg.toFixed(1) + ' kg atual</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="exames"><img class="ep-bento-bg" src="' + themedImg("assets/app-supplements-dark.jpg", "assets/app-supplements-light.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Exames & Suplem.</span><strong class="ep-bento-val tabular">' + (p.labs.uploadedFiles || []).length + ' laudos</strong><span class="ep-bento-sub">Leitura nutricional IA</span></div></button>' +
        '</div>';
    } else if (exp.specialty === "fisioterapeuta") {
      heroMeta = tp.title + ' · Sessões ' + tp.sessionsDone + '/' + tp.sessionsTotal + ' · Dor EVA ' + p.workouts.painEva + '/10';
      cardsHtml =
        '<div class="ep-bento-grid">' +
          '<button type="button" class="ep-bento-card" data-patient-page="fisioterapia"><img class="ep-bento-bg" src="' + themedImg("assets/app-physio-dark.jpg", "assets/app-physio-light.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Tratamento & Vídeos</span><strong class="ep-bento-val tabular">' + homeDone + '/' + homeEx.length + ' feitos</strong><span class="ep-bento-sub">' + esc(tp.phase || "Fase 2") + '</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="corpo"><img class="ep-bento-bg" src="' + themedImg("assets/hero-beach.jpg", "assets/hero-beach-light.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Dor (EVA) & Músculos</span><strong class="ep-bento-val tabular">' + p.workouts.painEva + ' / 10</strong><span class="ep-bento-sub">Evolução funcional</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="bemestar"><img class="ep-bento-bg" src="' + themedImg("assets/doctor-fullbleed-dark.jpg", "assets/doctor-fullbleed-light.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Meu Fisioterapeuta</span><strong class="ep-bento-val">Próxima</strong><span class="ep-bento-sub">' + esc(tp.nextSession || "A combinar") + '</span></div></button>' +
        '</div>';
    } else if (exp.specialty === "nutrologo") {
      heroMeta = 'Idade Bio ' + idx.bioAge + ' anos (' + idx.bioDelta + 'a) · HRV ' + p.wearable.hrvMs + ' ms · Sono ' + p.wearable.sleepHours + ' · ' + (outLabs.length ? outLabs.length + ' alvo(s) em ajuste' : 'Alvos ótimos');
      cardsHtml =
        '<div class="ep-bento-grid">' +
          '<button type="button" class="ep-bento-card" data-patient-page="exames"><img class="ep-bento-bg" src="' + themedImg("assets/spec-long-m4.jpg", "assets/spec-long-m4.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Alvos Ótimos (IA)</span><strong class="ep-bento-val tabular">Bio ' + idx.bioAge + 'a</strong><span class="ep-bento-sub">ApoB, Vit D, Testo, PCR-us</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="corpo"><img class="ep-bento-bg" src="' + themedImg("assets/spec-long-m1.jpg", "assets/spec-long-m1.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Composição DEXA</span><strong class="ep-bento-val tabular">' + lastA.skeletalMuscleKg.toFixed(1) + ' kg</strong><span class="ep-bento-sub">' + lastA.bodyFatPct.toFixed(1) + '% gordura · ALM/h²</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="remedios"><img class="ep-bento-bg" src="' + themedImg("assets/spec-long-hero-3.jpg", "assets/spec-long-hero-3.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Suplementos & Ativos</span><strong class="ep-bento-val tabular">' + p.medsAndSupps.filter(function (m) { return m.taken; }).length + '/' + p.medsAndSupps.length + '</strong><span class="ep-bento-sub">Protocolo diário</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="pulseira"><img class="ep-bento-bg" src="' + themedImg("assets/spec-long-sig.jpg", "assets/spec-long-sig.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Recuperação H59</span><strong class="ep-bento-val tabular">HRV ' + p.wearable.hrvMs + ' ms</strong><span class="ep-bento-sub">Sono ' + esc(p.wearable.sleepHours) + ' · Opcional</span></div></button>' +
        '</div>';
    } else if (exp.specialty === "geriatra") {
      heroMeta = 'FC ' + p.wearable.restingHr + ' bpm · SpO₂ ' + p.wearable.spo2 + '% · MRPA ' + mrpa.avgSys + 'x' + mrpa.avgDia + ' · Remédios ' + p.medsAndSupps.filter(function (m) { return m.taken; }).length + '/' + p.medsAndSupps.length;
      cardsHtml =
        '<div class="ep-bento-grid">' +
          '<button type="button" class="ep-bento-card" data-patient-page="remedios"><img class="ep-bento-bg" src="' + themedImg("assets/spec-geria-m1.jpg", "assets/spec-geria-m1.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Remédios de Hoje</span><strong class="ep-bento-val tabular">' + p.medsAndSupps.filter(function (m) { return m.taken; }).length + '/' + p.medsAndSupps.length + '</strong><span class="ep-bento-sub">Check-in simples</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="pulseira"><img class="ep-bento-bg" src="' + themedImg("assets/spec-geria-sig.jpg", "assets/spec-geria-sig.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Sinais Vitais H59</span><strong class="ep-bento-val tabular">' + p.wearable.spo2 + '% SpO₂</strong><span class="ep-bento-sub">FC ' + p.wearable.restingHr + ' bpm · MRPA</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="fisioterapia"><img class="ep-bento-bg" src="' + themedImg("assets/spec-geria-m2.jpg", "assets/spec-geria-m2.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Mobilidade 60+</span><strong class="ep-bento-val tabular">' + homeDone + '/' + homeEx.length + ' feitos</strong><span class="ep-bento-sub">Prevenção de quedas</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="bemestar"><img class="ep-bento-bg" src="' + themedImg("assets/spec-geria-m3.jpg", "assets/spec-geria-m3.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Cuidador & 192</span><strong class="ep-bento-val">Família ativa</strong><span class="ep-bento-sub">Somente leitura LGPD</span></div></button>' +
        '</div>';
    } else if (exp.specialty === "ortopedista") {
      heroMeta = tp.title + ' · Pós-Op Fase 2 · Dor EVA ' + p.workouts.painEva + '/10 · ' + homeDone + '/' + homeEx.length + ' exercícios feitos';
      cardsHtml =
        '<div class="ep-bento-grid">' +
          '<button type="button" class="ep-bento-card" data-patient-page="fisioterapia"><img class="ep-bento-bg" src="' + themedImg("assets/spec-orto-m2.jpg", "assets/spec-orto-m2.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Protocolo Pós-Op</span><strong class="ep-bento-val tabular">' + homeDone + '/' + homeEx.length + ' feitos</strong><span class="ep-bento-sub">Vídeos guiados</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="corpo"><img class="ep-bento-bg" src="' + themedImg("assets/spec-orto-sig.jpg", "assets/spec-orto-sig.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Dor EVA & ADM</span><strong class="ep-bento-val tabular">' + p.workouts.painEva + ' / 10</strong><span class="ep-bento-sub">Amplitude articular</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="exames"><img class="ep-bento-bg" src="' + themedImg("assets/spec-orto-m1.jpg", "assets/spec-orto-m1.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Laudos & Exames</span><strong class="ep-bento-val tabular">' + (p.labs.uploadedFiles || []).length + ' laudos</strong><span class="ep-bento-sub">Imagem e marcadores</span></div></button>' +
        '</div>';
    } else if (exp.specialty === "performance") {
      heroMeta = 'Prontidão ' + Data.computeReadinessScore(s) + '/100 · HRV ' + p.wearable.hrvMs + ' ms · ACWR ' + p.performance.acwr + ' · Foco & Sono calibrados';
      extraHtml = '<div class="ep-hero-ecg-bar">' + Charts.renderEcgStrip(p.wearable.restingHr, { hrv: p.wearable.hrvMs }) + '</div>';
      cardsHtml =
        '<div class="ep-bento-grid">' +
          '<button type="button" class="ep-bento-card" data-patient-page="pulseira"><img class="ep-bento-bg" src="' + themedImg("assets/spec-perf-vo2-hero.jpg", "assets/spec-perf-vo2-hero.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Prontidão & HRV (H59)</span><strong class="ep-bento-val tabular">HRV ' + p.wearable.hrvMs + ' ms</strong><span class="ep-bento-sub">Sono ' + esc(p.wearable.sleepHours) + ' · Prontidão ' + Data.computeReadinessScore(s) + '</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="treinos"><img class="ep-bento-bg" src="' + themedImg("assets/spec-perf-m1.jpg", "assets/spec-perf-m1.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Treino & Cargas</span><strong class="ep-bento-val tabular">' + dStats.doneSets + '/' + dStats.totalSets + ' séries</strong><span class="ep-bento-sub">ACWR ' + p.performance.acwr + ' · 70 ap.</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="nutricao"><img class="ep-bento-bg" src="' + themedImg("assets/spec-perf-m4.jpg", "assets/spec-perf-m4.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Combustível & Recup.</span><strong class="ep-bento-val tabular">' + Math.round(totals.kcal) + ' kcal</strong><span class="ep-bento-sub">' + Math.round(totals.protein) + 'g proteína hoje</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="bemestar"><img class="ep-bento-bg" src="' + themedImg("assets/spec-perf-m2.jpg", "assets/spec-perf-m2.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Mente & Equipe</span><strong class="ep-bento-val">6 áreas</strong><span class="ep-bento-sub">Psico/Psiq · Staff LGPD</span></div></button>' +
        '</div>';
    } else {
      heroMeta = 'Treino do dia: ' + (todayWorkout.splitCode || "Treino A") + ' · ' + dStats.doneSets + '/' + dStats.totalSets + ' séries · ACWR ' + p.performance.acwr;
      cardsHtml =
        '<div class="ep-bento-grid">' +
          '<button type="button" class="ep-bento-card" data-patient-page="treinos"><img class="ep-bento-bg" src="' + themedImg("assets/hero-gym.jpg", "assets/hero-gym-light.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Treino de Hoje</span><strong class="ep-bento-val tabular">' + dStats.doneSets + '/' + dStats.totalSets + ' séries</strong><span class="ep-bento-sub">70 aparelhos & descanso</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="corpo"><img class="ep-bento-bg" src="' + themedImg("assets/hero-basketball.jpg", "assets/hero-basketball-light.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Mapa Muscular</span><strong class="ep-bento-val tabular">' + lastA.skeletalMuscleKg.toFixed(1) + ' kg</strong><span class="ep-bento-sub">Massa magra & simetria</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="nutricao"><img class="ep-bento-bg" src="' + themedImg("assets/meal-salmon-dark.jpg", "assets/meal-salmon.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Proteína & Dieta</span><strong class="ep-bento-val tabular">' + Math.round(totals.protein) + 'g</strong><span class="ep-bento-sub">Apoio ao treino</span></div></button>' +
          '<button type="button" class="ep-bento-card" data-patient-page="bemestar"><img class="ep-bento-bg" src="' + themedImg("assets/app-hero-horizon-dark.jpg", "assets/app-hero-horizon-light.jpg") + '" alt="" aria-hidden="true"><div class="ep-bento-scrim"></div><div class="ep-bento-inner"><span class="ep-bento-kicker">Meu Personal</span><strong class="ep-bento-val">Teto ' + p.trainingHrMax + '</strong><span class="ep-bento-sub">Feedback & segurança</span></div></button>' +
        '</div>';
    }

    return (
      renderWlPatientStripHtml() +
      renderModulePhotoHero({
        imgDark: pk.heroImgDark,
        imgLight: pk.heroImgLight,
        kicker: pk.homeKicker,
        title: pk.homeHeadline,
        subtitle: pk.homeSubtitle,
        actionsHtml: '<button type="button" class="btn btn-primary btn-sm" data-action="open-medical-support">Falar com ' + esc(pk.proTitle) + '</button>'
      }) +
      '<div class="surface surface-tight" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">' +
        '<span class="section-meta" style="font-size:0.88rem;color:var(--text-primary);">' + esc(heroMeta) + '</span>' +
        (!exp.hasWearable ? '<span class="status-cell status-info">100% no celular · sem pulseira</span>' : '<span class="status-cell status-ok">Pulseira H59 ativa</span>') +
      '</div>' +
      extraHtml +
      cardsHtml +
      (isLight && false ? '' : '')
    );
  }

  function renderPatientHoje() {
    var s = Data.state, exp = getPatientExp();
    if (exp.isFocused) return renderFocusedPatientHoje(exp);
    var p = s.patient, readiness = Data.computeReadinessScore(s), totals = Data.computeNutritionTotals(s);
    var hydroPct = Math.min(100, Math.round((p.hydration.currentMl / p.hydration.goalMl) * 100));
    var kcalPct = Math.min(100, Math.round((totals.kcal / Math.max(1, p.nutrition.targets.kcal)) * 100));
    var kcalLeft = Math.max(0, Math.round(p.nutrition.targets.kcal - totals.kcal));
    var protPct = Math.min(100, Math.round((totals.protein / p.nutrition.targets.protein) * 100));
    var protLeft = Math.max(0, Math.round(p.nutrition.targets.protein - totals.protein));
    var visibleMeds = p.usesMedications === false ? p.medsAndSupps.filter(function (m) { return m.kind === "suplemento"; }) : p.medsAndSupps;
    var takenMeds = visibleMeds.filter(function (m) { return m.taken; }).length;
    var medPct = Math.round((takenMeds / Math.max(1, visibleMeds.length)) * 100);
    var proj = Data.computeWeightGoalProjection(p), idx = Data.computeClinicalIndices(p);
    var lastA = p.bodyAssessments[p.bodyAssessments.length - 1] || { bodyFatPct: 18.4, skeletalMuscleKg: 37.8 };
    var v360 = Data.computeVision360Stats(s);
    var fLive = Data.computeFastingLive(p.fasting);
    var homeEx = (p.physiotherapy && p.physiotherapy.homeExercises) || [];
    var homeExDone = homeEx.filter(function (ex) { return ex.doneToday; }).length;
    var outLabs = p.labs.biomarkers.filter(function (b) { return !Data.evaluateBiomarker(b).inDoctorRange; });
    var mrpa = computeValidatedMrpaStats(p.wearable.bpReadings);
    var moodLabels = ["", "Muito baixo", "Baixo", "Estável", "Bom", "Excelente"];
    var careMode = s.ui.patientCareMode || "team";
    var isLight = effectiveAppTheme() === "light";
    var nextTheme = isLight ? "dark" : "light";
    var hrNow = new Date().getHours();
    var greetLabel = hrNow < 12 ? "Bom dia," : (hrNow < 18 ? "Boa tarde," : "Boa noite,");
    var firstName = p.name.split(" ")[0];
    var weekAdherence = Math.round((88 + medPct) / 2);

    var themeIcon = isLight
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2 12h2.2M19.8 12H22M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56"/></svg>';

    var nextStepTitle = protLeft > 0
      ? "Fotografar próxima refeição (" + kcalLeft + " kcal e " + protLeft + " g prot restantes)"
      : (outLabs.length
        ? "Revisar " + outLabs[0].name + " (" + Data.evaluateBiomarker(outLabs[0]).current.value + " " + outLabs[0].unit + ") com seu médico"
        : "Concluir exercícios de fisioterapia em casa (" + homeExDone + "/" + homeEx.length + ")");
    var nextStepActionAttr = protLeft > 0
      ? 'data-patient-page="nutricao"'
      : (outLabs.length ? 'data-action="open-medical-support"' : 'data-patient-page="fisioterapia"');
    var nextStepBtnLabel = protLeft > 0
      ? "Fotografar prato (IA) →"
      : (outLabs.length ? "Falar com minha equipe →" : "Abrir fisioterapia →");

    var painSummary = v360.activePains.length
      ? v360.activePains.map(function (z) { return z.short; }).join(" + ") + " · EVA " + (p.vision360.painEva || 0) + "/10"
      : "Sem dores · Remoto ativo";

    return (
      renderWlPatientStripHtml() +
      renderQuickMobilePillStrip() +

      /* 1. EDITORIAL GREETING + 5 CIRCULAR FROSTED ICON ACTIONS */
      '<div class="ep-greet-bar">' +
        '<div class="ep-greet-copy">' +
          '<span class="ep-greet-salutation">' + greetLabel + '</span>' +
          '<h1 class="ep-greet-name">' + esc(firstName) + '</h1>' +
        '</div>' +
        '<div class="ep-icon-row" role="toolbar" aria-label="Ações rápidas">' +
          '<button type="button" class="ep-icon-circle" data-action="open-quick-actions" title="Registro rápido" aria-label="Registro rápido">' + ICONS.plus + '</button>' +
          '<button type="button" class="ep-icon-circle is-live" data-action="open-medical-support" title="Suporte Médico 1 toque" aria-label="Suporte Médico">' + ICONS.heart + '<span class="ep-circle-dot" aria-hidden="true"></span></button>' +
          '<button type="button" class="ep-icon-circle" data-patient-page="nutricao" title="Fotografar prato (IA)" aria-label="Fotografar prato">' + ICONS.camera + '</button>' +
          '<button type="button" class="ep-icon-circle" data-action="set-theme" data-value="' + nextTheme + '" title="' + (isLight ? "Ativar modo escuro" : "Ativar modo claro") + '" aria-label="Alternar tema">' + themeIcon + '</button>' +
          '<button type="button" class="ep-icon-circle" data-patient-page="bemestar" title="Equipe médica e LGPD" aria-label="Configurações e equipe">' + ICONS.settings + '</button>' +
        '</div>' +
      '</div>' +

      /* 2. ATMOSPHERIC PHOTOGRAPHIC HERO CARD (CALORIAS DO DIA + PESO + PRONTIDAO + FOTO IA) */
      '<section class="ep-photo-hero">' +
        '<img class="ep-photo-hero-bg" src="' + themedImg("assets/app-hero-horizon-dark.jpg", "assets/app-hero-horizon-light.jpg") + '" alt="" aria-hidden="true">' +
        '<div class="ep-photo-hero-scrim" aria-hidden="true"></div>' +
        '<div class="ep-photo-hero-top">' +
          '<span class="ep-hero-label">Meta calórica hoje · ' + esc(v360.goal.label) + '</span>' +
          '<button type="button" class="ep-hero-pill" data-action="set-patient-care-mode" data-value="' + (careMode === "team" ? "solo" : "team") + '" title="Alternar entre Com médico e Solo B2C">' +
            '<span class="app2-live-dot" aria-hidden="true"></span>' +
            '<span>' + (careMode === "team" ? "Com médico · Corpo " + v360.pct + "%" : "Solo B2C · Corpo " + v360.pct + "%") + '</span>' +
          '</button>' +
        '</div>' +
        '<div class="ep-photo-hero-body">' +
          '<div class="ep-hero-score-row">' +
            '<strong class="ep-hero-score tabular">' + Math.round(totals.kcal).toLocaleString("pt-BR") + '</strong>' +
            '<span class="ep-hero-score-den tabular">/ ' + p.nutrition.targets.kcal.toLocaleString("pt-BR") + ' kcal</span>' +
            '<span class="ep-hero-bio-chip tabular">Peso ' + p.weightCurrentKg.toFixed(1) + ' kg · ' + lastA.bodyFatPct.toFixed(1) + '% gord.</span>' +
          '</div>' +
          '<div class="ep-hero-cal-row">' +
            '<div class="ep-wide-track" style="flex:1;height:6px;margin-top:0;"><span class="ep-wide-fill" style="width:' + kcalPct + '%;"></span></div>' +
            '<button type="button" class="ep-hero-cam-btn" data-patient-page="nutricao">' + ICONS.camera + '<span>Foto do prato IA</span></button>' +
          '</div>' +
          '<p class="ep-hero-foot tabular">Prontidão ' + readiness + '/100 · Proteína ' + Math.round(totals.protein) + '/' + p.nutrition.targets.protein + 'g · FC ' + p.wearable.restingHr + ' bpm · Sono ' + p.wearable.sleepHours + '</p>' +
        '</div>' +
        (exp.hasWearable ? '<div class="ep-hero-ecg-bar">' + Charts.renderEcgStrip(p.wearable.restingHr, { hrv: p.wearable.hrvMs }) + '</div>' : '') +
      '</section>' +

      /* 3. 6-CARD PHOTOGRAPHIC BENTO GRID (3x2 DESKTOP / 2x3 MOBILE & PHONE — DARK & LIGHT PHOTOS) */
      '<div class="ep-bento-grid ep-bento-6">' +
        '<button type="button" class="ep-bento-card" data-patient-page="nutricao">' +
          '<img class="ep-bento-bg" src="' + themedImg("assets/meal-salmon-dark.jpg", "assets/meal-salmon.jpg") + '" alt="" aria-hidden="true">' +
          '<div class="ep-bento-scrim" aria-hidden="true"></div>' +
          '<div class="ep-bento-inner">' +
            '<span class="ep-bento-kicker">Alimentação & IA</span>' +
            '<strong class="ep-bento-val is-warm tabular">' + Math.round(totals.protein) + 'g / ' + p.nutrition.targets.protein + 'g</strong>' +
            '<span class="ep-bento-sub tabular">' + kcalPct + '% kcal · foto soma na hora</span>' +
          '</div>' +
        '</button>' +

        '<button type="button" class="ep-bento-card" data-patient-page="corpo">' +
          '<img class="ep-bento-bg" src="' + themedImg("assets/hero-runner-diagonal.jpg", "assets/hero-runner-diagonal-light.jpg") + '" alt="" aria-hidden="true">' +
          '<div class="ep-bento-scrim" aria-hidden="true"></div>' +
          '<div class="ep-bento-inner">' +
            '<span class="ep-bento-kicker">Peso & % Gordura</span>' +
            '<strong class="ep-bento-val is-ok tabular">' + p.weightCurrentKg.toFixed(1) + ' kg · ' + lastA.bodyFatPct.toFixed(1) + '%</strong>' +
            '<span class="ep-bento-sub">Meta ' + p.weightGoalKg.toFixed(1) + ' kg · ' + esc(proj.etaDateLabel) + '</span>' +
          '</div>' +
        '</button>' +

        '<button type="button" class="ep-bento-card" data-action="add-water" data-ml="250">' +
          '<img class="ep-bento-bg" src="' + themedImg("assets/app-hydration-dark.jpg", "assets/app-hydration-light.jpg") + '" alt="" aria-hidden="true">' +
          '<div class="ep-bento-scrim" aria-hidden="true"></div>' +
          '<div class="ep-bento-inner">' +
            '<span class="ep-bento-kicker">Água hoje</span>' +
            '<strong class="ep-bento-val tabular">' + p.hydration.currentMl.toLocaleString("pt-BR") + ' ml</strong>' +
            '<span class="ep-bento-sub tabular">' + hydroPct + '% meta · +250 ml</span>' +
          '</div>' +
        '</button>' +

        '<button type="button" class="ep-bento-card" data-patient-page="jejum">' +
          '<img class="ep-bento-bg" src="' + themedImg("assets/app-fasting-dark.jpg", "assets/app-fasting-light.jpg") + '" alt="" aria-hidden="true">' +
          '<div class="ep-bento-scrim" aria-hidden="true"></div>' +
          '<div class="ep-bento-inner">' +
            '<span class="ep-bento-kicker">Jejum Endócrino</span>' +
            '<strong class="ep-bento-val is-gold tabular">' + (fLive.active ? fLive.elapsedShort + ' / ' + fLive.targetH + 'h' : 'Pronto · ' + fLive.targetH + 'h') + '</strong>' +
            '<span class="ep-bento-sub">' + (fLive.active ? esc(fLive.phase.title.split("·")[1] || fLive.phase.title) : '24h · 36h · 48h c/ médico') + '</span>' +
          '</div>' +
        '</button>' +

        '<button type="button" class="ep-bento-card" data-patient-page="fisioterapia">' +
          '<img class="ep-bento-bg" src="' + themedImg("assets/app-physio-dark.jpg", "assets/app-physio-light.jpg") + '" alt="" aria-hidden="true">' +
          '<div class="ep-bento-scrim" aria-hidden="true"></div>' +
          '<div class="ep-bento-inner">' +
            '<span class="ep-bento-kicker">Fisioterapia & Trat.</span>' +
            '<strong class="ep-bento-val is-ok tabular">' + homeExDone + '/' + homeEx.length + ' feitos</strong>' +
            '<span class="ep-bento-sub">' + esc(painSummary) + '</span>' +
          '</div>' +
        '</button>' +

        '<button type="button" class="ep-bento-card" data-patient-page="remedios">' +
          '<img class="ep-bento-bg" src="' + themedImg("assets/app-supplements-dark.jpg", "assets/app-supplements-light.jpg") + '" alt="" aria-hidden="true">' +
          '<div class="ep-bento-scrim" aria-hidden="true"></div>' +
          '<div class="ep-bento-inner">' +
            '<span class="ep-bento-kicker">' + (p.usesMedications === false ? 'Suplementação' : 'Remédios & Suplem.') + '</span>' +
            '<strong class="ep-bento-val is-gold tabular">' + takenMeds + '/' + visibleMeds.length + ' hoje</strong>' +
            '<span class="ep-bento-sub">' + (p.usesMedications === false ? 'Modo sem medicamentos' : 'Adesão 30d: ' + medPct + '%') + '</span>' +
          '</div>' +
        '</button>' +
      '</div>' +

      /* 4. WIDE CINEMATIC MEDICAL / TEAM BANNER (MIRRORS ORCAMENTO DA FAMILIA) */
      '<button type="button" class="ep-wide-banner" data-action="open-medical-support">' +
        '<img class="ep-wide-bg" src="' + themedImg("assets/doctor-fullbleed-dark.jpg", "assets/doctor-fullbleed-light.jpg") + '" alt="" aria-hidden="true">' +
        '<div class="ep-wide-scrim" aria-hidden="true"></div>' +
        '<div class="ep-wide-inner">' +
          '<div class="ep-wide-copy">' +
            '<h2 class="ep-wide-title">' + (careMode === "team" ? "Acompanhamento médico" : "Ativar equipe 360°") + '</h2>' +
            '<p class="ep-wide-sub">' + (careMode === "team"
              ? 'Dr. Ricardo Mendes · Dra. Camila (Endócrino) · Rafael (Fisio) · Adesão ' + weekAdherence + '%'
              : 'Use livre no Modo Solo B2C ou conecte endocrinologista, cardiologista, nutri e fisioterapeuta') + '</p>' +
            '<div class="ep-wide-track"><span class="ep-wide-fill" style="width:' + weekAdherence + '%;"></span></div>' +
          '</div>' +
          '<span class="ep-wide-arrow" aria-hidden="true">' + ICONS.chevronRight + '</span>' +
        '</div>' +
      '</button>' +

      /* 5. PROXIMO PASSO E JORNADA ARCHITECTURAL CARD */
      '<section class="ep-next-step">' +
        '<div class="ep-next-kicker">PRÓXIMO PASSO E JORNADA</div>' +
        '<h2 class="ep-next-title">' + esc(nextStepTitle) + '</h2>' +
        '<p class="ep-next-desc">' + esc(buildPatientAiSummary()) + '</p>' +
        '<div class="ep-next-actions">' +
          '<button type="button" class="ep-next-pill" ' + nextStepActionAttr + '>' + esc(nextStepBtnLabel) + '</button>' +
          '<button type="button" class="ep-next-link" data-patient-page="visao360">CEO 360º (' + v360.pct + '%)</button>' +
          '<button type="button" class="ep-next-link" data-action="open-como-estou">Como estou agora?</button>' +
          '<button type="button" class="ep-next-link" data-action="open-monthly-report">Resumo 30d PDF</button>' +
        '</div>' +
      '</section>' +

      /* 6. CLEAN LOWER STRIP: MEDICATIONS/SUPPLEMENTS + HEALTH SUMMARY & MOOD */
      '<div class="cockpit-split-eq">' +
        '<section class="surface">' +
          '<div class="section-head"><div><h2 class="section-title">' + (p.usesMedications === false ? 'Suplementação diária' : 'Rotina de remédios e suplementos') + '</h2><span class="section-meta tabular">' + takenMeds + '/' + visibleMeds.length + ' confirmados hoje</span></div><button type="button" class="btn btn-subtle btn-sm" data-patient-page="remedios">Gerenciar</button></div>' +
          '<div class="grid-2" style="gap:4px 16px;">' +
            visibleMeds.map(function (m) { return '<div class="list-row" style="padding:6px 0;"><label class="check-row"><input type="checkbox" class="check-box" data-action="toggle-med" data-id="' + m.id + '" ' + (m.taken ? "checked" : "") + '><div><div class="' + (m.taken ? "is-done-text" : "") + '" style="font-weight:600;">' + esc(m.name) + '</div><div class="section-meta">' + esc(m.schedule) + '</div></div></label><span class="section-meta tabular">' + m.adherence30d + '%</span></div>'; }).join("") +
          '</div>' +
        '</section>' +
        '<section class="surface">' +
          '<div class="section-head"><h2 class="section-title">Exames e saúde em linguagem clara</h2><button type="button" class="btn btn-subtle btn-sm" data-patient-page="exames">Exames</button></div>' +
          '<div class="list-stack">' +
            '<div class="list-row"><div><strong>Coração e Pressão</strong><div class="section-meta">' + (mrpa.latest ? mrpa.latest.sys + 'x' + mrpa.latest.dia + ' mmHg validado · ' + mrpa.pct + '% no alvo' : 'Ritmo sinusal estável') + '</div></div><span class="status-cell status-ok">No alvo</span></div>' +
            '<div class="list-row"><div><strong>Metabolismo & Jejum</strong><div class="section-meta">HOMA-IR ' + idx.homaIr + ' · TG/HDL ' + idx.tgHdl + ' · Jejum ' + fLive.targetH + 'h</div></div><span class="status-cell status-ok">Ótimo</span></div>' +
            (outLabs.length
              ? '<div class="list-row"><div><strong>' + esc(outLabs[0].name) + ': ' + Data.evaluateBiomarker(outLabs[0]).current.value + ' ' + esc(outLabs[0].unit) + '</strong><div class="section-meta">Alvo médico: ' + esc(Data.formatRange(outLabs[0].doctorMin, outLabs[0].doctorMax, outLabs[0].unit)) + '</div></div>' +
                '<button type="button" class="btn btn-subtle btn-sm" data-action="open-medical-support">Avaliar</button></div>'
              : '') +
          '</div>' +
          '<div class="divider"></div>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;"><span class="section-meta" style="font-weight:600;">Humor hoje</span><span class="text-gold" style="font-size:12.5px;">' + moodLabels[p.wellbeing.todayMood] + '</span></div>' +
          '<div class="mood-scale">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" class="mood-btn ' + (p.wellbeing.todayMood === n ? "is-active" : "") + '" data-action="set-mood" data-mood="' + n + '">' + n + '/5</button>'; }).join("") + '</div>' +
        '</section>' +
      '</div>' +
      (window.EncorpeiLifestyle ? window.EncorpeiLifestyle.renderDailyFocusAndCircadian(s) : '')
    );
  }

  function openV360BodyModal() {
    var p = Data.state.patient;
    var lastA = p.bodyAssessments[p.bodyAssessments.length - 1] || { bodyFatPct: 18.4, skeletalMuscleKg: 39.6, waistCm: 88.0 };
    var html =
      '<form id="v360-body-form" style="display:flex;flex-direction:column;gap:11px;">' +
        '<p class="section-meta">Atualize seus dados corporais atuais para recalibrar seu Corpo 360° e suas metas diárias.</p>' +
        '<div class="grid-2">' +
          '<div class="field-group"><label class="field-label">Peso atual (kg)</label><input type="number" step="0.1" name="weight" class="input tabular" value="' + p.weightCurrentKg.toFixed(1) + '" required></div>' +
          '<div class="field-group"><label class="field-label">Meta de peso (kg)</label><input type="number" step="0.1" name="goal" class="input tabular" value="' + p.weightGoalKg.toFixed(1) + '" required></div>' +
        '</div>' +
        '<div class="grid-2">' +
          '<div class="field-group"><label class="field-label">% Gordura corporal</label><input type="number" step="0.1" name="fatPct" class="input tabular" value="' + lastA.bodyFatPct.toFixed(1) + '" required></div>' +
          '<div class="field-group"><label class="field-label">Massa magra (kg)</label><input type="number" step="0.1" name="muscleKg" class="input tabular" value="' + lastA.skeletalMuscleKg.toFixed(1) + '" required></div>' +
        '</div>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button>' +
          '<button type="submit" class="btn btn-primary">Salvar e preencher corpo</button>' +
        '</div>' +
      '</form>';
    openModal("Composição Corporal · Corpo 360°", html);
  }

  function animateHumanBody360() {
    var svgs = document.querySelectorAll(".v360-body-svg");
    if (!svgs.length) return;
    var curPct = Data.computeVision360Stats(Data.state).pct;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || lastV360Pct === null || lastV360Pct === curPct) {
      lastV360Pct = curPct;
      return;
    }
    var fromPct = lastV360Pct;
    lastV360Pct = curPct;
    var dur = 760;
    var startTs = performance.now();

    function step(now) {
      var t = Math.min(1, (now - startTs) / dur);
      var eased = 1 - Math.pow(1 - t, 3);
      var interpPct = fromPct + (curPct - fromPct) * eased;
      for (var i = 0; i < svgs.length; i++) {
        var svg = svgs[i];
        var bTop = Number(svg.getAttribute("data-body-top")) || 20;
        var bBot = Number(svg.getAttribute("data-body-bottom")) || 421;
        var bH = bBot - bTop;
        var hNow = (interpPct / 100) * bH;
        var yNow = bBot - hNow;
        var rect = svg.querySelector(".v360-level-rect");
        if (rect) {
          rect.setAttribute("y", yNow.toFixed(1));
          rect.setAttribute("height", hNow.toFixed(1));
        }
        var wave = svg.querySelector(".v360-wave-anchor");
        if (wave) wave.setAttribute("transform", "translate(0 " + yNow.toFixed(1) + ")");
        var tag = svg.querySelector(".v360-level-tag");
        if (tag) {
          var clampedY = Math.max(30, Math.min(406, yNow));
          tag.setAttribute("transform", "translate(0 " + clampedY.toFixed(1) + ")");
          var txt = tag.querySelector("text");
          if (txt) txt.textContent = (t >= 1 ? curPct : Math.round(interpPct)) + "%";
        }
      }
      if (t < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }

  function renderPatientVisao360() {
    var s = Data.state, p = s.patient;
    var v360 = Data.computeVision360Stats(s);
    var v = p.vision360;
    var totals = Data.computeNutritionTotals(s);
    var lastA = p.bodyAssessments[p.bodyAssessments.length - 1] || { bodyFatPct: 18.4, skeletalMuscleKg: 37.8, waistCm: 88.0 };
    var todayWorkout = p.workouts.days[p.workouts.selectedDayKey] || p.workouts.days.seg;
    var dayStats = Data.computeDayStats(todayWorkout);
    var outLabs = p.labs.biomarkers.filter(function (b) { return !Data.evaluateBiomarker(b).inDoctorRange; });
    var careMode = s.ui.patientCareMode || "team";
    var isLight = effectiveAppTheme() === "light";
    var startPct = lastV360Pct !== null ? lastV360Pct : v360.pct;

    var fLive360 = Data.computeFastingLive(p.fasting);
    var ph = p.physiotherapy || {};
    var tp = ph.treatmentPlan || { title: "Reabilitação articular", sessionsDone: 6, sessionsTotal: 12 };
    var homeEx360 = ph.homeExercises || [];
    var homeExDone360 = homeEx360.filter(function (ex) { return ex.doneToday; }).length;
    var hydroPct = Math.min(100, Math.round((p.hydration.currentMl / Math.max(1, p.hydration.goalMl)) * 100));
    var visibleMeds = p.usesMedications === false ? p.medsAndSupps.filter(function (m) { return m.kind === "suplemento"; }) : p.medsAndSupps;
    var takenMeds = visibleMeds.filter(function (m) { return m.taken; }).length;

    var cardDefs = [
      {
        id: "meta", layer: "01", zone: "Direção & Objetivo",
        title: "Meta principal definida",
        value: v360.goal.label,
        detail: v360.goal.desc,
        imgDark: "assets/app-hero-horizon-dark.jpg", imgLight: "assets/app-hero-horizon-light.jpg",
        page: null, editAction: "open-v360-body-modal"
      },
      {
        id: "composicao", layer: "02", zone: "Peso, Gordura & Músculo",
        title: "Composição corporal",
        value: p.weightCurrentKg.toFixed(1) + " kg · " + lastA.bodyFatPct.toFixed(1) + "% gord. · " + lastA.skeletalMuscleKg.toFixed(1) + " kg músculo",
        detail: "Meta: " + p.weightGoalKg.toFixed(1) + " kg · Cintura " + lastA.waistCm.toFixed(1) + " cm · Mapa muscular DEXA.",
        imgDark: "assets/hero-runner-diagonal.jpg", imgLight: "assets/hero-runner-diagonal-light.jpg",
        page: "corpo", editAction: "open-v360-body-modal"
      },
      {
        id: "nutricao", layer: "03", zone: "Calorias & Foto IA",
        title: "Nutrição e calorias do dia",
        value: Math.round(totals.kcal) + " / " + p.nutrition.targets.kcal + " kcal · " + Math.round(totals.protein) + "g proteína",
        detail: "Café, almoço, lanche e jantar lidos por foto IA + gráfico diário de 7 dias.",
        imgDark: "assets/meal-salmon-dark.jpg", imgLight: "assets/meal-salmon.jpg",
        page: "nutricao"
      },
      {
        id: "hidratacao", layer: "04", zone: "Água & Eletrólitos",
        title: "Hidratação diária",
        value: p.hydration.currentMl.toLocaleString("pt-BR") + " / " + p.hydration.goalMl.toLocaleString("pt-BR") + " ml (" + hydroPct + "%)",
        detail: "Hidratação calibrada ao peso corporal, treino e janela de jejum.",
        imgDark: "assets/app-hydration-dark.jpg", imgLight: "assets/app-hydration-light.jpg",
        page: null, quickWater: true
      },
      {
        id: "treino", layer: "05", zone: "Força & Academia",
        title: "Treino e volume muscular",
        value: (todayWorkout.splitCode || "Treino A") + " · " + dayStats.doneSets + "/" + dayStats.totalSets + " séries hoje",
        detail: "ACWR " + p.performance.acwr + " · Progressão de cargas sincronizada com a fisioterapia.",
        imgDark: "assets/hero-gym.jpg", imgLight: "assets/hero-gym-light.jpg",
        page: "treinos"
      },
      {
        id: "fisioterapia", layer: "06", zone: "Tratamento & Vídeos",
        title: "Fisioterapia e foco articular",
        value: tp.sessionsDone + "/" + tp.sessionsTotal + " sessões · " + homeExDone360 + "/" + homeEx360.length + " exercícios · " + (v360.activePains.length ? v360.activePains.map(function (z) { return z.short; }).join(" + ") : "Sem dores"),
        detail: tp.title + " · Vídeos demonstrativos e acompanhamento remoto.",
        imgDark: "assets/app-physio-dark.jpg", imgLight: "assets/app-physio-light.jpg",
        page: "fisioterapia"
      },
      {
        id: "jejum", layer: "07", zone: "Endócrino & Autofagia",
        title: "Jejum e fases metabólicas",
        value: fLive360.elapsedShort + " / " + fLive360.targetH + "h · " + fLive360.phase.shortTitle,
        detail: "Cronômetro 16h/24h/36h/48h mostrando ao vivo o que acontece no seu corpo.",
        imgDark: "assets/app-fasting-dark.jpg", imgLight: "assets/app-fasting-light.jpg",
        page: "jejum"
      },
      {
        id: "exames", layer: "08", zone: "Laudos PDF & Leitura IA",
        title: "Exames e biomarcadores",
        value: (p.labs.uploadedFiles || []).length + " laudos · " + (outLabs.length ? outLabs.length + " fora do alvo médico" : "Todos no alvo"),
        detail: "Upload e download de exames com leitura inteligente em linguagem clara.",
        imgDark: "assets/doctor-fullbleed-dark.jpg", imgLight: "assets/doctor-fullbleed-light.jpg",
        page: "exames"
      },
      {
        id: "remedios", layer: "09", zone: "Medicação & Suplem.",
        title: "Remédios e suplementação",
        value: (p.usesMedications === false ? "Só suplementação · " : "Remédios + Suplem. · ") + takenMeds + "/" + visibleMeds.length + " hoje",
        detail: "Controle flexível para quem usa ou não remédios contínuos.",
        imgDark: "assets/app-supplements-dark.jpg", imgLight: "assets/app-supplements-light.jpg",
        page: "remedios"
      },
      {
        id: "biometria", layer: "10", zone: "Sono, HRV & Equipe LGPD",
        title: "Pulseira, sono e equipe clínica",
        value: "FC " + p.wearable.restingHr + " bpm · HRV " + p.wearable.hrvMs + " ms · Sono " + p.wearable.sleepHours,
        detail: (careMode === "team" ? p.careTeam.length + " especialistas conectados com consentimento LGPD." : "Modo Solo B2C ativo · conecte um médico quando quiser."),
        imgDark: "assets/pulseira-fullbleed-dark.jpg", imgLight: "assets/pulseira-fullbleed-light.jpg",
        page: "pulseira"
      }
    ];

    var painBannerHtml = v360.activePains.length
      ? '<div class="v360-pain-box">' +
          '<div class="v360-eva-head"><span>Intensidade da dor (EVA)</span><strong class="tabular">' + (v.painEva || 0) + '/10</strong></div>' +
          '<input type="range" id="v360-pain-eva" min="0" max="10" value="' + (v.painEva || 0) + '" class="v360-eva-slider" aria-label="Intensidade da dor articular de 0 a 10">' +
          '<div class="v360-pain-notes">' +
            v360.activePains.map(function (z) {
              return '<div class="v360-pain-note"><strong>' + esc(z.label) + ':</strong> ' + esc(z.guidance) + '</div>';
            }).join("") +
          '</div>' +
        '</div>'
      : '<p class="v360-hint-muted">Nenhuma dor articular ativa. Toque em um foco acima ou direto no ombro, quadril ou joelho do corpo ao lado se quiser proteção fisioterapêutica.</p>';

    return (
      renderWlPatientStripHtml() +
      /* HEADER */
      '<div class="v360-head">' +
        '<div>' +
          '<div class="v360-kicker">PAINEL DO CEO DA SUA VIDA · 10 PILARES</div>' +
          '<h1 class="v360-title">CEO <span class="saude-grad">360º</span></h1>' +
          '<p class="v360-lead">O centro de comando completo do seu corpo: preencha cada um dos 10 pilares (+10% cada) para elevar sua silhueta e liderar sua longevidade.</p>' +
        '</div>' +
        '<div class="v360-head-actions">' +
          '<button type="button" class="btn btn-subtle btn-sm" data-action="v360-reset-fill" title="Zerar preenchimento para ver o corpo subir do 0%">Testar do 0%</button>' +
          (v360.nextPending
            ? '<button type="button" class="btn btn-primary btn-sm" data-action="v360-fill-next">Preencher próximo (+10%) ↑</button>'
            : '<span class="status-cell status-ok">CEO 360º · 100% completo ✓</span>') +
        '</div>' +
      '</div>' +

      /* EXECUTIVE KPI STRIP */
      '<div class="ceo-kpi-strip">' +
        '<button type="button" class="ceo-kpi-tile" data-patient-page="nutricao"><span>Calorias hoje</span><strong class="tabular text-gold">' + Math.round(totals.kcal) + ' / ' + p.nutrition.targets.kcal + '</strong></button>' +
        '<button type="button" class="ceo-kpi-tile" data-patient-page="corpo"><span>Peso · Músculo</span><strong class="tabular">' + p.weightCurrentKg.toFixed(1) + ' kg · ' + lastA.skeletalMuscleKg.toFixed(1) + ' kg</strong></button>' +
        '<button type="button" class="ceo-kpi-tile" data-action="add-water" data-ml="250"><span>Água (+250ml)</span><strong class="tabular">' + p.hydration.currentMl.toLocaleString("pt-BR") + ' ml</strong></button>' +
        '<button type="button" class="ceo-kpi-tile" data-patient-page="jejum"><span>Jejum · Fase</span><strong class="tabular delta-up">' + fLive360.elapsedShort + ' · ' + esc(fLive360.phase.shortTitle) + '</strong></button>' +
        '<button type="button" class="ceo-kpi-tile" data-patient-page="fisioterapia"><span>Tratamento Fisio</span><strong class="tabular">' + tp.sessionsDone + '/' + tp.sessionsTotal + ' sess. · ' + homeExDone360 + '/' + homeEx360.length + ' ex.</strong></button>' +
      '</div>' +

      /* HERO SPLIT: TRANSLUCENT RISING HUMAN BODY + GOALS & REHAB CONTROLS */
      '<div class="v360-stage">' +
        /* LEFT: HUMAN BODY SCULPTURE */
        '<section class="v360-body-card">' +
          '<div class="v360-body-top">' +
            '<div class="v360-body-status">' +
              '<span class="v360-pct-pill tabular">' + v360.pct + '% completo</span>' +
              '<span class="v360-goal-chip">' + esc(v360.goal.badge) + '</span>' +
            '</div>' +
            '<div class="segmented" role="group" aria-label="Modelo anatômico">' +
              '<button type="button" class="segmented-btn ' + (v.bodyModel !== "feminino" ? "is-active" : "") + '" data-action="set-v360-model" data-value="masculino">Masculino</button>' +
              '<button type="button" class="segmented-btn ' + (v.bodyModel === "feminino" ? "is-active" : "") + '" data-action="set-v360-model" data-value="feminino">Feminino</button>' +
            '</div>' +
          '</div>' +

          '<div class="v360-body-canvas">' +
            Charts.renderHumanBody360({
              pct: v360.pct,
              startPct: startPct,
              bodyModel: v.bodyModel,
              primaryGoal: v.primaryGoal,
              painZones: v.painZones || [],
              isLight: isLight
            }) +
          '</div>' +

          '<p class="v360-body-tip">Área transparente = ainda não preenchida · Toque em <strong>Ombro</strong>, <strong>Quadril</strong> ou <strong>Joelho</strong> no corpo para marcar dor</p>' +

          '<div class="v360-comp-strip">' +
            '<div class="v360-comp-cell"><span>Peso</span><strong class="tabular">' + p.weightCurrentKg.toFixed(1) + ' kg</strong></div>' +
            '<div class="v360-comp-cell"><span>Meta</span><strong class="tabular text-gold">' + p.weightGoalKg.toFixed(1) + ' kg</strong></div>' +
            '<div class="v360-comp-cell"><span>Músculo</span><strong class="tabular delta-up">' + lastA.skeletalMuscleKg.toFixed(1) + ' kg</strong></div>' +
            '<div class="v360-comp-cell"><span>Gordura</span><strong class="tabular">' + lastA.bodyFatPct.toFixed(1) + '%</strong></div>' +
          '</div>' +
          '<button type="button" class="btn btn-secondary btn-sm" style="width:100%;" data-action="open-v360-body-modal">Atualizar peso, meta e composição</button>' +
        '</section>' +

        /* RIGHT: GOALS, PHYSIOTHERAPY / JOINT PAIN & LEVEL PROGRESS */
        '<div class="v360-controls-col">' +
          '<section class="surface v360-panel">' +
            '<div class="section-head" style="margin-bottom:8px;">' +
              '<div><h2 class="section-title">1. Qual é a sua meta agora?</h2><span class="section-meta">Ajusta calorias, proteína, treino e leitura do CEO 360º</span></div>' +
            '</div>' +
            '<div class="v360-pill-grid">' +
              Data.VISION360_GOALS.map(function (g) {
                var act = v.primaryGoal === g.id;
                return '<button type="button" class="v360-choice-pill ' + (act ? "is-active" : "") + '" data-action="set-v360-goal" data-value="' + g.id + '">' + esc(g.label) + '</button>';
              }).join("") +
            '</div>' +
            '<div class="v360-goal-summary">' +
              '<strong>' + esc(v360.goal.label) + ':</strong> ' + esc(v360.goal.desc) + ' Proteína alvo recomendada: <strong class="tabular">' + v360.goal.proteinPerKg.toFixed(1) + ' g/kg</strong>.' +
            '</div>' +
          '</section>' +

          '<section class="surface v360-panel">' +
            '<div class="section-head" style="margin-bottom:8px;">' +
              '<div><h2 class="section-title">2. Fisioterapia, tratamento e foco de dor</h2><span class="section-meta">Marque onde precisa de cuidado ou toque direto no corpo</span></div>' +
              '<button type="button" class="btn btn-subtle btn-sm" data-patient-page="fisioterapia">Abrir tratamento</button>' +
            '</div>' +
            '<div class="v360-pill-grid">' +
              Data.VISION360_PAIN_ZONES.map(function (z) {
                var act = (v.painZones || []).indexOf(z.id) !== -1;
                return '<button type="button" class="v360-choice-pill is-pain ' + (act ? "is-active" : "") + '" data-action="toggle-v360-pain" data-zone="' + z.id + '">' + esc(z.label) + '</button>';
              }).join("") +
              '<button type="button" class="v360-choice-pill ' + (!(v.painZones || []).length ? "is-active" : "") + '" data-action="toggle-v360-pain" data-zone="none">Sem dores</button>' +
            '</div>' +
            painBannerHtml +
          '</section>' +

          '<section class="ep-next-step v360-progress-card">' +
            '<div class="ep-next-kicker">ÍNDICE DE COMANDO · CEO 360º</div>' +
            '<div class="v360-prog-row">' +
              '<h2 class="ep-next-title">' + v360.completed + ' de ' + v360.total + ' pilares preenchidos</h2>' +
              '<strong class="v360-prog-pct tabular">' + v360.pct + '%</strong>' +
            '</div>' +
            '<div class="ep-wide-track" style="height:8px;"><span class="ep-wide-fill" style="width:' + v360.pct + '%;"></span></div>' +
            '<p class="ep-next-desc">' +
              (v360.nextPending
                ? 'Cada um dos 10 pilares essenciais abaixo soma +10% e eleva o preenchimento do seu corpo humano em tempo real.'
                : 'CEO 360º 100% completo! Todos os 10 pilares da sua saúde estão preenchidos e sincronizados com sua equipe clínica.') +
            '</p>' +
            '<div class="ep-next-actions">' +
              (v360.nextPending
                ? '<button type="button" class="ep-next-pill" data-action="v360-fill-next">Subir próximo pilar (+10%) ↑</button>'
                : '<button type="button" class="ep-next-pill" data-action="open-monthly-report">Gerar Dossiê CEO 360º PDF →</button>') +
              '<button type="button" class="ep-next-link" data-action="open-medical-support">Compartilhar com médico</button>' +
            '</div>' +
          '</section>' +
        '</div>' +
      '</div>' +

      /* 10 ESSENTIAL CEO 360 PHOTOGRAPHIC CARDS */
      '<section class="v360-layers-section">' +
        '<div class="section-head">' +
          '<div><h2 class="section-title">Os 10 Pilares do CEO 360º</h2><span class="section-meta">Revisados para cobrir 100% do seu corpo · cada pilar concluído soma +10%</span></div>' +
        '</div>' +
        '<div class="v360-cards-grid">' +
          cardDefs.map(function (c) {
            var done = !!v.cards[c.id];
            return (
              '<article class="v360-layer-card has-photo ' + (done ? "is-filled" : "is-pending") + '">' +
                '<img class="v360-layer-bg" src="' + themedImg(c.imgDark, c.imgLight) + '" alt="" aria-hidden="true">' +
                '<div class="v360-layer-scrim" aria-hidden="true"></div>' +
                '<div class="v360-layer-body">' +
                  '<div class="v360-layer-top">' +
                    '<span class="v360-layer-num tabular">Pilar ' + c.layer + ' · ' + esc(c.zone) + '</span>' +
                    '<span class="status-cell ' + (done ? "status-ok" : "status-warn") + '">' + (done ? "Preenchido ✓" : "Pendente · +10%") + '</span>' +
                  '</div>' +
                  '<h3 class="v360-layer-title">' + esc(c.title) + '</h3>' +
                  '<div class="v360-layer-val">' + esc(c.value) + '</div>' +
                  '<p class="v360-layer-desc">' + esc(c.detail) + '</p>' +
                  '<div class="v360-layer-actions">' +
                    (done
                      ? '<button type="button" class="btn btn-subtle btn-sm" data-action="v360-fill-card" data-card="' + c.id + '">Desmarcar</button>'
                      : '<button type="button" class="btn btn-primary btn-sm" data-action="v360-fill-card" data-card="' + c.id + '">Preencher e subir corpo ↑</button>') +
                    (c.quickWater
                      ? '<button type="button" class="btn btn-secondary btn-sm" data-action="add-water" data-ml="250">+250 ml agora</button>'
                      : (c.editAction
                        ? '<button type="button" class="btn btn-secondary btn-sm" data-action="' + c.editAction + '">Editar dados</button>'
                        : (c.page ? '<button type="button" class="btn btn-secondary btn-sm" data-patient-page="' + c.page + '">Abrir módulo →</button>' : ''))) +
                  '</div>' +
                '</div>' +
              '</article>'
            );
          }).join("") +
        '</div>' +
      '</section>' +
      (window.EncorpeiClinical ? window.EncorpeiClinical.renderBodySystemScores(s) : '') +
      (window.EncorpeiLifestyle ? (window.EncorpeiLifestyle.renderHabitCorrelations(s) + window.EncorpeiLifestyle.renderWomensHealthCard(s)) : '')
    );
  }

  function openFastingDoctorModal() {
    var p = Data.state.patient, f = p.fasting;
    var html =
      '<form id="fasting-doctor-form" style="display:flex;flex-direction:column;gap:11px;">' +
        '<p class="section-meta">Solicite acompanhamento de um <strong>Endocrinologista</strong> dentro da plataforma Encorpei Saúde para protocolos de jejum de 24h, 36h ou 48h com segurança clínica.</p>' +
        '<div class="grid-2">' +
          '<div class="field-group"><label class="field-label">Protocolo desejado</label><select name="protocol" class="select">' +
            '<option value="24" ' + (f.protocolHours === 24 ? "selected" : "") + '>Jejum 24 horas (Autofagia Inicial)</option>' +
            '<option value="36" ' + (f.protocolHours === 36 ? "selected" : "") + '>Jejum 36 horas (Reset Insulínico)</option>' +
            '<option value="48" ' + (f.protocolHours === 48 ? "selected" : "") + '>Jejum 48 horas (Prolongado · Supervisão)</option>' +
          '</select></div>' +
          '<div class="field-group"><label class="field-label">Usa GLP-1 ou medicação glicêmica?</label><select name="meds" class="select">' +
            '<option value="Sim · Semaglutida 0,5 mg">Sim · Semaglutida 0,5 mg</option>' +
            '<option value="Sim · Metformina / Outro hipoglicemiante">Sim · Metformina / Hipoglicemiante</option>' +
            '<option value="Não uso medicações glicêmicas">Não uso medicações glicêmicas</option>' +
          '</select></div>' +
        '</div>' +
        '<div class="field-group"><label class="field-label">Objetivo e observações para o Endocrinologista</label><textarea name="note" class="textarea" rows="3" placeholder="Ex: quero reduzir HOMA-IR e gordura visceral com acompanhamento seguro de eletrólitos e realimentação..."></textarea></div>' +
        '<div class="surface-tint" style="font-size:12.5px;"><strong>Segurança Clínica:</strong> Seus exames (HOMA-IR, glicemia, HbA1c), peso, composição corporal e medicações em uso serão compartilhados apenas com o endocrinologista autorizado (LGPD).</div>' +
        '<div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Solicitar acompanhamento médico</button></div>' +
      '</form>';
    openModal("Acompanhamento Médico do Jejum · Endocrinologia", html);
  }

  function renderPatientJejum() {
    var s = Data.state, p = s.patient, f = p.fasting, live = Data.computeFastingLive(f);
    var idx = Data.computeClinicalIndices(p);
    var isLight = effectiveAppTheme() === "light";
    var r = 64, circ = 2 * Math.PI * r, dashOff = circ * (1 - live.pct / 100);
    var supStatus = f.medicalSupportStatus || "disponivel";
    var supBadge = supStatus === "ativo"
      ? '<span class="status-cell status-ok">Supervisão Endócrino ativa ✓</span>'
      : (supStatus === "solicitado"
        ? '<span class="status-cell status-info">Acompanhamento solicitado ✓</span>'
        : '<span class="status-cell status-warn">Acompanhamento disponível</span>');
    var timerStateLbl = live.active ? (live.paused ? "Pausado" : "Rodando ao vivo") : "Zerado";
    var timerStateCls = live.active ? (live.paused ? "status-warn" : "status-ok") : "status-neutral";
    var jumpHours = [0, 6, 12, 16, 20, 24, 36, 48];

    return (
      renderModulePhotoHero({
        imgDark: "assets/app-fasting-dark.jpg",
        imgLight: "assets/app-fasting-light.jpg",
        kicker: "ENDOCRINOLOGIA & METABOLISMO VIVO",
        title: "Jejum & Endócrino",
        subtitle: "Cronômetro Start/Pausa/Zerar em tempo real (16h · 24h · 36h · 48h) mostrando o que acontece no seu corpo em cada hora.",
        actionsHtml: '<button type="button" class="btn btn-primary btn-sm" data-action="open-fasting-doctor">Pedir acompanhamento médico</button>'
      }) +

      /* LIVE DYNAMIC BODY-NOW VISUAL STAGE (PHOTO + METABOLIC PULSE FOR CURRENT PHASE!) */
      '<section class="fasting-body-now">' +
        '<img class="fasting-body-bg" src="' + themedImg(live.phase.imgDark, live.phase.imgLight) + '" alt="" aria-hidden="true">' +
        '<div class="fasting-body-scrim" aria-hidden="true"></div>' +
        '<div class="fasting-body-inner">' +
          '<div class="fasting-body-copy">' +
            '<div class="fasting-phase-kicker"><span class="app2-live-dot" aria-hidden="true"></span><span>O QUE ESTÁ ACONTECENDO NO SEU CORPO AGORA · ' + esc(live.phase.badge) + '</span></div>' +
            '<h2 class="fasting-body-title">' + esc(live.phase.title) + '</h2>' +
            '<p class="fasting-body-desc">' + esc(live.phase.bodyHappening) + '</p>' +
            (live.nextPhase
              ? '<div class="fasting-next-chip">Próxima fase em ~<strong>' + live.hoursToNextPhase.toFixed(1).replace(".", ",") + 'h</strong>: ' + esc(live.nextPhase.shortTitle) + ' (' + esc(live.nextPhase.badge) + ')</div>'
              : '<div class="fasting-next-chip">Fase máxima de jejum prolongado atingida · Supervisão endocrinológica obrigatória</div>') +
          '</div>' +
          '<div class="fasting-body-meters">' +
            Charts.renderFastingMetabolicPulse(live.phase, live.elapsedH, isLight) +
          '</div>' +
        '</div>' +
      '</section>' +

      /* PROTOCOL SELECTOR + STOPWATCH (START / PAUSE / RESET / SCRUBBER) + ENDOCRINOLOGY CARE */
      '<div class="split-main">' +
        '<section class="surface ep-photo-card">' +
          '<img class="ep-card-bg" src="' + themedImg("assets/app-fasting-dark.jpg", "assets/app-fasting-light.jpg") + '" alt="" aria-hidden="true">' +
          '<div class="ep-card-scrim" aria-hidden="true"></div>' +
          '<div class="ep-card-body">' +
            '<div class="section-head" style="margin-bottom:10px;">' +
              '<div><h2 class="section-title">Cronômetro de jejum</h2><span class="section-meta">Escolha a meta (16h, 24h, 36h ou 48h) e controle o relógio</span></div>' +
              '<span class="status-cell ' + timerStateCls + '">' + timerStateLbl + '</span>' +
            '</div>' +

            '<div class="v360-pill-grid" style="margin-bottom:14px;">' +
              Data.FASTING_PROTOCOLS.map(function (pr) {
                var act = f.protocolHours === pr.hours;
                return '<button type="button" class="v360-choice-pill ' + (act ? "is-active" : "") + '" data-action="set-fasting-protocol" data-hours="' + pr.hours + '">' + esc(pr.code) + (pr.requiresDoctor ? ' · Médico' : '') + '</button>';
              }).join("") +
            '</div>' +

            '<div class="fasting-clock-stage">' +
              '<div class="fasting-ring-wrap">' +
                '<svg width="154" height="154" viewBox="0 0 154 154" role="img" aria-label="Progresso do jejum ' + live.pct + '%">' +
                  '<defs><linearGradient id="fastGrad" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#3F7EA6"/><stop offset="55%" stop-color="#E6C478"/><stop offset="100%" stop-color="#FAF0CF"/></linearGradient></defs>' +
                  '<circle cx="77" cy="77" r="' + r + '" fill="none" stroke="currentColor" stroke-opacity="0.12" stroke-width="10"/>' +
                  '<circle cx="77" cy="77" r="' + r + '" fill="none" stroke="url(#fastGrad)" stroke-width="10" stroke-linecap="round" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + dashOff.toFixed(1) + '" transform="rotate(-90 77 77)"/>' +
                '</svg>' +
                '<div class="fasting-ring-center">' +
                  '<span class="fasting-ring-lbl">Meta ' + live.targetH + 'h</span>' +
                  '<strong id="live-fasting-clock" class="fasting-ring-val tabular">' + live.elapsedText + '</strong>' +
                  '<span id="live-fasting-sub" class="fasting-ring-sub tabular">' + live.pct + '% · ' + live.remainingText + '</span>' +
                '</div>' +
              '</div>' +
              '<div class="fasting-clock-meta">' +
                '<div class="v360-kicker">CONTROLES DO CRONÔMETRO</div>' +
                '<p class="section-meta" style="margin:4px 0 10px;line-height:1.45;">Dê Start, pause ou zere o relógio a qualquer momento, ou clique nas horas abaixo para explorar o que acontece com o corpo em cada fase.</p>' +
                '<div style="display:flex;gap:7px;flex-wrap:wrap;">' +
                  (!live.active || live.paused
                    ? '<button type="button" class="btn btn-primary btn-sm" data-action="fasting-start">' + (live.paused ? "▶ Retomar" : "▶ Iniciar (Start)") + '</button>'
                    : '<button type="button" class="btn btn-secondary btn-sm" data-action="fasting-pause">❚❚ Pausar</button>') +
                  '<button type="button" class="btn btn-subtle btn-sm" data-action="fasting-reset">↺ Zerar (00:00)</button>' +
                  (live.elapsedMs > 0 ? '<button type="button" class="btn btn-secondary btn-sm" data-action="fasting-finish">Encerrar e salvar</button>' : '') +
                '</div>' +
                (live.protocol.requiresDoctor
                  ? '<div class="fasting-alert-pill">Atenção Endocrinologia: jejuns de <strong>' + live.targetH + 'h</strong> exigem acompanhamento médico, eletrólitos e atenção a GLP-1/medicações.</div>'
                  : '') +
              '</div>' +
            '</div>' +

            '<div class="divider"></div>' +
            '<div class="section-meta" style="margin-bottom:6px;font-weight:600;">Explorar fases no relógio (toque em qualquer hora para ver o corpo reagir):</div>' +
            '<div class="fasting-scrubber">' +
              jumpHours.map(function (hVal) {
                var isNear = Math.abs(live.elapsedH - hVal) < 2;
                return '<button type="button" class="fasting-scrub-btn ' + (isNear ? "is-active" : "") + '" data-action="fasting-jump-hours" data-hours="' + hVal + '">' + hVal + 'h</button>';
              }).join("") +
            '</div>' +
          '</div>' +
        '</section>' +

        '<div style="display:flex;flex-direction:column;gap:12px;">' +
          '<section class="surface">' +
            '<div class="section-head"><div><h2 class="section-title">Acompanhamento Médico do Jejum</h2><span class="section-meta">' + esc(f.medicalDoctor) + ' · HOMA-IR ' + idx.homaIr + '</span></div>' + supBadge + '</div>' +
            '<p class="section-meta" style="margin-bottom:10px;line-height:1.48;">' + esc(f.medicalNote) + '</p>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
              '<button type="button" class="btn btn-primary btn-sm" data-action="open-fasting-doctor">' + (supStatus === "disponivel" ? "Pedir acompanhamento do jejum" : "Atualizar pedido ao Endócrino") + '</button>' +
              '<button type="button" class="btn btn-subtle btn-sm" data-patient-page="exames">Ver glicemia e HOMA-IR</button>' +
            '</div>' +
          '</section>' +

          '<section class="surface">' +
            '<div class="section-head"><h2 class="section-title">Eletrólitos e hidratação no jejum</h2><span class="section-meta">Evita tontura e câimbras</span></div>' +
            '<div class="list-stack">' +
              (f.electrolytes || []).map(function (el) {
                return '<div class="list-row" style="padding:6px 0;"><label class="check-row"><input type="checkbox" class="check-box" data-action="toggle-fasting-el" data-id="' + el.id + '" ' + (el.done ? "checked" : "") + '><span class="' + (el.done ? "is-done-text" : "") + '" style="font-weight:600;font-size:13px;">' + esc(el.label) + '</span></label></div>';
              }).join("") +
            '</div>' +
          '</section>' +
        '</div>' +
      '</div>' +

      /* 6-PHASE INTERACTIVE VISUAL TIMELINE (CLICKABLE TO PREVIEW EACH PHASE!) */
      '<section class="surface">' +
        '<div class="section-head"><h2 class="section-title">Todas as 6 fases do jejum (0h a 48h)</h2><span class="section-meta">Toque em qualquer fase para ver a foto e os indicadores metabólicos</span></div>' +
        '<div class="fasting-phases-grid is-6">' +
          Data.FASTING_PHASES.map(function (ph) {
            var reached = live.elapsedH >= ph.minH;
            var isCur = live.phase.id === ph.id;
            return '<button type="button" class="fasting-phase-tile ' + (isCur ? "is-current" : (reached ? "is-reached" : "")) + '" data-action="fasting-jump-hours" data-hours="' + ph.minH + '">' +
              '<div class="fasting-phase-top"><strong>' + esc(ph.badge) + '</strong>' + (isCur ? '<span class="status-cell status-ok">Agora</span>' : '') + '</div>' +
              '<div style="font-weight:700;font-size:0.84rem;color:var(--text-primary);margin-top:4px;">' + esc(ph.shortTitle) + '</div>' +
              '<p class="section-meta" style="margin-top:3px;line-height:1.38;">' + esc(ph.desc) + '</p>' +
            '</button>';
          }).join("") +
        '</div>' +
      '</section>' +

      /* SCIENTIFIC BASE: IMPORTANCE, RISKS & SAFE REFEEDING */
      '<div class="grid-3">' +
        '<section class="surface">' +
          '<div class="section-head"><h2 class="section-title">Importância (Endocrinologia)</h2><span class="status-cell status-ok">Benefícios</span></div>' +
          '<div class="list-stack">' + Data.FASTING_SCIENCE.benefits.map(function (b) { return '<div class="list-row" style="font-size:13px;line-height:1.45;">' + esc(b) + '</div>'; }).join("") + '</div>' +
        '</section>' +
        '<section class="surface" style="border-color:rgba(240,108,108,0.34);">' +
          '<div class="section-head"><h2 class="section-title">Riscos e quando parar</h2><span class="status-cell status-alert">Segurança</span></div>' +
          '<div class="list-stack">' + Data.FASTING_SCIENCE.risks.map(function (rk) { return '<div class="list-row" style="font-size:13px;line-height:1.45;">' + esc(rk) + '</div>'; }).join("") + '</div>' +
        '</section>' +
        '<section class="surface">' +
          '<div class="section-head"><h2 class="section-title">Realimentação segura e histórico</h2><span class="status-cell status-info">Quebra</span></div>' +
          '<div class="list-stack">' + Data.FASTING_SCIENCE.refeeding.map(function (rf) { return '<div class="list-row" style="font-size:13px;line-height:1.45;">' + esc(rf) + '</div>'; }).join("") + '</div>' +
          '<div class="divider"></div>' +
          '<div class="section-meta" style="font-weight:700;margin-bottom:6px;">Últimos jejuns registrados</div>' +
          '<div class="list-stack">' + (f.history || []).slice(0, 3).map(function (h) { return '<div class="list-row" style="padding:5px 0;font-size:12.5px;"><div><strong>' + esc(h.protocol) + '</strong> · ' + esc(h.date) + '<div class="section-meta">' + esc(h.feeling) + '</div></div><span class="status-cell ' + (h.supervised ? "status-ok" : "status-neutral") + '">' + (h.supervised ? "Médico" : "Livre") + '</span></div>'; }).join("") + '</div>' +
        '</section>' +
      '</div>'
    );
  }

  function safeEmbedVideoHtml(rawUrl) {
    var url = String(rawUrl || "").trim();
    if (!url || !/^https:\/\//i.test(url)) return "";
    var ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,15})/);
    if (ytMatch) {
      return '<div class="physio-iframe-wrap"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(ytMatch[1]) + '" title="Vídeo demonstrativo de fisioterapia" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
    }
    if (/\.(mp4|webm|ogg)(\?|$)/i.test(url)) {
      return '<video class="physio-video-el" controls playsinline src="' + esc(url) + '"></video>';
    }
    return '<div class="surface-tint" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;"><span>Vídeo externo anexado pelo profissional</span><a class="btn btn-secondary btn-sm" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">Abrir vídeo ↗</a></div>';
  }

  function openPhysioTreatmentModal() {
    var p = Data.state.patient, ph = p.physiotherapy;
    var tp = ph.treatmentPlan || { title: "", diagnosis: "", phase: "Fase 2 · Mobilidade e Fortalecimento Progressivo", modality: "Híbrido (Clínica + Exercícios em Casa)", sessionsDone: 6, sessionsTotal: 12, nextSession: "", techniques: [], patientNote: "" };
    var html =
      '<form id="physio-treatment-form" style="display:flex;flex-direction:column;gap:10px;">' +
        '<p class="section-meta">Informe ou atualize o plano de tratamento fisioterapêutico (visível e sincronizado entre Paciente e Profissional).</p>' +
        '<div class="field-group"><label class="field-label">Nome do tratamento / protocolo</label><input type="text" name="title" class="input" value="' + esc(tp.title) + '" required></div>' +
        '<div class="field-group"><label class="field-label">Diagnóstico, lesão ou objetivo clínico</label><input type="text" name="diagnosis" class="input" value="' + esc(tp.diagnosis) + '" required></div>' +
        '<div class="grid-2">' +
          '<div class="field-group"><label class="field-label">Fase do tratamento</label><select name="phase" class="select">' +
            ["Fase 1 · Controle de dor e inflamação", "Fase 2 · Mobilidade e Fortalecimento Progressivo", "Fase 3 · Estabilização e Carga Funcional", "Fase 4 · Retorno ao Esporte e Alta"].map(function (opt) {
              return '<option value="' + esc(opt) + '" ' + (tp.phase === opt ? "selected" : "") + '>' + esc(opt) + '</option>';
            }).join("") +
          '</select></div>' +
          '<div class="field-group"><label class="field-label">Modalidade</label><select name="modality" class="select">' +
            ["Híbrido (Clínica + Exercícios em Casa)", "Presencial na Clínica", "Acompanhamento Remoto (Casa)"].map(function (opt) {
              return '<option value="' + esc(opt) + '" ' + (tp.modality === opt ? "selected" : "") + '>' + esc(opt) + '</option>';
            }).join("") +
          '</select></div>' +
        '</div>' +
        '<div class="grid-3">' +
          '<div class="field-group"><label class="field-label">Sessões feitas</label><input type="number" min="0" max="100" name="sessionsDone" class="input tabular" value="' + (tp.sessionsDone || 0) + '"></div>' +
          '<div class="field-group"><label class="field-label">Total previsto</label><input type="number" min="1" max="100" name="sessionsTotal" class="input tabular" value="' + (tp.sessionsTotal || 12) + '"></div>' +
          '<div class="field-group"><label class="field-label">Próxima sessão</label><input type="text" name="nextSession" class="input" value="' + esc(tp.nextSession || "") + '"></div>' +
        '</div>' +
        '<div class="field-group"><label class="field-label">Técnicas aplicadas (separadas por vírgula)</label><input type="text" name="techniques" class="input" value="' + esc((tp.techniques || []).join(", ")) + '"></div>' +
        '<div class="field-group"><label class="field-label">Evolução / relato do paciente ou conduta</label><textarea name="patientNote" class="textarea" rows="2">' + esc(tp.patientNote || "") + '</textarea></div>' +
        '<div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Salvar plano de tratamento</button></div>' +
      '</form>';
    openModal("Plano de Tratamento · Fisioterapia", html);
  }

  function openPhysioVideoModal(exId) {
    var p = Data.state.patient;
    var ex = ((p.physiotherapy && p.physiotherapy.homeExercises) || []).find(function (x) { return x.id === exId; });
    if (!ex) return;
    var isLight = effectiveAppTheme() === "light";
    var embedHtml = safeEmbedVideoHtml(ex.videoUrl);
    var steps = (ex.howToSteps && ex.howToSteps.length) ? ex.howToSteps : [ex.cue];
    var html =
      '<div class="physio-video-stage">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
          '<span class="status-cell status-info">' + esc(ex.category || "Reabilitação") + ' · ' + esc(ex.jointLabel) + '</span>' +
          '<span class="section-meta tabular">' + esc(ex.sets) + ' · ' + esc(ex.duration) + ' · ' + esc(ex.location || "Clínica + Casa") + '</span>' +
        '</div>' +
        (embedHtml || Charts.renderPhysioExerciseDemoSvg(ex.demoType, isLight)) +
        '<div class="surface-tint">' +
          '<div class="v360-kicker" style="margin-bottom:6px;">COMO FAZER PASSO A PASSO</div>' +
          '<ol class="physio-step-list">' +
            steps.map(function (st) { return '<li>' + esc(st) + '</li>'; }).join("") +
          '</ol>' +
        '</div>' +
        '<div class="section-meta">Prescrito por <strong>' + esc(ex.prescribedBy) + '</strong> · Regra de segurança: interrompa se dor articular atingir EVA >= 4/10 e sinalize seu fisioterapeuta.</div>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn-subtle" data-action="close-modal">Fechar</button>' +
          '<button type="button" class="btn btn-primary" data-action="physio-complete-from-modal" data-id="' + esc(ex.id) + '">' + (ex.doneToday ? "Concluído hoje ✓" : "Marcar exercício como feito ✓") + '</button>' +
        '</div>' +
      '</div>';
    openModal("Vídeo & Execução · " + ex.name, html);
  }

  function renderPatientFisioterapia() {
    var s = Data.state, p = s.patient, ph = p.physiotherapy;
    var tp = ph.treatmentPlan || { title: "Reabilitação articular", diagnosis: ph.clearanceStatus, phase: "Fase 2", modality: "Híbrido (Clínica + Casa)", sessionsDone: 6, sessionsTotal: 12, nextSession: "Sex, 16:00", techniques: ["Terapia manual", "Mobilidade"], patientNote: "" };
    var sessPct = Math.min(100, Math.round(((tp.sessionsDone || 0) / Math.max(1, tp.sessionsTotal || 12)) * 100));
    var exList = ph.homeExercises || [];
    var doneCnt = exList.filter(function (ex) { return ex.doneToday; }).length;
    var pctToday = exList.length ? Math.round((doneCnt / exList.length) * 100) : 0;
    var rm = ph.remoteMonitoring || { active: true, doctorName: "Rafael Lima (Fisio)", weeklyDays: [], lastDoctorCheck: "Ontem" };
    var v = p.vision360;
    var v360 = Data.computeVision360Stats(s);
    var filterJoint = s.ui.physioFilter || "todos";
    var filtered = filterJoint === "todos" ? exList : exList.filter(function (ex) { return ex.joint === filterJoint; });

    return (
      renderModulePhotoHero({
        imgDark: "assets/app-physio-dark.jpg",
        imgLight: "assets/app-physio-light.jpg",
        kicker: "TRATAMENTO CLÍNICO & ACOMPANHAMENTO REMOTO",
        title: "Fisioterapia & Tratamento",
        subtitle: esc(tp.title) + " · " + esc(tp.modality) + " · " + tp.sessionsDone + "/" + tp.sessionsTotal + " sessões clínicas",
        actionsHtml: '<button type="button" class="btn btn-primary btn-sm" data-action="open-physio-treatment-modal">Informar / Editar tratamento</button><button type="button" class="btn btn-secondary btn-sm" data-patient-page="visao360">Ver no CEO 360º</button>'
      }) +

      /* 1. FULL CLINICAL TREATMENT PLAN CARD (EDITABLE BY PATIENT & PROFESSIONAL) */
      '<section class="surface ep-photo-card physio-treatment-card">' +
        '<img class="ep-card-bg" src="' + themedImg("assets/app-physio-dark.jpg", "assets/app-physio-light.jpg") + '" alt="" aria-hidden="true">' +
        '<div class="ep-card-scrim" aria-hidden="true"></div>' +
        '<div class="ep-card-body">' +
          '<div class="section-head">' +
            '<div><div class="v360-kicker">PLANO DE TRATAMENTO ATIVO</div><h2 class="section-title" style="margin-top:2px;">' + esc(tp.title) + '</h2><span class="section-meta">' + esc(tp.diagnosis) + '</span></div>' +
            '<div style="display:flex;gap:7px;flex-wrap:wrap;align-items:center;">' +
              '<span class="status-cell status-info">' + esc(tp.modality) + '</span>' +
              '<button type="button" class="btn btn-secondary btn-sm" data-action="physio-add-session">+1 sessão concluída</button>' +
              '<button type="button" class="btn btn-subtle btn-sm" data-action="open-physio-treatment-modal">Editar tratamento</button>' +
            '</div>' +
          '</div>' +
          '<div class="grid-3" style="gap:10px;margin-top:6px;">' +
            '<div class="surface-tint"><div class="metric-label">Fase atual</div><div style="font-weight:700;font-size:0.88rem;margin-top:2px;">' + esc(tp.phase) + '</div></div>' +
            '<div class="surface-tint"><div class="metric-label">Sessões clínicas (' + sessPct + '%)</div><div class="metric-value tabular text-gold" style="font-size:1.05rem;">' + tp.sessionsDone + ' / ' + tp.sessionsTotal + ' sessões</div><div class="progress-track" style="margin-top:5px;"><div class="progress-fill is-ok" style="width:' + sessPct + '%;"></div></div></div>' +
            '<div class="surface-tint"><div class="metric-label">Próxima avaliação / sessão</div><div style="font-weight:700;font-size:0.88rem;margin-top:2px;">' + esc(tp.nextSession || "Agendar com fisioterapeuta") + '</div></div>' +
          '</div>' +
          '<div class="physio-tech-pills">' +
            (tp.techniques || []).map(function (tk) { return '<span class="status-cell status-neutral">' + esc(tk) + '</span>'; }).join("") +
          '</div>' +
          (tp.patientNote ? '<p class="section-meta" style="margin-top:8px;"><strong>Relato de evolução:</strong> ' + esc(tp.patientNote) + '</p>' : '') +
        '</div>' +
      '</section>' +

      /* 2. REMOTE ADHERENCE + JOINT PAIN EVA + ROM AMPLITUDE */
      '<div class="grid-3">' +
        '<section class="surface">' +
          '<div class="section-head"><div><h2 class="section-title">Adesão à distância</h2><span class="section-meta">' + esc(rm.doctorName) + '</span></div><span class="status-cell status-ok">● Remoto</span></div>' +
          '<div class="physio-week-dots">' +
            (rm.weeklyDays || []).map(function (d) {
              return '<div class="physio-day-dot ' + (d.done ? "is-done" : "") + '"><span>' + esc(d.day) + '</span><strong>' + (d.done ? "✓" : "·") + '</strong></div>';
            }).join("") +
          '</div>' +
          '<div style="display:flex;justify-content:space-between;font-size:12.5px;margin-top:10px;"><span>Protocolo hoje</span><strong class="text-gold tabular">' + doneCnt + '/' + exList.length + ' (' + pctToday + '%)</strong></div>' +
          '<div class="progress-track" style="margin-top:5px;"><div class="progress-fill is-ok" style="width:' + pctToday + '%;"></div></div>' +
          '<p class="section-meta" style="margin-top:7px;">' + esc(rm.lastDoctorCheck) + '</p>' +
        '</section>' +

        '<section class="surface">' +
          '<div class="section-head"><div><h2 class="section-title">Dor articular (EVA)</h2><span class="section-meta">Sincronizado com CEO 360º</span></div><span class="status-cell ' + ((v.painEva || 0) >= 5 ? "status-alert" : "status-ok") + '">EVA ' + (v.painEva || 0) + '/10</span></div>' +
          '<div class="v360-pill-grid" style="margin-bottom:9px;">' +
            Data.VISION360_PAIN_ZONES.map(function (z) {
              var act = (v.painZones || []).indexOf(z.id) !== -1;
              return '<button type="button" class="v360-choice-pill is-pain ' + (act ? "is-active" : "") + '" data-action="toggle-v360-pain" data-zone="' + z.id + '">' + esc(z.label) + '</button>';
            }).join("") +
            '<button type="button" class="v360-choice-pill ' + (!(v.painZones || []).length ? "is-active" : "") + '" data-action="toggle-v360-pain" data-zone="none">Sem dores</button>' +
          '</div>' +
          '<input type="range" id="v360-pain-eva" min="0" max="10" value="' + (v.painEva || 0) + '" class="v360-eva-slider" aria-label="Dor articular EVA">' +
          '<div class="surface-tint" style="margin-top:9px;font-size:12px;line-height:1.42;">' + esc(v360.activePains.length ? v360.activePains[0].guidance : ph.loadRestriction) + '</div>' +
        '</section>' +

        '<section class="surface">' +
          '<div class="section-head"><div><h2 class="section-title">Amplitude (ADM)</h2><span class="section-meta">Evolução articular clínica</span></div></div>' +
          '<div style="display:flex;flex-direction:column;gap:9px;">' +
            (ph.romMetrics || []).map(function (rmItem) {
              var pRom = Math.min(100, Math.round((rmItem.current / rmItem.target) * 100));
              return '<div><div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:3px;"><strong>' + esc(rmItem.joint) + '</strong><span class="tabular text-gold">' + rmItem.current + rmItem.unit + ' / ' + rmItem.target + rmItem.unit + '</span></div><div class="progress-track"><div class="progress-fill is-ok" style="width:' + pRom + '%;"></div></div></div>';
            }).join("") +
          '</div>' +
        '</section>' +
      '</div>' +

      /* 3. PRESCRIBED EXERCISES WITH VIDEO DEMOS + FULL PRESCRIPTION FORM */
      '<div class="split-main">' +
        '<section class="surface">' +
          '<div class="section-head">' +
            '<div><h2 class="section-title">Exercícios do tratamento (' + filtered.length + ')</h2><span class="section-meta">Abra o vídeo/passo a passo e marque ao concluir</span></div>' +
            '<div class="segmented">' +
              [{ id: "todos", l: "Todos" }, { id: "ombro", l: "Ombro" }, { id: "quadril", l: "Quadril" }, { id: "joelho", l: "Joelho" }].map(function (fObj) {
                return '<button type="button" class="segmented-btn ' + (filterJoint === fObj.id ? "is-active" : "") + '" data-action="set-physio-filter" data-value="' + fObj.id + '">' + fObj.l + '</button>';
              }).join("") +
            '</div>' +
          '</div>' +
          '<div class="physio-ex-list">' +
            filtered.map(function (ex) {
              return (
                '<div class="physio-ex-card ' + (ex.doneToday ? "is-done" : "") + (ex.painReported ? " has-pain" : "") + '">' +
                  '<div class="physio-ex-head">' +
                    '<label class="check-row">' +
                      '<input type="checkbox" class="check-box" data-action="toggle-home-physio" data-id="' + ex.id + '" ' + (ex.doneToday ? "checked" : "") + '>' +
                      '<div>' +
                        '<div class="' + (ex.doneToday ? "is-done-text" : "") + '" style="font-weight:700;font-size:0.95rem;">' + esc(ex.name) + '</div>' +
                        '<div class="section-meta"><span class="text-gold">' + esc(ex.category || "Reabilitação") + '</span> · ' + esc(ex.jointLabel) + ' · ' + esc(ex.location || "Clínica + Casa") + ' · ' + esc(ex.sets) + ' · ' + esc(ex.duration) + '</div>' +
                      '</div>' +
                    '</label>' +
                    '<div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">' +
                      (ex.doneToday ? '<span class="status-cell status-ok">Feito · ' + esc(ex.doneAt || "Hoje") + '</span>' : '<span class="status-cell status-neutral">Pendente</span>') +
                    '</div>' +
                  '</div>' +
                  '<p class="section-meta" style="margin:6px 0 8px 28px;line-height:1.45;">' + esc(ex.cue) + ' <span style="opacity:0.75;">· ' + esc(ex.prescribedBy) + '</span></p>' +
                  '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-left:28px;flex-wrap:wrap;">' +
                    '<div style="display:flex;gap:7px;flex-wrap:wrap;">' +
                      '<button type="button" class="btn btn-primary btn-sm" data-action="open-physio-video" data-id="' + ex.id + '">▶ Ver vídeo e como fazer (' + esc(ex.videoDuration || "0:45") + ')</button>' +
                      '<button type="button" class="btn ' + (ex.painReported ? "btn-danger-ghost" : "btn-subtle") + ' btn-sm" data-action="flag-physio-pain" data-id="' + ex.id + '">' + (ex.painReported ? "⚠ Dor reportada" : "Relatar dor") + '</button>' +
                    '</div>' +
                    '<button type="button" class="btn btn-subtle btn-sm" data-action="remove-home-physio" data-id="' + ex.id + '">Remover</button>' +
                  '</div>' +
                '</div>'
              );
            }).join("") +
          '</div>' +
        '</section>' +

        '<section class="surface">' +
          '<div class="section-head"><div><h2 class="section-title">Inserir exercício e vídeo</h2><span class="section-meta">Paciente ou profissional pode adicionar tipo, como fazer e link de vídeo</span></div></div>' +
          '<form id="add-home-physio-form" style="display:flex;flex-direction:column;gap:9px;">' +
            '<div class="field-group"><label class="field-label">Nome do exercício</label><input type="text" name="name" class="input" placeholder="Ex: Elevação de perna estendida / Mobilidade torácica" required></div>' +
            '<div class="grid-2">' +
              '<div class="field-group"><label class="field-label">Tipo de exercício</label><select name="category" class="select"><option value="Fortalecimento">Fortalecimento</option><option value="Mobilidade">Mobilidade</option><option value="Estabilização">Estabilização / Core</option><option value="Alongamento">Alongamento</option><option value="Liberação miofascial">Liberação miofascial</option></select></div>' +
              '<div class="field-group"><label class="field-label">Articulação / Região</label><select name="joint" class="select"><option value="ombro">Ombro</option><option value="quadril">Quadril</option><option value="joelho">Joelho</option><option value="coluna">Coluna / Lombar</option></select></div>' +
            '</div>' +
            '<div class="grid-3">' +
              '<div class="field-group"><label class="field-label">Local</label><select name="location" class="select"><option value="Clínica + Casa">Clínica + Casa</option><option value="Em casa">Em casa</option><option value="Na clínica">Na clínica</option></select></div>' +
              '<div class="field-group"><label class="field-label">Séries / Reps</label><input type="text" name="sets" class="input" value="3x 12 reps" required></div>' +
              '<div class="field-group"><label class="field-label">Duração</label><input type="text" name="duration" class="input" value="6 min"></div>' +
            '</div>' +
            '<div class="field-group"><label class="field-label">Link do vídeo demonstrativo (YouTube / MP4 · opcional)</label><input type="url" name="videoUrl" class="input" placeholder="https://youtube.com/watch?v=... (ou deixe vazio para guia animado)"></div>' +
            '<div class="field-group"><label class="field-label">Como fazer (passo a passo)</label><textarea name="cue" class="textarea" rows="3" placeholder="Descreva passo a passo como executar com segurança (use ponto final para separar passos)..."></textarea></div>' +
            '<button type="submit" class="btn btn-primary">Adicionar exercício ao tratamento</button>' +
          '</form>' +
        '</section>' +
      '</div>' +
      (window.EncorpeiClinical ? window.EncorpeiClinical.renderPatientPhysioEnhancement(s) : '')
    );
  }

  function renderPatientPulseira() {
    var p = Data.state.patient, w = p.wearable, c = p.cardiology, mrpa = computeValidatedMrpaStats(w.bpReadings);
    var syncLabels = { atualizada: "Atualizada", conectando: "Conectando...", sincronizando: "Sincronizando...", falhou: "Falhou", atrasada: "Dados atrasados", nao_conectada: "Não conectada" };
    var syncCls = w.syncState === "atualizada" ? "status-ok" : (w.syncState === "falhou" ? "status-alert" : "status-warn");
    return (
      renderQuickMobilePillStrip() +
      renderModulePhotoHero({
        imgDark: "assets/pulseira-fullbleed-dark.jpg",
        imgLight: "assets/pulseira-fullbleed-light.jpg",
        kicker: "BIOMETRIA & ECG 24H",
        title: (w.deviceAdvertisedName || w.deviceName) + " · Vitais",
        subtitle: '<span class="status-cell ' + syncCls + '">' + esc(syncLabels[w.syncState] || "Atualizada") + '</span> Última confirmação: ' + esc(w.lastConfirmedSync || w.lastSync) + ' · Bateria ' + w.battery + '%',
        actionsHtml: '<button type="button" class="btn btn-primary btn-sm" data-action="connect-h59-ble">Conectar H59</button><button type="button" class="btn btn-secondary btn-sm" data-action="open-csv-import">Importar CSV</button><button type="button" class="btn btn-secondary btn-sm" data-action="open-add-bp">+ MRPA</button><button type="button" class="btn btn-subtle btn-sm" data-action="sync-wearable">Sync</button>'
      }) +

      '<div class="grid-6">' +
        '<div class="surface surface-tight"><div class="metric-label">FC repouso / HRR</div><div class="metric-value tabular">' + w.restingHr + ' <span class="section-meta">bpm</span></div><div class="section-meta">Méd ' + w.avgHr24h + ' · HRR -' + w.hrr1Min + '</div></div>' +
        '<div class="surface surface-tight"><div class="metric-label">HRV noturna</div><div class="metric-value tabular text-gold">' + w.hrvMs + ' ms</div><div class="section-meta delta-up">' + esc(w.hrvDelta) + '</div></div>' +
        '<div class="surface surface-tight"><div class="metric-label">SpO2 / Freq. Resp.</div><div class="metric-value tabular">' + w.spo2 + '% · ' + w.respiratoryRate + '</div><div class="section-meta">Mín ' + w.spo2Min + '% · rpm</div></div>' +
        '<div class="surface surface-tight"><div class="metric-label">Temp. / Estresse</div><div class="metric-value tabular">' + esc(w.skinTempDelta) + ' · ' + w.stressScore + '</div><div class="section-meta delta-up">' + esc(w.stressLabel) + '</div></div>' +
        '<div class="surface surface-tight"><div class="metric-label">Sono e eficiência</div><div class="metric-value tabular">' + w.sleepHours + '</div><div class="section-meta">Efic. ' + w.sleepEfficiency + '% · Lat. ' + w.sleepLatencyMin + 'm</div></div>' +
        '<div class="surface surface-tight"><div class="metric-label">Passos / VO2 Max</div><div class="metric-value tabular">' + w.steps.toLocaleString("pt-BR") + '</div><div class="section-meta">' + w.distanceKm + 'km · ' + w.totalKcal + 'kcal · VO2 ' + w.vo2max + '</div></div>' +
      '</div>' +

      '<div class="cockpit-3">' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Frequência cardíaca 24h</h2><span class="section-meta">Mín ' + w.minHr24h + ' · Máx ' + w.maxHr24h + '</span></div>' + Charts.renderPremiumLineChart(w.hr24h, { height: 150, unit: "bpm", targetMin: 50, targetMax: p.trainingHrMax, targetLabel: "Limite " + p.trainingHrMax + " bpm" }) + '</section>' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Tendência HRV (14 dias)</h2></div>' + Charts.renderPremiumLineChart(w.hrv14d, { height: 150, unit: "ms", color: "info" }) + '</section>' +
        '<section class="surface" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">' +
          '<div><div class="section-head" style="margin-bottom:5px;"><h2 class="section-title">Zonas cardíacas (Z1-Z5)</h2><span class="section-meta">' + w.activeMinutes + 'm</span></div>' + Charts.renderHrZonesBar(w.hrZones) + '</div>' +
          '<div class="divider" style="margin:2px 0;"></div>' +
          '<div><div class="section-head" style="margin-bottom:5px;"><h2 class="section-title">Estágios do sono</h2><span class="section-meta">Débito ' + esc(w.sleepDebtLabel) + '</span></div>' + Charts.renderSleepBar(w.sleepStages) + '</div>' +
        '</section>' +
      '</div>' +

      '<div class="cockpit-split-eq">' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Ritmo Cardíaco / ECG e Arritmia</h2><span class="status-cell status-ok">' + c.afibEpisodes30d + ' episódios FA (30d)</span></div>' + Charts.renderEcgStrip(w.restingHr, { hrv: w.hrvMs }) + '<div class="section-meta" style="margin-top:6px;">' + esc(c.lastEcgDate) + ' · QTc ' + c.qtcMs + ' ms · Visível apenas ao Paciente e Cardiologista (LGPD).</div><details class="ble-diag"><summary>Diagnóstico técnico Bluetooth / H59</summary><div style="margin-top:5px;">' + esc(w.bleDiagnostics || "Protocolo Colmi UART 6e40fff0 + GATT 0x180D pronto.") + '</div></details></section>' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Medidas de pressão no alvo vs. estimativa óptica</h2><span class="status-cell status-ok">' + mrpa.pct + '% no alvo (n=' + mrpa.count + ')</span></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Data</th><th>Pressão</th><th>Origem</th><th>Validação</th></tr></thead><tbody>' +
          w.bpReadings.slice(0, 4).map(function (r) { var est = r.validationStatus === "estimated"; return '<tr><td>' + esc(r.date) + '</td><td style="font-weight:700;">' + r.sys + 'x' + r.dia + '</td><td>' + esc(r.source) + '</td><td><span class="status-cell ' + (est ? "status-warn" : "status-ok") + '">' + (est ? "Estimativa" : "Validado") + '</span></td></tr>'; }).join("") +
        '</tbody></table></div></section>' +
      '</div>' +
      (window.EncorpeiClinical ? window.EncorpeiClinical.renderOpenWearableHub(Data.state) : '')
    );
  }

  function renderPatientNutricao() {
    var s = Data.state, p = s.patient, n = p.nutrition, totals = Data.computeNutritionTotals(s);
    var activeSlot = s.ui.activeMealSlot || "jantar";
    var slotMeta = [
      { id: "cafe", label: "Café da manhã", defaultImgDark: "assets/meal-breakfast.jpg", defaultImgLight: "assets/meal-breakfast-light.jpg", preset: "breakfast" },
      { id: "almoco", label: "Almoço", defaultImgDark: "assets/meal-chicken-dark.jpg", defaultImgLight: "assets/meal-chicken.jpg", preset: "chicken" },
      { id: "lanche", label: "Lanche", defaultImgDark: "assets/meal-bowl.jpg", defaultImgLight: "assets/meal-bowl-light.jpg", preset: "bowl" },
      { id: "jantar", label: "Jantar", defaultImgDark: "assets/meal-salmon-dark.jpg", defaultImgLight: "assets/meal-salmon.jpg", preset: "salmon" }
    ];
    var curSlotObj = slotMeta.find(function (sl) { return sl.id === activeSlot; }) || slotMeta[3];
    var preset = n.presets[s.ui.activeMealPresetId] || n.presets.salmon;
    var scanTotals = Data.computePresetMacros(preset);
    var photoHtml = s.ui.customMealImage
      ? '<img src="' + s.ui.customMealImage + '" alt="Prato enviado">'
      : (preset.image ? '<img src="' + preset.image + '" alt="' + esc(preset.title) + '">' : Charts.renderFallbackMealSvg(preset.fallbackType));

    var hist = n.dailyCalorieHistory || [];
    var all7 = hist.map(function (d) { return d.kcal; }).concat([Math.round(totals.kcal)]);
    var avg7 = Math.round(all7.reduce(function (a, b) { return a + b; }, 0) / Math.max(1, all7.length));
    var daysOnTarget = all7.filter(function (v) { return v >= n.targets.kcal * 0.85 && v <= n.targets.kcal * 1.06; }).length;
    var kcalBalance = Math.round(n.targets.kcal - totals.kcal);
    var dayVerdict = kcalBalance >= 0
      ? "Faltam " + kcalBalance.toLocaleString("pt-BR") + " kcal para bater sua meta diária"
      : "+" + Math.abs(kcalBalance).toLocaleString("pt-BR") + " kcal acima da meta hoje";

    function sumBar(label, consumed, target, unit, barCls) {
      var pct = Math.min(100, Math.round((consumed / target) * 100)), rem = Math.round(target - consumed);
      return '<div><div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:3px;"><span style="font-weight:600;">' + label + '</span><span class="tabular"><strong>' + Math.round(consumed) + '</strong>/' + target + unit + ' (' + (rem > 0 ? '-' + rem : 'OK') + ')</span></div><div class="progress-track"><div class="progress-fill ' + (barCls || "") + '" style="width:' + pct + '%;"></div></div></div>';
    }

    return (
      renderModulePhotoHero({
        imgDark: "assets/meal-breakfast.jpg",
        imgLight: "assets/meal-breakfast-light.jpg",
        kicker: "NUTRIÇÃO & LEITURA DE PRATO POR IA",
        title: "Cardápio & Calorias",
        subtitle: "Suba a foto do seu prato: a IA lê os alimentos (TACO/TBCA), registra em Café, Almoço, Lanche ou Jantar e atualiza seu gráfico diário.",
        actionsHtml: '<span class="status-cell status-ok tabular">' + Math.round(totals.kcal).toLocaleString("pt-BR") + ' / ' + n.targets.kcal.toLocaleString("pt-BR") + ' kcal hoje</span>'
      }) +

      /* 1. DAILY CALORIE CONSUMPTION CHART (7 DAYS LIVE!) */
      '<section class="surface">' +
        '<div class="section-head">' +
          '<div><h2 class="section-title">Gráfico de consumo diário de calorias (7 dias)</h2><span class="section-meta">' + esc(dayVerdict) + ' · Ao registrar uma foto, a barra de Hoje sobe ao vivo</span></div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<span class="status-cell status-info tabular">Média 7d: ' + avg7.toLocaleString("pt-BR") + ' kcal</span>' +
            '<span class="status-cell status-ok tabular">' + daysOnTarget + '/7 dias na meta</span>' +
          '</div>' +
        '</div>' +
        Charts.renderDailyCaloriesChart(hist, totals, n.targets.kcal) +
      '</section>' +

      /* 2. MAIN SPLIT: CLASSIC PHOTO UPLOAD SCANNER + 4 STRUCTURED MEAL SLOTS & DAY RESULT */
      '<div class="split-main">' +
        /* LEFT: CLASSIC PHOTO UPLOAD & AI PLATE READER */
        '<section class="surface">' +
          '<div class="section-head"><div><h2 class="section-title">Subir foto do prato (Leitura IA)</h2><span class="section-meta">Escolha a refeição, envie a foto e ajuste as gramas se quiser</span></div><span class="status-cell status-info">TACO/TBCA</span></div>' +
          '<div class="v360-pill-grid" style="margin-bottom:10px;">' +
            slotMeta.map(function (sl) {
              return '<button type="button" class="v360-choice-pill ' + (activeSlot === sl.id ? "is-active" : "") + '" data-action="set-meal-slot" data-slot="' + sl.id + '">' + esc(sl.label) + '</button>';
            }).join("") +
          '</div>' +

          '<label class="nutri-upload-dropzone">' +
            ICONS.camera +
            '<div><strong>Tirar foto ou subir imagem do prato</strong><div class="section-meta">A IA reconhece os alimentos e calcula calorias e proteína para ' + esc(curSlotObj.label) + '</div></div>' +
            '<span class="btn btn-primary btn-sm">Escolher foto</span>' +
            '<input type="file" accept="image/*" capture="environment" id="meal-photo-upload" style="display:none;">' +
          '</label>' +

          '<div class="meal-photo-box" style="margin-top:10px;">' + photoHtml + '<span class="nutri-scan-badge">IA Prato · ' + esc(curSlotObj.label) + '</span></div>' +

          '<div class="meal-presets" style="grid-template-columns:repeat(4,minmax(0,1fr));">' +
            Object.keys(n.presets).map(function (k) {
              return '<button type="button" class="preset-btn ' + (!s.ui.customMealImage && s.ui.activeMealPresetId === k ? "is-active" : "") + '" data-action="select-meal-preset" data-preset="' + k + '">' + esc(n.presets[k].label) + '</button>';
            }).join("") +
          '</div>' +

          '<div class="scroll-box" style="max-height:170px;margin-top:10px;">' +
            preset.items.map(function (item, idx) {
              return '<div class="ingredient-row"><div style="font-weight:600;font-size:13px;">' + esc(item.name) + '</div><div style="display:flex;align-items:center;gap:3px;"><input type="number" min="0" max="800" step="5" class="gram-input" data-action="edit-meal-grams" data-index="' + idx + '" value="' + item.grams + '"><span class="section-meta">g</span></div><div class="tabular" style="text-align:right;font-weight:600;font-size:13px;">' + Math.round((item.kcalPer100 * item.grams) / 100) + ' kcal</div></div>';
            }).join("") +
          '</div>' +

          '<div class="divider"></div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:13.5px;">' +
            '<span>Leitura do prato: <strong class="tabular text-gold">' + Math.round(scanTotals.kcal) + ' kcal</strong></span>' +
            '<span class="tabular delta-up"><strong>' + Math.round(scanTotals.protein) + ' g</strong> prot · ' + Math.round(scanTotals.carbs) + 'g C · ' + Math.round(scanTotals.fat) + 'g G</span>' +
          '</div>' +
          '<button type="button" class="btn btn-primary" style="width:100%;" data-action="confirm-meal">Confirmar e somar em ' + esc(curSlotObj.label) + '</button>' +
        '</section>' +

        /* RIGHT: 4 PHOTOGRAPHIC MEAL SLOT CARDS + CONSOLIDATED RESULT OF THE DAY */
        '<div style="display:flex;flex-direction:column;gap:12px;">' +
          '<section class="surface">' +
            '<div class="section-head"><div><h2 class="section-title">O que você comeu hoje (por refeição)</h2><span class="section-meta">Café da manhã · Almoço · Lanche · Jantar</span></div><span class="section-meta tabular">' + n.mealsToday.length + ' registros</span></div>' +
            '<div class="nutri-slots-grid">' +
              slotMeta.map(function (sl) {
                var slotMeals = n.mealsToday.filter(function (m) { return m.slot === sl.id; });
                var slKcal = slotMeals.reduce(function (a, m) { return a + Math.round(m.kcal); }, 0);
                var slProt = slotMeals.reduce(function (a, m) { return a + Math.round(m.protein); }, 0);
                var bgSrc = (slotMeals[0] && slotMeals[0].photo) ? slotMeals[0].photo : themedImg(sl.defaultImgDark, sl.defaultImgLight);
                return (
                  '<div class="nutri-slot-card ' + (slotMeals.length ? "is-filled" : "is-empty") + '">' +
                    '<img class="nutri-slot-bg" src="' + bgSrc + '" alt="" aria-hidden="true">' +
                    '<div class="nutri-slot-scrim" aria-hidden="true"></div>' +
                    '<div class="nutri-slot-body">' +
                      '<div class="nutri-slot-top">' +
                        '<span class="nutri-slot-lbl">' + esc(sl.label) + '</span>' +
                        (slotMeals.length ? '<strong class="tabular text-gold">' + slKcal + ' kcal</strong>' : '<span class="status-cell status-neutral">Pendente</span>') +
                      '</div>' +
                      (slotMeals.length
                        ? '<div class="nutri-slot-items">' + slotMeals.map(function (m) { return '<div><strong>' + esc(m.time) + '</strong> · ' + esc(m.title) + '</div>'; }).join("") + '</div>' +
                          '<div class="nutri-slot-foot"><span class="delta-up tabular">' + slProt + 'g proteína</span><button type="button" class="btn btn-subtle btn-sm" data-action="quick-slot-meal" data-slot="' + sl.id + '" data-preset="' + sl.preset + '">+ Foto</button></div>'
                        : '<p class="section-meta" style="margin:4px 0 8px;">Nenhuma foto enviada ainda.</p><button type="button" class="btn btn-secondary btn-sm" data-action="quick-slot-meal" data-slot="' + sl.id + '" data-preset="' + sl.preset + '">📷 Fotografar ' + esc(sl.label) + '</button>') +
                    '</div>' +
                  '</div>'
                );
              }).join("") +
            '</div>' +
          '</section>' +

          '<section class="surface">' +
            '<div class="section-head"><div><h2 class="section-title">Resultado consolidado do dia</h2><span class="section-meta">' + esc(dayVerdict) + '</span></div></div>' +
            '<div style="display:flex;align-items:center;gap:14px;margin-bottom:12px;flex-wrap:wrap;">' +
              Charts.renderMacroDonut(totals.protein, totals.carbs, totals.fat, totals.kcal) +
              '<div style="font-size:13px;display:flex;flex-direction:column;gap:4px;flex:1;min-width:170px;">' +
                '<div><strong class="text-gold">Calorias:</strong> ' + Math.round(totals.kcal) + ' / ' + n.targets.kcal + ' kcal</div>' +
                '<div><strong class="delta-up">Proteína:</strong> ' + Math.round(totals.protein) + ' / ' + n.targets.protein + ' g</div>' +
                '<div><strong style="color:var(--info);">Carboidratos:</strong> ' + Math.round(totals.carbs) + ' / ' + n.targets.carbs + ' g</div>' +
                '<div><strong style="color:var(--warn);">Gorduras:</strong> ' + Math.round(totals.fat) + ' / ' + n.targets.fat + ' g</div>' +
                '<div><strong>Água hoje:</strong> ' + p.hydration.currentMl + ' / ' + p.hydration.goalMl + ' ml</div>' +
              '</div>' +
            '</div>' +
            '<div style="display:flex;flex-direction:column;gap:9px;">' +
              sumBar("Calorias totais", totals.kcal, n.targets.kcal, " kcal", "") +
              sumBar("Proteína total", totals.protein, n.targets.protein, "g", "is-ok") +
              sumBar("Carboidratos", totals.carbs, n.targets.carbs, "g", "is-info") +
              sumBar("Gorduras", totals.fat, n.targets.fat, "g", "is-warn") +
              sumBar("Fibras", totals.fiber, n.targets.fiber, "g", "is-ok") +
            '</div>' +
          '</section>' +
        '</div>' +
      '</div>' +
      (window.EncorpeiClinical ? window.EncorpeiClinical.renderPatientMealPlanAndShop(s) : '') +
      (window.EncorpeiLifestyle ? window.EncorpeiLifestyle.renderMacroFactorAndPlateScore(s) : '')
    );
  }

  function renderPatientTreinos() {
    var s = Data.state, p = s.patient, w = p.workouts, dayKeys = ["seg", "ter", "qua", "qui", "sex", "sab", "dom"];
    var activeDay = w.days[w.selectedDayKey] || w.days.seg, stats = Data.computeDayStats(activeDay), weeklyVol = Data.computeWeeklyMuscleVolume(w);
    var viewMode = s.ui.workoutViewMode || "dia";
    var collapsedMap = s.ui.workoutCollapsedMap || {};
    var activeDayFull = activeDay.dayFull || activeDay.dayShort;
    var activeSplitCode = activeDay.splitCode || (activeDay.exercises.length ? activeDay.title.split(":")[0] : "Sem treino");
    var activeIsRest = typeof activeDay.isRest === "boolean" ? activeDay.isRest : activeDay.exercises.length === 0;

    var prog = w.progressions[s.ui.selectedExerciseId] || w.progressions.supino;
    var progSeries = prog.history.map(function (h) { return { label: h.label, value: s.ui.progressionMetric === "1rm" ? Math.round(h.value * (1 + 10 / 30)) : (s.ui.progressionMetric === "vol" ? h.vol : h.value) }; });
    var unitLabel = s.ui.progressionMetric === "vol" ? "kg vol." : "kg", diff = progSeries[progSeries.length - 1].value - progSeries[0].value, pct = ((diff / progSeries[0].value) * 100).toFixed(1);

    var sideHtml = s.ui.workoutSideTab === "vol"
      ? '<div class="section-head"><h2 class="section-title">Volume semanal por músculo</h2></div>' + Charts.renderMuscleVolumeBars(weeklyVol)
      : (s.ui.workoutSideTab === "fisio"
        ? '<div class="section-head"><h2 class="section-title">Dor articular e Fisioterapia</h2><span class="status-cell ' + (w.painEva >= 5 ? "status-alert" : "status-ok") + '">EVA ' + w.painEva + '/10</span></div><div class="surface-tint" style="margin-bottom:10px;"><strong>' + esc(p.physiotherapy.clearanceStatus) + '</strong><div class="section-meta" style="margin-top:3px;">' + esc(p.physiotherapy.loadRestriction) + '</div></div><input type="range" min="0" max="10" value="' + w.painEva + '" id="pain-eva-slider" style="width:100%;accent-color:var(--accent);">'
        : '<div class="section-head" style="margin-bottom:8px;"><h2 class="section-title">Progressão por aparelho</h2><select class="select select-compact" id="exercise-prog-select">' + Object.keys(w.progressions).map(function (k) { return '<option value="' + k + '" ' + (s.ui.selectedExerciseId === k ? "selected" : "") + '>' + esc(w.progressions[k].name) + '</option>'; }).join("") + '</select></div><div class="segmented" style="margin-bottom:8px;">' + [{ id: "kg", lbl: "Carga" }, { id: "1rm", lbl: "1RM" }, { id: "vol", lbl: "Volume" }].map(function (mt) { return '<button type="button" class="segmented-btn ' + (s.ui.progressionMetric === mt.id ? "is-active" : "") + '" data-action="set-prog-metric" data-value="' + mt.id + '">' + mt.lbl + '</button>'; }).join("") + '</div><div class="bento-2" style="margin-bottom:8px;"><div class="surface-tint"><div class="metric-label">Evolução (' + esc(prog.period) + ')</div><div class="metric-value tabular delta-up">+' + diff + ' ' + unitLabel + ' (+' + pct + '%)</div></div><div class="surface-tint"><div class="metric-label">ACWR (Risco lesão)</div><div class="metric-value tabular text-gold">' + p.performance.acwr + '</div></div></div>' + Charts.renderPremiumLineChart(progSeries, { height: 155, unit: unitLabel }));

    var weekBoardHtml = '<section class="week-schedule-grid" aria-label="Programação semanal de treinos">' + dayKeys.map(function (dk) {
      var d = w.days[dk];
      var dStats = Data.computeDayStats(d);
      var dFull = d.dayFull || d.dayShort;
      var dSplit = d.splitCode || (d.exercises.length ? d.title.split(":")[0] : "Sem treino");
      var dFocus = d.shortFocus || d.focus || "";
      var dRest = typeof d.isRest === "boolean" ? d.isRest : d.exercises.length === 0;
      var pctDone = dStats.totalSets > 0 ? Math.round((dStats.doneSets / dStats.totalSets) * 100) : 0;
      var statusBadge = dRest
        ? '<span class="week-day-dot is-rest">Descanso</span>'
        : (d.status === "done"
          ? '<span class="week-day-dot is-done">Concluído</span>'
          : (d.status === "today"
            ? '<span class="week-day-dot is-today">Hoje</span>'
            : '<span class="week-day-dot">Previsto</span>'));
      var cls = "week-day-card" + (viewMode === "dia" && dk === activeDay.key ? " is-selected" : "") + (d.status === "done" ? " is-done" : "") + (dRest ? " is-rest" : "");
      return (
        '<button type="button" class="' + cls + '" data-action="select-workout-day" data-day="' + dk + '">' +
          '<div class="week-day-top"><span>' + esc(dFull) + '</span>' + statusBadge + '</div>' +
          '<div class="week-day-split">' + esc(dSplit) + '</div>' +
          '<div class="week-day-focus">' + esc(dFocus) + '</div>' +
          '<div class="week-day-foot">' +
            (dRest
              ? '<span>Recuperação</span><span>0 ap.</span>'
              : '<span>' + d.exercises.length + ' ap. · ' + esc(d.durationEst || "50 min") + '</span><span>' + dStats.doneSets + '/' + dStats.totalSets + '</span>') +
          '</div>' +
          '<div class="progress-track" style="height:4px;"><div class="progress-fill ' + (pctDone === 100 ? "is-ok" : "") + '" style="width:' + (dRest ? 0 : pctDone) + '%;"></div></div>' +
        '</button>'
      );
    }).join("") + '</section>';

    var allExpanded = !activeIsRest && activeDay.exercises.every(function (ex) { return !collapsedMap[activeDay.key + ":" + ex.id]; });

    var daySheetHtml = '';
    if (viewMode === "dia") {
      var sessionBarHtml = activeIsRest ? '' : (
        '<section class="session-live-bar">' +
          '<div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center;">' +
            '<div class="session-stat"><span class="session-stat-label">Sessão ativa</span><span class="session-stat-val text-gold">' + esc(activeDayFull) + ' · ' + esc(activeSplitCode) + ' (' + activeDay.exercises.length + ' ap.)</span></div>' +
            '<div class="session-stat"><span class="session-stat-label">Cronômetro</span><span class="session-stat-val" id="live-workout-clock">' + formatMmSs(liveTimer.workoutSeconds) + '</span></div>' +
            '<div class="session-stat"><span class="session-stat-label">Tonelagem</span><span class="session-stat-val">' + stats.volumeKg.toLocaleString("pt-BR") + ' kg</span></div>' +
            '<div class="session-stat"><span class="session-stat-label">Séries</span><span class="session-stat-val">' + stats.doneSets + '/' + stats.totalSets + '</span></div>' +
            '<div class="session-stat"><span class="session-stat-label">ACWR</span><span class="session-stat-val delta-up">' + p.performance.acwr + '</span></div>' +
          '</div>' +
          '<div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">' +
            (liveTimer.restSecondsLeft > 0 ? '<div class="rest-timer-pill"><span>Descanso <strong id="live-rest-clock">' + formatMmSs(liveTimer.restSecondsLeft) + '</strong></span><button type="button" class="btn btn-subtle btn-sm" style="padding:2px 6px;" data-action="add-rest-15">+15s</button><button type="button" class="btn btn-subtle btn-sm" style="padding:2px 6px;" data-action="skip-rest">Pular</button></div>' : '') +
            '<button type="button" class="btn btn-secondary btn-sm" data-action="toggle-workout-clock">' + (liveTimer.workoutRunning ? "Pausar" : "Iniciar") + '</button><button type="button" class="btn btn-primary btn-sm" data-action="finish-workout">Finalizar</button>' +
          '</div>' +
        '</section>'
      );

      var exercisesBodyHtml = '';
      if (activeIsRest || activeDay.exercises.length === 0) {
        var quickTrainingDays = dayKeys.filter(function (dk) {
          var dd = w.days[dk];
          return dd && dd.exercises && dd.exercises.length > 0;
        }).slice(0, 4);
        exercisesBodyHtml =
          '<div class="surface-tint" style="display:flex;flex-direction:column;gap:12px;padding:16px;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">' +
              '<div><strong style="font-size:1rem;color:var(--text-primary);">' + esc(activeDayFull) + ' · Sem treino de força programado</strong><div class="section-meta" style="margin-top:3px;">' + esc(activeDay.prescribedBy) + '</div></div>' +
              '<span class="status-cell status-neutral">Dia de descanso</span>' +
            '</div>' +
            '<p style="color:var(--text-secondary);font-size:var(--text-sm);">Dia reservado para recuperação muscular, hidratação (' + (((p.hydration && p.hydration.goalMl) || 2800) / 1000).toFixed(1).replace(".", ",") + ' L), sono profundo e caminhada leve em Zona 1. Para antecipar ou consultar uma ficha, selecione qualquer treino abaixo:</p>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
              quickTrainingDays.map(function (dk) {
                var dd = w.days[dk];
                return '<button type="button" class="btn btn-secondary btn-sm" data-action="open-day-to-train" data-day="' + dk + '">' + esc(dd.splitCode || dd.dayShort) + ' (' + esc(dd.dayShort) + ')</button>';
              }).join("") +
              '<button type="button" class="btn btn-subtle btn-sm" data-action="set-workout-view" data-value="semana">Ver mapa completo da semana</button>' +
            '</div>' +
          '</div>';
      } else {
        exercisesBodyHtml = activeDay.exercises.map(function (ex, exIdx) {
          var exKey = activeDay.key + ":" + ex.id;
          var isOpen = !collapsedMap[exKey];
          var doneCnt = ex.sets.filter(function (st) { return st.done; }).length, maxDone = 0, workNum = 0;
          ex.sets.forEach(function (st) { if (st.done && Number(st.kg) > maxDone) maxDone = Number(st.kg); });
          var isPr = maxDone > (ex.prevBestKg || 0) && ex.prevBestKg > 0;
          return (
            '<div class="ex-card ' + (isOpen ? "is-open" : "") + '">' +
              '<button type="button" class="ex-card-head" data-action="toggle-ex-accordion" data-ex-key="' + esc(exKey) + '">' +
                '<div style="min-width:0;">' +
                  '<div style="font-weight:700;color:var(--text-primary);font-size:0.95rem;">' + (exIdx + 1) + '. ' + esc(ex.name) + '</div>' +
                  '<div class="section-meta"><span class="text-gold">' + esc(ex.equipment || "Academia") + '</span> · ' + esc(ex.muscle) + ' · ' + ex.sets.length + 'x ' + esc(ex.repRange) + (ex.restSec > 0 ? ' · Descanso ' + ex.restSec + 's' : ' · Contínuo') + '</div>' +
                '</div>' +
                '<div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">' +
                  (isPr ? '<span class="status-cell status-ok">PR +' + (maxDone - ex.prevBestKg) + 'kg</span>' : '') +
                  '<span class="status-cell ' + (doneCnt === ex.sets.length ? "status-ok" : "status-info") + ' tabular">' + doneCnt + '/' + ex.sets.length + '</span>' +
                  '<span class="section-meta" style="font-size:12px;">' + (isOpen ? "Recolher" : "Expandir") + '</span>' +
                '</div>' +
              '</button>' +
              (isOpen ? (
                '<div class="ex-card-body">' +
                  '<div class="ex-meta-strip">' +
                    '<span><strong>Descanso:</strong> ' + (ex.restSec > 0 ? ex.restSec + 's' : 'Contínuo') + '</span>' +
                    (ex.tempo ? '<span><strong>Cadência:</strong> ' + esc(ex.tempo) + '</span>' : '') +
                    (ex.prevBestKg > 0 ? '<span><strong>Melhor anterior:</strong> ' + ex.prevBestKg + ' kg</span>' : '') +
                    (ex.notes ? '<span><strong>Orientação:</strong> ' + esc(ex.notes) + '</span>' : '') +
                  '</div>' +
                  '<div class="hevy-set-row section-meta" style="font-weight:600;"><span>Série</span><span>Anterior</span><span style="text-align:center;">kg</span><span style="text-align:center;">Reps</span><span class="hevy-rpe-col" style="text-align:center;">RPE</span><span style="text-align:center;">OK</span></div>' +
                  ex.sets.map(function (st, stIdx) {
                    if (st.type === "N") workNum += 1;
                    return '<div class="hevy-set-row ' + (st.done ? "is-done-row" : "") + '"><button type="button" class="set-type-btn is-' + st.type + '" data-action="cycle-set-type" data-ex="' + exIdx + '" data-set="' + stIdx + '">' + (st.type === "N" ? workNum : st.type) + '</button><span class="section-meta tabular">' + esc(st.prev || "-") + '</span><input type="number" step="0.5" class="set-input" data-action="edit-set" data-ex="' + exIdx + '" data-set="' + stIdx + '" data-field="kg" value="' + st.kg + '"><input type="number" class="set-input" data-action="edit-set" data-ex="' + exIdx + '" data-set="' + stIdx + '" data-field="reps" value="' + st.reps + '"><input type="number" step="0.5" min="5" max="10" class="set-input hevy-rpe-col" data-action="edit-set" data-ex="' + exIdx + '" data-set="' + stIdx + '" data-field="rpe" value="' + st.rpe + '"><div style="text-align:center;"><input type="checkbox" class="check-box" data-action="toggle-set" data-ex="' + exIdx + '" data-set="' + stIdx + '" ' + (st.done ? "checked" : "") + '></div></div>';
                  }).join("") +
                  '<div style="margin-top:8px;"><button type="button" class="btn btn-subtle btn-sm" data-action="add-set-row" data-ex="' + exIdx + '">+ Adicionar série</button></div>' +
                '</div>'
              ) : '') +
            '</div>'
          );
        }).join("");
      }

      var recentLogsHtml = (w.sessionLogs && w.sessionLogs.length)
        ? '<section class="surface"><div class="section-head"><h2 class="section-title">Histórico de sessões</h2><span class="section-meta">' + w.sessionLogs.length + ' recentes</span></div><div class="list-stack">' +
            w.sessionLogs.slice(0, 4).map(function (lg) {
              return '<div class="list-row"><div><div style="font-weight:600;color:var(--text-primary);font-size:var(--text-sm);">' + esc(lg.title) + '</div><div class="section-meta">' + esc(lg.date) + ' · ' + esc(lg.duration) + '</div></div><div style="text-align:right;"><div class="tabular text-gold" style="font-weight:700;font-size:var(--text-sm);">' + Number(lg.volumeKg || 0).toLocaleString("pt-BR") + ' kg</div>' + (lg.prs > 0 ? '<div class="section-meta delta-up">' + lg.prs + ' PR</div>' : '<div class="section-meta">Concluído</div>') + '</div></div>';
            }).join("") +
          '</div></section>'
        : '';

      daySheetHtml =
        sessionBarHtml +
        '<div class="workout-main-layout">' +
          '<section class="surface">' +
            '<div class="section-head">' +
              '<div><h2 class="section-title">' + esc(activeDayFull) + ' · ' + esc(activeDay.title) + '</h2><div class="section-meta">' + esc(activeDay.prescribedBy) + (activeDay.focus ? ' · ' + esc(activeDay.focus) : '') + (activeDay.durationEst ? ' · ' + esc(activeDay.durationEst) : '') + '</div></div>' +
              (!activeIsRest ? '<button type="button" class="btn btn-subtle btn-sm" data-action="toggle-expand-all-ex">' + (allExpanded ? "Recolher todas" : "Expandir todas") + '</button>' : '') +
            '</div>' +
            '<div>' + exercisesBodyHtml + '</div>' +
          '</section>' +
          '<aside class="workout-sticky-side">' +
            '<section class="surface"><div class="segmented" style="margin-bottom:10px;width:100%;justify-content:space-between;"><button type="button" class="segmented-btn ' + (s.ui.workoutSideTab === "prog" ? "is-active" : "") + '" style="flex:1;" data-action="set-workout-side" data-value="prog">Progressão</button><button type="button" class="segmented-btn ' + (s.ui.workoutSideTab === "vol" ? "is-active" : "") + '" style="flex:1;" data-action="set-workout-side" data-value="vol">Volume Sem.</button><button type="button" class="segmented-btn ' + (s.ui.workoutSideTab === "fisio" ? "is-active" : "") + '" style="flex:1;" data-action="set-workout-side" data-value="fisio">Fisio EVA</button></div>' + sideHtml + '</section>' +
            recentLogsHtml +
          '</aside>' +
        '</div>';
    } else {
      var activeDaysCount = dayKeys.filter(function (dk) { return w.days[dk] && w.days[dk].exercises && w.days[dk].exercises.length > 0; }).length;
      var restDaysCount = dayKeys.length - activeDaysCount;
      var totalWeekExercises = dayKeys.reduce(function (acc, dk) { return acc + ((w.days[dk] && w.days[dk].exercises) ? w.days[dk].exercises.length : 0); }, 0);
      daySheetHtml =
        '<div class="surface-tint" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
          '<div><strong style="color:var(--text-primary);">Mapa completo da semana · ' + esc(w.planName) + '</strong><div class="section-meta">' + activeDaysCount + ' dias com treino prescrito · ' + restDaysCount + ' dia(s) de descanso · ' + totalWeekExercises + ' aparelhos/exercícios na semana</div></div>' +
          '<span class="status-cell status-ok">ACWR ' + p.performance.acwr + ' · Liberação Fisio ativa</span>' +
        '</div>' +
        '<div class="week-overview-grid">' +
          dayKeys.map(function (dk) {
            var d = w.days[dk];
            var dFull = d.dayFull || d.dayShort;
            var dSplit = d.splitCode || (d.exercises.length ? d.title.split(":")[0] : "Sem treino");
            var dFocus = d.shortFocus || d.focus || "";
            var dRest = typeof d.isRest === "boolean" ? d.isRest : d.exercises.length === 0;
            var dStats = Data.computeDayStats(d);
            var statusPill = dRest
              ? '<span class="status-cell status-neutral">Sem treino</span>'
              : (d.status === "done"
                ? '<span class="status-cell status-ok">Concluído (' + dStats.doneSets + '/' + dStats.totalSets + ')</span>'
                : (d.status === "today"
                  ? '<span class="status-cell status-info">Treino de hoje</span>'
                  : '<span class="status-cell status-neutral">Previsto</span>'));
            return (
              '<section class="surface week-overview-card ' + (dRest ? "is-rest-card" : "") + '">' +
                '<div class="section-head" style="margin-bottom:4px;">' +
                  '<div><h2 class="section-title">' + esc(dFull) + ' · <span class="text-gold">' + esc(dSplit) + '</span></h2><div class="section-meta">' + esc(dFocus) + (d.durationEst && !dRest ? ' · ' + esc(d.durationEst) : '') + '</div></div>' +
                  '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' + statusPill + '<button type="button" class="btn ' + (dRest ? "btn-subtle" : "btn-secondary") + ' btn-sm" data-action="open-day-to-train" data-day="' + dk + '">' + (dRest ? "Ver dia" : "Treinar este dia") + '</button></div>' +
                '</div>' +
                '<div class="section-meta" style="margin-bottom:4px;">' + esc(d.prescribedBy) + '</div>' +
                (dRest
                  ? '<div class="surface-tint">Descanso programado. Sem treino de força neste dia; mantenha hidratação, sono profundo e caminhada leve em Zona 1.</div>'
                  : '<div class="list-stack">' + d.exercises.map(function (ex, idx) {
                      var targetSet = ex.sets[ex.sets.length - 1] || ex.sets[0];
                      var loadTxt = targetSet && Number(targetSet.kg) > 0 ? (targetSet.kg + ' kg') : esc(ex.repRange);
                      var exDone = ex.sets.filter(function (st) { return st.done; }).length;
                      return (
                        '<div class="list-row" style="padding:6px 0;">' +
                          '<div style="min-width:0;"><div style="font-weight:600;color:var(--text-primary);font-size:var(--text-sm);">' + (idx + 1) + '. ' + esc(ex.name) + '</div><div class="section-meta">' + esc(ex.equipment || "Academia") + ' · ' + esc(ex.muscle) + '</div></div>' +
                          '<div style="text-align:right;flex-shrink:0;"><div class="tabular" style="font-weight:700;font-size:var(--text-sm);color:var(--text-primary);">' + ex.sets.length + 'x ' + esc(ex.repRange) + '</div><div class="section-meta tabular">' + loadTxt + (exDone > 0 ? ' · ' + exDone + '/' + ex.sets.length + ' ok' : '') + '</div></div>' +
                        '</div>'
                      );
                    }).join("") + '</div>') +
              '</section>'
            );
          }).join("") +
        '</div>';
    }

    return (
      renderQuickMobilePillStrip() +
      renderModulePhotoHero({
        imgDark: "assets/hero-gym.jpg",
        imgLight: "assets/hero-gym-light.jpg",
        kicker: "ACADEMIA & PERFORMANCE",
        title: "Treinos e Cargas",
        subtitle: esc(w.planName) + " · Teto Cardio &lt;= " + p.trainingHrMax + " bpm · Fisio: " + esc(p.physiotherapy.clearanceStatus),
        actionsHtml: '<div class="segmented" role="tablist" aria-label="Modo de visualização dos treinos"><button type="button" class="segmented-btn ' + (viewMode === "dia" ? "is-active" : "") + '" data-action="set-workout-view" data-value="dia">Treino do dia</button><button type="button" class="segmented-btn ' + (viewMode === "semana" ? "is-active" : "") + '" data-action="set-workout-view" data-value="semana">Semana</button></div>'
      }) +
      weekBoardHtml +
      daySheetHtml +
      (window.EncorpeiClinical ? window.EncorpeiClinical.renderPatientTrainingEnhancement(s) : '')
    );
  }

  function renderPatientCorpo() {
    var s = Data.state, p = s.patient, firstA = p.bodyAssessments[0], lastA = p.bodyAssessments[p.bodyAssessments.length - 1];
    var proj = Data.computeWeightGoalProjection(p), idx = Data.computeClinicalIndices(p), lostKg = (p.weightStartKg - p.weightCurrentKg).toFixed(1);
    var v360 = Data.computeVision360Stats(s);
    var mm = p.muscleMap || { trunkKg: 17.6, legsKg: 12.8, armsKg: 4.9, symmetryPct: 98, leanTotalKg: 67.2, muscleGoalKg: 40.0 };
    var musclePctGoal = Math.min(100, Math.round((lastA.skeletalMuscleKg / Math.max(1, mm.muscleGoalKg)) * 100));
    var weeklyVol = Data.computeWeeklyMuscleVolume(p.workouts);
    var compChartHtml = s.ui.bodyCompView === "barras" ? Charts.renderBodyGroupedBars(p.bodyAssessments)
      : (s.ui.bodyCompView === "gordura" ? Charts.renderPremiumLineChart(p.bodyAssessments.map(function (a) { return { label: a.date.slice(0, 5), value: a.bodyFatPct, sub: "VAT " + a.vatCm2 + " cm²" }; }), { height: 200, unit: "%", color: "warn" })
        : '<div class="grid-3" style="gap:10px;padding:12px 0;"><div class="surface-tint"><div class="metric-label">DMO Total</div><div class="metric-value tabular text-gold">' + lastA.bmdTotal.toFixed(2) + ' g/cm²</div><div class="section-meta delta-up">T-Score +' + lastA.tScoreLumbar.toFixed(1) + '</div></div><div class="surface-tint"><div class="metric-label">ALM/h²</div><div class="metric-value tabular">' + lastA.almIndex.toFixed(1) + '</div><div class="section-meta delta-up">Reserva ótima</div></div><div class="surface-tint"><div class="metric-label">VAT / TMB</div><div class="metric-value tabular">' + lastA.vatCm2 + ' cm²</div><div class="section-meta">TMB ' + lastA.bmrKcal + ' kcal</div></div></div>');
    var compRows = [{ label: "Peso corporal", key: "weight", unit: "kg", good: "lower" }, { label: "% Gordura", key: "bodyFatPct", unit: "%", good: "lower" }, { label: "Massa muscular", key: "skeletalMuscleKg", unit: "kg", good: "higher" }, { label: "Massa gorda", key: "fatMassKg", unit: "kg", good: "lower" }, { label: "VAT Visceral", key: "vatCm2", unit: "cm²", good: "lower" }, { label: "DMO Óssea", key: "bmdTotal", unit: "g/cm²", good: "higher" }];
    var circRows = [{ label: "Cintura", key: "waistCm", unit: "cm", good: "lower" }, { label: "Abdômen", key: "abdomenCm", unit: "cm", good: "lower" }, { label: "Quadril", key: "hipCm", unit: "cm", good: "lower" }, { label: "Tórax", key: "chestCm", unit: "cm", good: "higher" }, { label: "Braço D", key: "armCm", unit: "cm", good: "higher" }, { label: "Coxa D", key: "thighCm", unit: "cm", good: "higher" }];
    var activeRows = s.ui.bodyTableTab === "circ" ? circRows : compRows;

    return (
      renderModulePhotoHero({
        imgDark: "assets/hero-runner-diagonal.jpg",
        imgLight: "assets/hero-runner-diagonal-light.jpg",
        kicker: "METAS, COMPOSIÇÃO & MASSA MUSCULAR",
        title: "Evolução Corporal",
        subtitle: "Meta CEO 360º: " + esc(v360.goal.label) + " · Idade biológica " + idx.bioAge + " anos · IMC " + idx.bmi + " · RCE " + idx.rce,
        actionsHtml: '<button type="button" class="btn btn-primary btn-sm" data-action="open-dexa-modal">Subir DEXA (IA)</button><button type="button" class="btn btn-secondary btn-sm" data-action="open-manual-assessment">Avaliação manual</button><button type="button" class="btn btn-subtle btn-sm" data-action="open-edit-goal">Editar meta</button>'
      }) +
      '<div class="grid-4">' +
        '<div class="surface surface-tight"><div class="metric-label">Peso atual</div><div class="metric-value tabular">' + p.weightCurrentKg.toFixed(1) + ' kg</div><div class="section-meta delta-up">-' + lostKg + ' kg desde início</div></div>' +
        '<div class="surface surface-tight"><div class="metric-label">Meta (' + p.weightGoalKg.toFixed(1) + ' kg · ' + esc(v360.goal.short) + ')</div><div class="metric-value tabular text-gold">' + (proj.remainingKg > 0 ? "Faltam " + proj.remainingKg.toFixed(1) + " kg" : "Atingida") + '</div><div class="section-meta">' + proj.progressPct + '% concluído · ' + esc(proj.etaDateLabel) + '</div></div>' +
        '<div class="surface surface-tight"><div class="metric-label">Massa muscular esquelética</div><div class="metric-value tabular delta-up">' + lastA.skeletalMuscleKg.toFixed(1) + ' kg</div><div class="section-meta delta-up">+' + (lastA.skeletalMuscleKg - firstA.skeletalMuscleKg).toFixed(1) + ' kg · Meta ' + mm.muscleGoalKg.toFixed(1) + ' kg</div></div>' +
        '<div class="surface surface-tight"><div class="metric-label">% Gordura / Visceral</div><div class="metric-value tabular">' + lastA.bodyFatPct.toFixed(1) + '% · VAT ' + lastA.vatCm2 + '</div><div class="section-meta">ALM/h² ' + lastA.almIndex.toFixed(1) + ' · RCE ' + idx.rce + '</div></div>' +
      '</div>' +

      /* MAPA DE MASSA MUSCULAR & GRUPOS MUSCULARES */
      '<div class="grid-2">' +
        '<section class="surface ep-photo-card">' +
          '<img class="ep-card-bg" src="' + themedImg("assets/hero-gym.jpg", "assets/hero-gym-light.jpg") + '" alt="" aria-hidden="true">' +
          '<div class="ep-card-scrim" aria-hidden="true"></div>' +
          '<div class="ep-card-body">' +
            '<div class="section-head"><div><h2 class="section-title">Mapa de Massa Muscular (Segmentar)</h2><span class="section-meta">Distribuição DEXA / InBody · Simetria D/E ' + mm.symmetryPct + '%</span></div><span class="status-cell status-ok">' + musclePctGoal + '% meta muscular</span></div>' +
            '<div class="muscle-map-grid">' +
              '<div class="surface-tint"><div class="metric-label">Tronco & Core</div><div class="metric-value tabular text-gold">' + mm.trunkKg.toFixed(1) + ' kg</div><div class="section-meta">Peito, costas e abdômen</div></div>' +
              '<div class="surface-tint"><div class="metric-label">Pernas & Glúteos</div><div class="metric-value tabular delta-up">' + mm.legsKg.toFixed(1) + ' kg</div><div class="section-meta">Quadríceps, posteriores e glúteos</div></div>' +
              '<div class="surface-tint"><div class="metric-label">Braços & Ombros</div><div class="metric-value tabular">' + mm.armsKg.toFixed(1) + ' kg</div><div class="section-meta">Deltóides, bíceps e tríceps</div></div>' +
              '<div class="surface-tint"><div class="metric-label">Massa Magra Total</div><div class="metric-value tabular">' + lastA.leanMassTotalKg.toFixed(1) + ' kg</div><div class="section-meta">TMB ' + lastA.bmrKcal + ' kcal/dia</div></div>' +
            '</div>' +
            '<div style="margin-top:10px;"><div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:4px;"><span>Progresso de massa muscular</span><strong class="tabular text-gold">' + lastA.skeletalMuscleKg.toFixed(1) + ' / ' + mm.muscleGoalKg.toFixed(1) + ' kg</strong></div><div class="progress-track"><div class="progress-fill is-ok" style="width:' + musclePctGoal + '%;"></div></div></div>' +
          '</div>' +
        '</section>' +
        '<section class="surface">' +
          '<div class="section-head"><div><h2 class="section-title">Estímulo por Grupo Muscular (Semana)</h2><span class="section-meta">Conexão direta entre seus treinos e ganho de massa magra</span></div><button type="button" class="btn btn-subtle btn-sm" data-patient-page="treinos">Abrir treinos</button></div>' +
          Charts.renderMuscleVolumeBars(weeklyVol) +
        '</section>' +
      '</div>' +

      '<div class="grid-2">' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Jornada até a meta (' + p.weightGoalKg.toFixed(1) + ' kg)</h2><button type="button" class="btn btn-subtle btn-sm" data-action="open-add-weight">+ Peso</button></div>' + Charts.renderWeightGoalChart(p.weightHistory, p.weightGoalKg, proj) + '<div class="goal-meter"><div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:5px;"><span>Início ' + p.weightStartKg.toFixed(1) + ' kg</span><strong class="text-gold">' + proj.progressPct + '% · Faltam ' + proj.remainingKg.toFixed(1) + ' kg</strong><span>Meta ' + p.weightGoalKg.toFixed(1) + ' kg</span></div><div class="progress-track"><div class="progress-fill is-ok" style="width:' + proj.progressPct + '%;"></div></div></div></section>' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Composição corporal e DEXA</h2><div class="segmented"><button type="button" class="segmented-btn ' + (s.ui.bodyCompView === "barras" ? "is-active" : "") + '" data-action="set-body-view" data-value="barras">Músculo/Gord.</button><button type="button" class="segmented-btn ' + (s.ui.bodyCompView === "gordura" ? "is-active" : "") + '" data-action="set-body-view" data-value="gordura">% Gord.</button><button type="button" class="segmented-btn ' + (s.ui.bodyCompView === "dexa" ? "is-active" : "") + '" data-action="set-body-view" data-value="dexa">DEXA</button></div></div>' + compChartHtml + '</section>' +
      '</div>' +
      '<section class="surface"><div class="section-head"><h2 class="section-title">Histórico das avaliações (' + p.bodyAssessments.length + ')</h2><div class="segmented"><button type="button" class="segmented-btn ' + (s.ui.bodyTableTab === "comp" ? "is-active" : "") + '" data-action="set-body-table" data-value="comp">Composição e DEXA</button><button type="button" class="segmented-btn ' + (s.ui.bodyTableTab === "circ" ? "is-active" : "") + '" data-action="set-body-table" data-value="circ">Circunferências</button></div></div>' +
        '<div class="desktop-table-only table-wrap"><table class="data-table"><thead><tr><th>Métrica</th>' + p.bodyAssessments.map(function (a) { return '<th>' + esc(a.date) + '</th>'; }).join("") + '<th>Variação</th></tr></thead><tbody>' + activeRows.map(function (row) { var diff = lastA[row.key] - firstA[row.key], sign = diff > 0 ? "+" : "", isGood = (row.good === "lower" && diff <= 0) || (row.good === "higher" && diff >= 0); return '<tr><td style="font-weight:600;">' + row.label + '</td>' + p.bodyAssessments.map(function (a) { return '<td>' + a[row.key] + ' ' + row.unit + '</td>'; }).join("") + '<td class="' + (isGood ? "delta-up" : "delta-warn") + '">' + sign + diff.toFixed(1) + ' ' + row.unit + '</td></tr>'; }).join("") + '</tbody></table></div>' +
        '<div class="mobile-cards-only">' + activeRows.map(function (row) { var diff = lastA[row.key] - firstA[row.key], sign = diff > 0 ? "+" : "", isGood = (row.good === "lower" && diff <= 0) || (row.good === "higher" && diff >= 0); return '<div class="mobile-bio-card"><div style="display:flex;justify-content:space-between;"><span style="font-weight:600;">' + row.label + '</span><strong class="tabular">' + lastA[row.key] + ' ' + row.unit + '</strong></div><div style="display:flex;justify-content:space-between;font-size:12.5px;margin-top:3px;"><span class="section-meta">Início: ' + firstA[row.key] + ' ' + row.unit + '</span><span class="' + (isGood ? "delta-up" : "delta-warn") + '">' + sign + diff.toFixed(1) + ' ' + row.unit + '</span></div></div>'; }).join("") + '</div>' +
      '</section>' +
      (window.EncorpeiLifestyle ? window.EncorpeiLifestyle.renderLongevityWhatIfAndPhotos(s) : '')
    );
  }

  function renderPatientExames() {
    var s = Data.state, p = s.patient, idx = Data.computeClinicalIndices(p);
    var allBio = p.labs.biomarkers;
    var inTarget = allBio.filter(function (b) { return Data.evaluateBiomarker(b).inDoctorRange; });
    var outTarget = allBio.filter(function (b) { return !Data.evaluateBiomarker(b).inDoctorRange; });
    var list = allBio.filter(function (b) { var ev = Data.evaluateBiomarker(b); return s.ui.labFilter === "fora" ? !ev.inDoctorRange : (s.ui.labFilter === "melhorou" ? ev.trend === "Melhorou" : true); });
    var selected = allBio.find(function (b) { return b.id === s.ui.selectedBiomarkerId; }) || allBio[0], selEval = Data.evaluateBiomarker(selected), selSign = selEval.delta > 0 ? "+" : "";
    var files = p.labs.uploadedFiles || [];

    return (
      renderModulePhotoHero({
        imgDark: "assets/doctor-fullbleed-dark.jpg",
        imgLight: "assets/doctor-fullbleed-light.jpg",
        kicker: "EXAMES, UPLOAD/DOWNLOAD & LEITURA IA",
        title: "Meus Exames",
        subtitle: 'Suba seu PDF ou foto de exame, faça download a qualquer hora e receba a leitura clara do que está acontecendo no seu corpo.',
        actionsHtml: '<button type="button" class="btn btn-primary btn-sm" data-action="download-lab-summary">↓ Baixar leitura IA</button><button type="button" class="btn btn-secondary btn-sm" data-action="simulate-ocr-exam">' + (p.labs.hasSimulatedNewExam ? "Jan/27 importado ✓" : "Simular exame Jan/27") + '</button>'
      }) +

      /* 1. AI PLAIN-LANGUAGE READING: WHAT IS HAPPENING IN YOUR EXAMS */
      '<section class="ai-block lab-ai-verdict">' +
        '<div class="section-head">' +
          '<div><div class="v360-kicker">LEITURA INTELIGENTE DOS SEUS EXAMES</div><h2 class="section-title" style="margin-top:2px;">O que está acontecendo com você hoje</h2></div>' +
          '<span class="status-cell ' + (outTarget.length ? "status-warn" : "status-ok") + '">' + inTarget.length + '/' + allBio.length + ' no alvo médico</span>' +
        '</div>' +
        '<div class="grid-3" style="gap:10px;">' +
          '<div class="surface-tint">' +
            '<strong class="delta-up">✓ Pontos fortes (' + inTarget.length + ' marcadores)</strong>' +
            '<p class="section-meta" style="margin-top:4px;line-height:1.45;">Glicemia, HbA1c e HOMA-IR (' + idx.homaIr + ') estão excelentes, mostrando ótima sensibilidade à insulina. Inflamação (PCR-us) baixa e hormônios/vitaminas no alvo.</p>' +
          '</div>' +
          '<div class="surface-tint" style="border-color:rgba(232,166,68,0.38);">' +
            '<strong class="delta-warn">⚠ Pontos de atenção (' + outTarget.length + ')</strong>' +
            '<p class="section-meta" style="margin-top:4px;line-height:1.45;">' + (outTarget.length ? outTarget.map(function (b) { return b.name + ' (' + Data.evaluateBiomarker(b).current.value + ' ' + b.unit + ' · alvo ' + Data.formatRange(b.doctorMin, b.doctorMax, b.unit) + ')'; }).join(" · ") + '. Já melhoraram bastante, mas pedem revisão médica.' : 'Todos os biomarcadores estão dentro do alvo rigoroso definido pelo seu médico!') + '</p>' +
          '</div>' +
          '<div class="surface-tint">' +
            '<strong class="text-gold">→ Próxima conduta sugerida</strong>' +
            '<p class="section-meta" style="margin-top:4px;line-height:1.45;">Compartilhe este relatório com seu Cardiologista/Endocrinologista na consulta e mantenha proteína, fibras e treino aeróbio Z2 constantes.</p>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 2. UPLOAD REAL LAB FILES + DOWNLOAD VAULT */
      '<section class="surface">' +
        '<div class="section-head">' +
          '<div><h2 class="section-title">Central de Laudos · Subir e Baixar Exames (' + files.length + ')</h2><span class="section-meta">Envie PDF ou foto do laboratório · a IA lê e entrega o resumo automaticamente</span></div>' +
          '<label class="btn btn-primary btn-sm" style="cursor:pointer;">↑ Subir exame (PDF / Foto)<input type="file" id="lab-file-upload" accept=".pdf,image/*,.txt,.csv" style="display:none;"></label>' +
        '</div>' +
        '<div class="lab-vault-list">' +
          files.map(function (fl) {
            return (
              '<div class="lab-vault-row">' +
                '<div style="flex:1;min-width:0;">' +
                  '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                    '<strong style="font-size:0.92rem;">' + esc(fl.name) + '</strong>' +
                    '<span class="status-cell status-ok">' + esc(fl.status || "Lido pela IA") + '</span>' +
                  '</div>' +
                  '<div class="section-meta" style="margin-top:2px;">' + esc(fl.lab) + ' · ' + esc(fl.date) + ' · ' + (fl.markersCount || 10) + ' biomarcadores lidos</div>' +
                  '<p class="section-meta" style="margin-top:5px;line-height:1.44;color:var(--text-secondary);">' + esc(fl.summary) + '</p>' +
                '</div>' +
                '<div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">' +
                  '<button type="button" class="btn btn-secondary btn-sm" data-action="download-lab-file" data-id="' + esc(fl.id) + '">↓ Download</button>' +
                '</div>' +
              '</div>'
            );
          }).join("") +
        '</div>' +
      '</section>' +

      /* 3. DETAILED BIOMARKERS TABLE + INTERACTIVE CHART */
      '<div class="cockpit-split-eq">' +
        '<section class="surface">' +
          '<div class="section-head"><h2 class="section-title">Biomarcadores (' + list.length + ')</h2><div class="segmented"><button type="button" class="segmented-btn ' + (s.ui.labFilter === "todos" ? "is-active" : "") + '" data-action="set-lab-filter" data-value="todos">Todos</button><button type="button" class="segmented-btn ' + (s.ui.labFilter === "fora" ? "is-active" : "") + '" data-action="set-lab-filter" data-value="fora">Fora alvo</button><button type="button" class="segmented-btn ' + (s.ui.labFilter === "melhorou" ? "is-active" : "") + '" data-action="set-lab-filter" data-value="melhorou">Melhoraram</button></div></div>' +
          '<div class="desktop-table-only scroll-box-tall"><table class="data-table"><thead><tr><th>Biomarcador</th><th>Ant.</th><th>Atual</th><th>Alvo Médico</th><th>Status</th></tr></thead><tbody>' +
            list.map(function (m) { var ev = Data.evaluateBiomarker(m); return '<tr class="is-selectable ' + (m.id === selected.id ? "is-selected" : "") + '" data-action="select-biomarker" data-id="' + m.id + '"><td style="font-weight:600;">' + esc(m.name) + '</td><td class="section-meta">' + ev.previous.value + '</td><td style="font-weight:700;">' + ev.current.value + ' ' + esc(m.unit) + '</td><td class="text-gold">' + esc(Data.formatRange(m.doctorMin, m.doctorMax, m.unit)) + '</td><td><span class="status-cell status-' + ev.statusCode + '">' + esc(ev.statusLabel) + '</span></td></tr>'; }).join("") +
          '</tbody></table></div><div class="mobile-cards-only">' +
            list.map(function (m) { var ev = Data.evaluateBiomarker(m); return '<div class="mobile-bio-card ' + (m.id === selected.id ? "is-selected" : "") + '" data-action="select-biomarker" data-id="' + m.id + '"><div style="display:flex;justify-content:space-between;gap:8px;"><strong>' + esc(m.name) + '</strong><span class="status-cell status-' + ev.statusCode + '">' + esc(ev.statusLabel) + '</span></div><div style="display:flex;justify-content:space-between;margin-top:4px;"><strong class="tabular text-gold">' + ev.current.value + ' ' + esc(m.unit) + '</strong><span class="section-meta">Alvo: ' + esc(Data.formatRange(m.doctorMin, m.doctorMax, m.unit)) + '</span></div></div>'; }).join("") +
          '</div></section>' +
        '<section class="surface"><div class="section-head"><div><h2 class="section-title">' + esc(selected.name) + '</h2><div class="section-meta">' + esc(selEval.trend) + ' (' + selSign + selEval.pct.toFixed(0) + '% vs. ' + esc(selEval.previous.date) + ') · Alvo clínico definido por ' + esc(selected.doctorOwner) + ' (somente leitura)</div></div><span class="status-cell status-' + selEval.statusCode + '">' + esc(selEval.statusLabel) + '</span></div>' + Charts.renderRangeGauge(selected) + Charts.renderLabPremiumChart(selected) +
          '<div class="grid-3" style="gap:8px;margin-top:10px;"><div class="surface-tint"><div class="metric-label">HOMA-IR</div><div class="metric-value tabular delta-up" style="font-size:1.1rem;">' + idx.homaIr + '</div></div><div class="surface-tint"><div class="metric-label">TG / HDL</div><div class="metric-value tabular delta-up" style="font-size:1.1rem;">' + idx.tgHdl + '</div></div><div class="surface-tint"><div class="metric-label">Padrão Lab</div><div class="metric-value tabular" style="font-size:1rem;">' + esc(Data.formatRange(selected.labMin, selected.labMax, "")) + '</div></div></div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:10px;flex-wrap:wrap;"><span class="section-meta">Apenas seu médico altera alvos clínicos.</span><button type="button" class="btn btn-subtle btn-sm" data-action="request-target-review" data-id="' + selected.id + '">Solicitar revisão ao médico</button></div></section>' +
      '</div>' +
      (window.EncorpeiClinical ? window.EncorpeiClinical.renderLabAiChatAndNotes(s) : '')
    );
  }

  function renderPatientRemedios() {
    var p = Data.state.patient;
    var usesMeds = p.usesMedications !== false;
    var meds = p.medsAndSupps.filter(function (m) { return m.kind === "medicamento"; });
    var supps = p.medsAndSupps.filter(function (m) { return m.kind === "suplemento"; });
    function rList(items) {
      return items.map(function (m) {
        var low = m.stockLeft <= 7;
        return '<div class="list-row"><label class="check-row"><input type="checkbox" class="check-box" data-action="toggle-med" data-id="' + m.id + '" ' + (m.taken ? "checked" : "") + '><div><div class="' + (m.taken ? "is-done-text" : "") + '" style="font-weight:600;">' + esc(m.name) + '</div><div class="section-meta">' + esc(m.schedule) + ' · ' + m.adherence30d + '% (30d)</div></div></label><span class="status-cell ' + (low ? "status-warn" : "status-ok") + '">' + m.stockLeft + ' ' + esc(m.unit) + '</span></div>';
      }).join("");
    }
    return (
      renderModulePhotoHero({
        imgDark: "assets/app-supplements-dark.jpg",
        imgLight: "assets/app-supplements-light.jpg",
        kicker: "MEDICAÇÃO & SUPLEMENTAÇÃO DE PRECISÃO",
        title: "Remédios & Suplementos",
        subtitle: usesMeds ? "Controle de prescrições contínuas, estoque e suplementação diária integrada ao jejum e exames." : "Modo sem medicamentos contínuos ativo · Foco total em suplementação esportiva, longevidade e eletrólitos.",
        actionsHtml: '<button type="button" class="btn btn-primary btn-sm" data-action="open-add-med">+ Adicionar item</button>'
      }) +
      '<section class="surface" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
        '<div><strong style="font-size:0.95rem;">Você faz uso de medicamentos contínuos?</strong><div class="section-meta">Alterne a qualquer momento: o app adapta sua tela inicial e o alerta de jejum automaticamente.</div></div>' +
        '<div class="segmented" role="group" aria-label="Uso de medicamentos contínuos">' +
          '<button type="button" class="segmented-btn ' + (usesMeds ? "is-active" : "") + '" data-action="set-uses-meds" data-value="1">Tomo remédios + suplementos</button>' +
          '<button type="button" class="segmented-btn ' + (!usesMeds ? "is-active" : "") + '" data-action="set-uses-meds" data-value="0">Não tomo remédios (só suplementação)</button>' +
        '</div>' +
      '</section>' +
      '<div class="' + (usesMeds ? "cockpit-3" : "grid-2") + '">' +
        (usesMeds
          ? '<section class="surface"><div class="section-head"><h2 class="section-title">Medicamentos contínuos</h2><span class="status-cell status-info">' + meds.length + ' itens</span></div><div class="list-stack">' + rList(meds) + '</div></section>'
          : '') +
        '<section class="surface ep-photo-card">' +
          '<img class="ep-card-bg" src="' + themedImg("assets/app-supplements-dark.jpg", "assets/app-supplements-light.jpg") + '" alt="" aria-hidden="true">' +
          '<div class="ep-card-scrim" aria-hidden="true"></div>' +
          '<div class="ep-card-body">' +
            '<div class="section-head"><h2 class="section-title">Suplementação de precisão</h2><span class="status-cell status-ok">' + supps.length + ' itens</span></div>' +
            '<div class="list-stack">' + rList(supps) + '</div>' +
          '</div>' +
        '</section>' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Tolerância e observações</h2></div><div class="list-stack" style="margin-bottom:10px;">' + p.sideEffects.map(function (se) { return '<div class="list-row"><div><strong>' + esc(se.date) + '</strong> · ' + esc(se.note) + '</div></div>'; }).join("") + '</div><form id="side-effect-form" style="display:flex;flex-direction:column;gap:8px;"><input type="text" id="side-effect-input" class="input" placeholder="Registrar sintoma ou observação..."><button type="submit" class="btn btn-secondary btn-sm">Registrar</button></form></section>' +
      '</div>'
    );
  }

  function renderPatientBemEstar() {
    var s = Data.state, p = s.patient, wb = p.wellbeing, cgs = p.caregivers || [];
    var careMode = s.ui.patientCareMode || "team";
    var supportHubHtml =
      '<section class="app2-care-hub">' +
        '<div class="app2-care-hub-copy">' +
          '<div class="app2-kicker-gold">Suporte Médico Sempre à Mão · 3 Níveis</div>' +
          '<h2 class="app2-hero-headline">' + (careMode === "team" ? "Sua equipe acompanha você em tempo real." : "Conecte um especialista sempre que precisar.") + '</h2>' +
          '<p class="section-meta" style="max-width:62ch;">' + (careMode === "team"
            ? "Fale com seus especialistas anexando automaticamente HRV, sono, treinos e exames, ou acione a triagem de sinais de alarme e 192 imediatamente."
            : "Você usa o app livremente no Modo Solo B2C e pode ativar um médico, nutricionista ou personal da Rede Encorpei (mensal, semestral ou anual) em 1 toque.") + '</p>' +
        '</div>' +
        '<div class="header-controls">' +
          '<div class="segmented" role="group" aria-label="Alternar modo de acompanhamento">' +
            '<button type="button" class="segmented-btn ' + (careMode === "team" ? "is-active" : "") + '" data-action="set-patient-care-mode" data-value="team">Com médico</button>' +
            '<button type="button" class="segmented-btn ' + (careMode === "solo" ? "is-active" : "") + '" data-action="set-patient-care-mode" data-value="solo">Modo Solo B2C</button>' +
          '</div>' +
          '<button type="button" class="btn btn-primary btn-sm" data-action="open-medical-support">Abrir Suporte Médico</button>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-action="open-monthly-report">Relatório PDF</button>' +
          '<button type="button" class="btn btn-danger-ghost btn-sm" data-action="open-emergency">Emergência 192</button>' +
        '</div>' +
      '</section>';

    var cgHtml =
      '<section class="surface"><div class="section-head"><div><h2 class="section-title">Modo Cuidador · Familiar (Somente leitura · LGPD)</h2><span class="section-meta">Convide esposa, filho ou cuidador com acesso revogável em 1 clique.</span></div><div style="display:flex;gap:7px;flex-wrap:wrap;">' +
        (cgs.length ? '<button type="button" class="btn btn-subtle btn-sm" data-action="open-caregiver-preview">Ver tela do Cuidador</button>' : '') +
        '<button type="button" class="btn btn-primary btn-sm" data-action="open-add-caregiver">Convidar familiar</button>' +
      '</div></div>' +
      (cgs.length === 0 ? '<div class="surface-tint">Nenhum familiar vinculado no momento.</div>' : '<div class="list-stack">' + cgs.map(function (cg) {
        function csw(sc, lbl) { return '<label class="check-row" style="font-size:12.5px;"><input type="checkbox" class="check-box" data-action="toggle-caregiver-scope" data-cg="' + cg.id + '" data-scope="' + sc + '" ' + (cg.scopes[sc] ? "checked" : "") + '><span>' + lbl + '</span></label>'; }
        return '<div class="list-row" style="flex-wrap:wrap;gap:10px;"><div><strong>' + esc(cg.name) + '</strong> <span class="section-meta">· ' + esc(cg.relation) + ' · Código ' + esc(cg.inviteCode) + '</span></div><div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">' + csw("remedios", "Remédios") + csw("pressao", "Pressão") + csw("resumo", "Resumo") + '<button type="button" class="btn btn-danger-ghost btn-sm" data-action="revoke-caregiver" data-id="' + cg.id + '">Revogar</button></div></div>';
      }).join("") + '</div>') +
      '</section>';
    return renderQuickMobilePillStrip() + '<div class="page-header"><div><h1 class="page-title">Médico, Equipe, Bem-Estar e Privacidade (LGPD)</h1></div><button type="button" class="btn btn-secondary btn-sm" data-action="simulate-doc-upload">Simular laudo</button></div>' + supportHubHtml + '<div class="cockpit-3"><section class="surface"><div class="section-head"><h2 class="section-title">Check-in diário</h2></div><div style="display:flex;flex-direction:column;gap:8px;"><div><div class="field-label" style="margin-bottom:4px;">Humor (' + wb.todayMood + '/5)</div><div class="mood-scale">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" class="mood-btn ' + (wb.todayMood === n ? "is-active" : "") + '" data-action="set-mood" data-mood="' + n + '">' + n + '</button>'; }).join("") + '</div></div><div><div class="field-label" style="margin-bottom:4px;">Energia (' + wb.todayEnergy + '/5)</div><div class="mood-scale">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" class="mood-btn ' + (wb.todayEnergy === n ? "is-active" : "") + '" data-action="set-energy" data-energy="' + n + '">' + n + '</button>'; }).join("") + '</div></div><div><div class="field-label" style="margin-bottom:4px;">Estresse (' + wb.todayStress + '/5)</div><div class="mood-scale">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" class="mood-btn ' + (wb.todayStress === n ? "is-active" : "") + '" data-action="set-stress" data-stress="' + n + '">' + n + '</button>'; }).join("") + '</div></div></div></section><section class="surface"><div class="section-head"><h2 class="section-title">Humor (7 dias)</h2></div>' + Charts.renderPremiumLineChart(wb.history.map(function (d) { return { label: d.label, value: d.mood }; }), { height: 155, unit: "/5", targetMin: 3.5, targetMax: 5, targetLabel: "Positivo" }) + '</section><section class="surface"><div class="section-head"><h2 class="section-title">Documentos IA</h2></div><div class="list-stack scroll-box" style="max-height:190px;">' + wb.documents.map(function (doc) { return '<div class="list-row" style="align-items:flex-start;"><div><div style="font-weight:700;font-size:13px;">' + esc(doc.title) + '</div><div class="section-meta">' + esc(doc.aiSummary) + '</div></div></div>'; }).join("") + '</div></section></div>' + (window.EncorpeiLifestyle ? (window.EncorpeiLifestyle.renderBreathingAndMentalCheck(s) + window.EncorpeiLifestyle.renderMedicalIdAndPreventiveRadar(s)) : '') + cgHtml + '<section class="surface"><div class="section-head"><h2 class="section-title">Minha Equipe de Saúde e Privacidade (LGPD)</h2></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Profissional</th><th>Exames</th><th>Pulseira</th><th>Nutrição</th><th>Treinos</th><th>Humor</th></tr></thead><tbody>' + p.careTeam.map(function (ct) { function sw(sc) { return '<label class="switch"><input type="checkbox" data-action="toggle-scope" data-ct="' + ct.id + '" data-scope="' + sc + '" ' + (ct.scopes[sc] ? "checked" : "") + '><span class="switch-slider"></span></label>'; } return '<tr><td><strong>' + esc(ct.name) + '</strong> <span class="section-meta">· ' + esc(ct.role) + '</span></td><td>' + sw("exames") + '</td><td>' + sw("wearables") + '</td><td>' + sw("nutricao") + '</td><td>' + sw("treinos") + '</td><td>' + sw("humor") + '</td></tr>'; }).join("") + '</tbody></table></div></section>';
  }

  /* ==================== PROFESSIONAL PAGES (SPECIALTY-DRIVEN RBAC) ==================== */

  function renderProMesa() {
    var s = Data.state, spec = s.ui.proSpecialty, sp = s.specialties[spec], rbac = Data.SPECIALTY_RBAC[spec];
    var activeBrand = Data.getActiveBrand(s);
    var prioritized = s.portfolio.slice().sort(function (a, b) { return portfolioStatusMeta(a.status).rank - portfolioStatusMeta(b.status).rank; });
    return (
      '<div class="page-header">' +
        '<div><h1 class="page-title">Mesa de Controle · ' + esc(sp.label) + '</h1><p class="page-subtitle">' + esc(sp.doctorName) + ' · ' + esc(rbac.focusSummary) + '</p></div>' +
        '<div class="header-controls"><button type="button" class="btn btn-secondary btn-sm" data-action="open-specialty-cta">' + esc(rbac.ctaLabel) + '</button><button type="button" class="btn btn-primary btn-sm" data-action="open-invite-patient">Convidar paciente</button></div>' +
      '</div>' +
      '<div class="wl-mesa-bar">' +
        '<div class="wl-mesa-bar-left">' +
          '<span class="wl-mode-pill ' + (activeBrand.isWhiteLabel ? "is-wl" : "is-b2c") + '">' + (activeBrand.isWhiteLabel ? "White-Label ativo" : "Encorpei Saúde · B2C") + '</span>' +
          '<span class="wl-mesa-bar-txt">' + (activeBrand.isWhiteLabel ? 'Seus pacientes veem <strong>' + esc(activeBrand.name) + '</strong> no login e no app.' : 'Operando com a marca Encorpei Saúde. Ative White-Label para exibir sua clínica.') + '</span>' +
        '</div>' +
        '<div class="wl-mesa-bar-actions">' +
          '<button type="button" class="btn btn-secondary btn-sm" data-pro-page="clinica">Configurar White-Label</button>' +
          '<button type="button" class="btn btn-subtle btn-sm" data-action="preview-wl-patient">Ver App (' + esc((Data.SPECIALTY_PATIENT_PACKS[spec] || {}).shortLabel || "Paciente") + ')</button>' +
        '</div>' +
      '</div>' +
      '<div class="scope-shield"><span><strong>Escopo ' + esc(sp.label) + ' (LGPD):</strong> Dados restritos neste perfil: ' + esc(rbac.hiddenByLgpd.join(" · ")) + '</span><span class="text-gold">RBAC Ativo</span></div>' +
      '<div class="grid-4">' + sp.kpis.map(function (k) { return '<div class="surface surface-tight"><div class="metric-label">' + esc(k.label) + '</div><div class="metric-value tabular text-gold">' + esc(k.value) + '</div><div class="section-meta">' + esc(k.foot) + '</div></div>'; }).join("") + '</div>' +
      '<div class="split-main">' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Semáforo da carteira</h2><span class="section-meta">Silêncio (Sem dados) separado de estabilidade</span></div><div class="list-stack scroll-box-md">' +
          prioritized.map(function (pt) {
            var sm = portfolioStatusMeta(pt.status);
            return '<div class="list-row list-row-clickable" data-action="open-patient-record" data-id="' + pt.id + '"><div style="flex:1;min-width:0;"><strong>' + esc(pt.name) + '</strong> <span class="section-meta">· ' + esc(pt.program) + '</span><div class="section-meta">' + esc(pt.triageReason) + '</div></div><div style="display:flex;align-items:center;gap:10px;"><span class="tabular" style="font-weight:700;">' + (pt.status === "sem_dados" ? "-" : pt.readiness) + '</span><span class="status-cell ' + sm.cls + '">' + sm.label + '</span></div></div>';
          }).join("") +
        '</div></section>' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Alertas prioritários (4 estágios)</h2><button type="button" class="btn btn-subtle btn-sm" data-pro-page="alertas">Ver todos</button></div><div class="list-stack scroll-box-md">' +
          s.alerts.map(function (a) {
            var st = alertStageMeta(a.stage || (a.reviewed ? "resolvido" : "aberto"));
            var catLbl = a.category === "operacional" ? "Operacional" : "Clínico";
            return '<div class="list-row" style="align-items:flex-start;gap:8px;"><div style="flex:1;min-width:0;"><div><strong>' + esc(a.patientName) + '</strong> <span class="section-meta">· ' + catLbl + '</span></div><div class="section-meta">' + esc(a.title) + '</div><div style="margin-top:4px;"><span class="status-cell ' + st.cls + '">' + st.label + '</span></div></div>' + (st.next ? '<button type="button" class="btn btn-secondary btn-sm" data-action="advance-alert-stage" data-id="' + a.id + '">' + st.btn + '</button>' : '') + '</div>';
          }).join("") +
        '</div></section>' +
      '</div>' +
      (window.EncorpeiClinical ? window.EncorpeiClinical.renderWhoopUniteSquadBoard(s) : '')
    );
  }

  function renderProPacientes() {
    var s = Data.state, filtered = s.portfolio.filter(function (pt) { if (s.ui.proStatusFilter !== "todos" && pt.status !== s.ui.proStatusFilter) return false; if (s.ui.proSearch && pt.name.toLowerCase().indexOf(s.ui.proSearch.toLowerCase()) === -1) return false; return true; });
    var desktopTable = '<div class="table-wrap desktop-table-only"><table class="data-table"><thead><tr><th>Paciente</th><th>Programa</th><th>Prontidão</th><th>Wearable</th><th>Adesão</th><th>Status</th><th></th></tr></thead><tbody>' +
      filtered.map(function (pt) { var sm = portfolioStatusMeta(pt.status); return '<tr class="is-selectable" data-action="open-patient-record" data-id="' + pt.id + '"><td><strong>' + esc(pt.name) + '</strong> <span class="section-meta">' + pt.age + 'a</span></td><td>' + esc(pt.program) + '</td><td class="text-gold">' + (pt.status === "sem_dados" ? "Sem dados" : pt.readiness + "/100") + '</td><td class="section-meta">' + esc(pt.wearableSummary) + '</td><td>' + (pt.status === "sem_dados" ? "n=0" : pt.adherencePct + "%") + '</td><td><span class="status-cell ' + sm.cls + '">' + sm.label + '</span></td><td><button type="button" class="btn btn-subtle btn-sm" data-action="open-patient-record" data-id="' + pt.id + '">Abrir</button></td></tr>'; }).join("") +
    '</tbody></table></div>';
    var mobileCards = '<div class="mobile-cards-only">' +
      filtered.map(function (pt) {
        var sm = portfolioStatusMeta(pt.status);
        return '<div class="mobile-bio-card" data-action="open-patient-record" data-id="' + pt.id + '"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;"><strong>' + esc(pt.name) + ' <span class="section-meta">' + pt.age + 'a</span></strong><span class="status-cell ' + sm.cls + '">' + sm.label + '</span></div><div class="section-meta" style="margin-top:4px;">' + esc(pt.program) + ' · ' + esc(pt.wearableSummary) + '</div><div style="display:flex;justify-content:space-between;margin-top:6px;font-size:13px;"><strong class="text-gold tabular">' + (pt.status === "sem_dados" ? "Sem medidas (5d)" : "Prontidão " + pt.readiness + "/100") + '</strong><span class="tabular">' + (pt.status === "sem_dados" ? "Confirmar adesão" : "Adesão " + pt.adherencePct + "%") + '</span></div></div>';
      }).join("") +
    '</div>';
    return '<div class="page-header"><div><h1 class="page-title">Carteira de Pacientes</h1></div><button type="button" class="btn btn-primary btn-sm" data-action="open-invite-patient">Convidar paciente</button></div><section class="surface"><div class="section-head"><input type="search" id="pro-search-input" class="input" style="min-width:190px;flex:1;max-width:280px;" placeholder="Buscar paciente..." value="' + esc(s.ui.proSearch) + '"><div class="segmented">' + ["todos", "critico", "atencao", "sem_dados", "ok"].map(function (st) { return '<button type="button" class="segmented-btn ' + (s.ui.proStatusFilter === st ? "is-active" : "") + '" data-action="set-pro-status-filter" data-value="' + st + '">' + { todos: "Todos", critico: "Crítico", atencao: "Atenção", sem_dados: "Sem dados", ok: "No alvo" }[st] + '</button>'; }).join("") + '</div></div>' + desktopTable + mobileCards + '</section>';
  }

  function renderProWorkoutBuilder() {
    var s = Data.state, p = s.patient, w = p.workouts, dk = s.ui.proBuilderDayKey || "seg", day = w.days[dk] || w.days.seg, weeklyVol = Data.computeWeeklyMuscleVolume(w);
    var muscles = ["Todos", "Peito", "Costas", "Pernas", "Ombros", "Braços", "Core", "Cardio / Reab"];
    var filteredLib = Data.EXERCISE_LIBRARY.filter(function (it) {
      if (s.ui.builderMuscleFilter !== "Todos" && it.muscle !== s.ui.builderMuscleFilter) return false;
      if (s.ui.builderSearch) { var q = s.ui.builderSearch.toLowerCase(); if (it.name.toLowerCase().indexOf(q) === -1 && it.equipment.toLowerCase().indexOf(q) === -1) return false; }
      return true;
    });
    return (
      '<div class="cockpit-split-eq">' +
        '<section class="surface"><div class="section-head"><div><h2 class="section-title">Ficha · ' + esc(day.dayShort) + ' (' + day.exercises.length + ' ap.)</h2><div class="section-meta">Limite Cardio: <= ' + p.trainingHrMax + ' bpm · Fisio: ' + esc(p.physiotherapy.clearanceStatus) + '</div></div><select class="select select-compact" id="template-apply-select">' + Object.keys(Data.WORKOUT_TEMPLATES).map(function (tk) { return '<option value="' + tk + '" ' + (w.activeTemplateId === tk ? "selected" : "") + '>' + esc(Data.WORKOUT_TEMPLATES[tk].label) + '</option>'; }).join("") + '</select></div>' +
          '<div class="segmented" style="margin-bottom:10px;">' + ["seg", "ter", "qua", "qui", "sex", "sab"].map(function (k) { return '<button type="button" class="segmented-btn ' + (k === dk ? "is-active" : "") + '" data-action="select-builder-day" data-day="' + k + '">' + esc(w.days[k].dayShort) + ' (' + w.days[k].exercises.length + ')</button>'; }).join("") + '</div>' +
          '<div class="list-stack scroll-box">' + day.exercises.map(function (ex, idx) { return '<div class="list-row"><div style="flex:1;min-width:0;"><div style="font-weight:700;">' + (idx + 1) + '. ' + esc(ex.name) + '</div><div class="section-meta"><span class="text-gold">' + esc(ex.equipment || "Academia") + '</span> · ' + ex.sets.length + 'x ' + esc(ex.repRange) + ' · Desc. ' + ex.restSec + 's</div></div><button type="button" class="btn btn-danger-ghost btn-sm" data-action="builder-remove-ex" data-index="' + idx + '">Remover</button></div>'; }).join("") + '</div>' +
          '<div class="divider"></div>' + Charts.renderMuscleVolumeBars(weeklyVol) +
        '</section>' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Biblioteca de ' + Data.EXERCISE_LIBRARY.length + ' Aparelhos</h2><span class="section-meta">' + filteredLib.length + ' itens</span></div><div style="display:flex;gap:8px;margin-bottom:8px;flex-wrap:wrap;"><input type="search" id="builder-search-input" class="input" style="flex:1;min-width:150px;" placeholder="Buscar aparelho (Hack, Hammer, Polia...)" value="' + esc(s.ui.builderSearch) + '"><select id="builder-muscle-filter" class="select select-compact">' + muscles.map(function (m) { return '<option value="' + m + '" ' + (s.ui.builderMuscleFilter === m ? "selected" : "") + '>' + m + '</option>'; }).join("") + '</select></div>' +
          '<form id="builder-add-ex-form" style="display:flex;flex-direction:column;gap:8px;"><select id="builder-ex-select" name="libId" class="select" size="6" style="height:150px;">' + filteredLib.map(function (item, i) { return '<option value="' + item.id + '" ' + (i === 0 ? "selected" : "") + '>[' + esc(item.muscle) + '] ' + esc(item.name) + ' · ' + esc(item.equipment) + '</option>'; }).join("") + '</select><div class="grid-4" style="gap:6px;"><div class="field-group"><label class="field-label">Séries</label><input type="number" name="setsCount" min="1" max="8" value="3" class="input"></div><div class="field-group"><label class="field-label">Reps</label><input type="text" name="repRange" value="10-12" class="input"></div><div class="field-group"><label class="field-label">Carga</label><input type="number" step="0.5" name="targetKg" value="40" class="input"></div><div class="field-group"><label class="field-label">Desc.(s)</label><input type="number" step="15" name="restSec" value="90" class="input"></div></div><input type="text" name="notes" class="input" placeholder="Nota técnica..."><button type="submit" class="btn btn-primary">Adicionar e publicar no App do Paciente</button></form></section>' +
      '</div>'
    );
  }

  function renderSpecialtyVisao360(spec) {
    var s = Data.state, p = s.patient, totals = Data.computeNutritionTotals(s), proj = Data.computeWeightGoalProjection(p), idx = Data.computeClinicalIndices(p);
    var firstA = p.bodyAssessments[0] || { skeletalMuscleKg: 37.0 };
    var lastA = p.bodyAssessments[p.bodyAssessments.length - 1] || { skeletalMuscleKg: 37.0, almIndex: 8.5 };
    var muscleDiff = Number((lastA.skeletalMuscleKg - firstA.skeletalMuscleKg).toFixed(1));
    var muscleDiffTxt = (muscleDiff >= 0 ? "+" : "") + muscleDiff.toFixed(1).replace(".", ",") + " kg";
    var weightLost = Number((p.weightStartKg - p.weightCurrentKg).toFixed(1));
    var mrpaDyn = computeValidatedMrpaStats(p.wearable.bpReadings);
    function latestVal(id, fallback) {
      var m = (p.labs.biomarkers || []).find(function (b) { return b.id === id; });
      return m && m.history && m.history.length ? m.history[m.history.length - 1].value : fallback;
    }

    if (spec === "cardiologista") {
      var privNotes = p.clinicianPrivateNotes || [];
      var checkins = p.comoEstouLogs || [];
      var ldlV = latestVal("ldl", 92), apobV = latestVal("apob", 78), pcrV = latestVal("pcr", 0.8);
      return '<div class="split-main">' +
        '<section class="ai-block"><div class="section-head"><div><h2 class="section-title">Briefing Cardiológico IA</h2><div class="section-meta">' + (p.aiBriefingValidatedAt ? "Validado: " + p.aiBriefingValidatedAt : "Zero-PII · Revisão médica obrigatória") + '</div></div><button type="button" class="btn btn-primary btn-sm" data-action="validate-briefing">' + (p.aiBriefingValidatedAt ? "Validado" : "Validar (CFM)") + '</button></div>' +
          '<div class="grid-2" style="gap:8px;">' +
            '<div class="surface-tint"><strong>Ritmo e ECG:</strong> ' + esc(p.cardiology.rhythmStatus) + ', ' + p.cardiology.afibEpisodes30d + ' episódios de FA (30d), QTc ' + p.cardiology.qtcMs + ' ms, FC repouso ' + p.wearable.restingHr + ' bpm.</div>' +
            '<div class="surface-tint"><strong>MRPA e Capacidade:</strong> Média ' + mrpaDyn.avgSys + 'x' + mrpaDyn.avgDia + ' mmHg (' + mrpaDyn.pct + '% no alvo, n=' + mrpaDyn.count + '). VO2 max ' + p.wearable.vo2max + '.</div>' +
            '<div class="surface-tint"><strong>Lipídeos e Inflamação:</strong> LDL ' + ldlV + ' e ApoB ' + apobV + (ldlV > 70 ? ' seguem acima do seu alvo (&lt; 70).' : ' dentro do alvo (&lt; 70).') + ' PCR-us ' + String(pcrV).replace(".", ",") + ' e TG/HDL ' + idx.tgHdl + '.</div>' +
            '<div class="surface-tint"><strong>Teto de esforço prescrito:</strong> Até ' + p.trainingHrMax + ' bpm (sincronizado automaticamente com o Personal Trainer).</div>' +
          '</div>' +
          (checkins.length ? '<div class="divider"></div><div class="surface-tint"><strong>Último check-in "Como estou agora?":</strong> ' + esc(checkins[0].date) + ' · Nota ' + checkins[0].score + '/10 · ' + esc(checkins[0].note || "Sem sinais de alarme.") + '</div>' : '') +
          '<div class="ai-disclaimer">Resolução CFM 2.454/2026: apoio informativo sem PII. Decisão clínica exclusiva do cardiologista.</div></section>' +
        '<div style="display:flex;flex-direction:column;gap:10px;">' +
          '<section class="surface surface-tight"><div class="section-head"><h2 class="section-title">Orientação ao paciente (vai ao App)</h2></div><form id="orientation-form" style="display:flex;flex-direction:column;gap:7px;"><textarea id="orientation-input" class="textarea" rows="2" placeholder="Orientação de MRPA, medicação ou esforço..."></textarea><button type="submit" class="btn btn-primary btn-sm">Publicar no App</button></form></section>' +
          '<section class="surface surface-tight"><div class="section-head"><h2 class="section-title">Anotação privada do prontuário</h2><span class="section-meta">Oculta ao paciente</span></div><div class="list-stack" style="margin-bottom:7px;">' + privNotes.slice(0, 2).map(function (n) { return '<div class="list-row" style="padding:4px 0;font-size:12.5px;"><div><strong>' + esc(n.date) + '</strong> · ' + esc(n.text) + '</div></div>'; }).join("") + '</div><form id="private-note-form" style="display:flex;gap:6px;"><input type="text" id="private-note-input" class="input" style="flex:1;" placeholder="Registrar hipótese ou conduta privada..."><button type="submit" class="btn btn-secondary btn-sm">Salvar</button></form></section>' +
        '</div>' +
      '</div>';
    }

    if (spec === "endocrinologista") {
      var fEndo = Data.computeFastingLive(p.fasting);
      var fSup = (p.fasting && p.fasting.medicalSupportStatus) || "disponivel";
      var gliV = latestVal("glicemia", 84), hbaV = String(latestVal("hba1c", 5.3)).replace(".", ",");
      return '<div class="split-main">' +
        '<section class="ai-block"><div class="section-head"><div><h2 class="section-title">Briefing Endocrinológico, Jejum & GLP-1</h2><div class="section-meta">HOMA-IR ' + idx.homaIr + ' · Idade biológica ' + idx.bioAge + ' anos</div></div><button type="button" class="btn btn-primary btn-sm" data-action="validate-briefing">' + (p.aiBriefingValidatedAt ? "Validado" : "Validar (CFM)") + '</button></div>' +
          '<div class="grid-2" style="gap:8px;">' +
            '<div class="surface-tint"><strong>Controle Glicêmico:</strong> Glicemia ' + gliV + ' mg/dL, HbA1c ' + hbaV + '% e HOMA-IR ' + idx.homaIr + ' (' + idx.homaStatus + ').</div>' +
            '<div class="surface-tint"><strong>Jejum ao Vivo (' + fEndo.targetH + 'h):</strong> ' + (fEndo.active ? 'Em curso há <strong>' + fEndo.elapsedShort + '</strong> (' + esc(fEndo.phase.title) + ').' : 'Inativo.') + ' Status: <strong>' + esc(fSup) + '</strong>.</div>' +
            '<div class="surface-tint"><strong>Proteção Muscular em GLP-1:</strong> ' + (weightLost >= 0 ? ('Perdeu ' + weightLost.toFixed(1).replace(".", ",") + ' kg') : ('Ganhou ' + Math.abs(weightLost).toFixed(1).replace(".", ",") + ' kg')) + ' com <strong>' + muscleDiffTxt + '</strong> de massa muscular no DEXA (ALM/h² ' + lastA.almIndex + ').</div>' +
            '<div class="surface-tint"><strong>Aderência Proteica:</strong> Hoje ' + Math.round(totals.protein) + ' / ' + p.nutrition.targets.protein + ' g · Meta peso em ' + esc(proj.etaDateLabel) + '.</div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-action="approve-fasting-pro">' + (fSup === "ativo" ? "Supervisão de jejum ativa ✓" : "Ativar supervisão médica do jejum (" + fEndo.targetH + "h)") + '</button>' +
          '</div></section>' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Ajustar Protocolo GLP-1</h2><span class="status-cell status-ok">Semana ' + p.endocrinology.glp1Week + '</span></div>' +
          '<form id="glp1-form" style="display:flex;flex-direction:column;gap:8px;">' +
            '<div class="grid-2"><div class="field-group"><label class="field-label">Fármaco</label><input type="text" name="drug" class="input" value="' + esc(p.endocrinology.glp1Drug) + '"></div><div class="field-group"><label class="field-label">Dose</label><input type="text" name="dose" class="input" value="' + esc(p.endocrinology.glp1Dose) + '"></div></div>' +
            '<div class="field-group"><label class="field-label">Dia da aplicação</label><input type="text" name="day" class="input" value="' + esc(p.endocrinology.glp1Day) + '"></div>' +
            '<button type="submit" class="btn btn-primary btn-sm">Atualizar protocolo GLP-1</button>' +
          '</form></section>' +
      '</div>';
    }

    if (spec === "nutricionista") {
      var nt = p.nutrition.targets;
      return '<div class="split-main">' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Editor ao Vivo de Metas Nutricionais</h2><span class="section-meta">Atualiza o App do Paciente na hora</span></div>' +
          '<form id="nutri-targets-form" style="display:flex;flex-direction:column;gap:10px;">' +
            '<div class="grid-3"><div class="field-group"><label class="field-label">Calorias (kcal)</label><input type="number" name="kcal" class="input" value="' + nt.kcal + '" required></div><div class="field-group"><label class="field-label">Proteína (g)</label><input type="number" name="protein" class="input" value="' + nt.protein + '" required></div><div class="field-group"><label class="field-label">Carbo (g)</label><input type="number" name="carbs" class="input" value="' + nt.carbs + '" required></div></div>' +
            '<div class="grid-3"><div class="field-group"><label class="field-label">Gordura (g)</label><input type="number" name="fat" class="input" value="' + nt.fat + '" required></div><div class="field-group"><label class="field-label">Fibras (g)</label><input type="number" name="fiber" class="input" value="' + nt.fiber + '" required></div><div class="field-group"><label class="field-label">Água (ml)</label><input type="number" step="50" name="water" class="input" value="' + p.hydration.goalMl + '" required></div></div>' +
            '<button type="submit" class="btn btn-primary">Publicar novas metas no App do Paciente</button>' +
          '</form></section>' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Resumo do dia do paciente</h2></div><div style="display:flex;align-items:center;gap:12px;">' + Charts.renderMacroDonut(totals.protein, totals.carbs, totals.fat, totals.kcal) + '<div style="font-size:13px;display:flex;flex-direction:column;gap:4px;"><div><strong>Proteína:</strong> ' + Math.round(totals.protein) + ' / ' + nt.protein + ' g</div><div><strong>Hidratação:</strong> ' + p.hydration.currentMl + ' / ' + p.hydration.goalMl + ' ml</div><div><strong>RCE Cintura/Estatura:</strong> ' + idx.rce + ' (' + idx.rceStatus + ')</div><div><strong>GLP-1 ativo:</strong> ' + esc(p.endocrinology.glp1Drug) + ' (priorizar proteína)</div></div></div></section>' +
      '</div>';
    }

    if (spec === "fisioterapeuta") {
      var homeExPro = (p.physiotherapy && p.physiotherapy.homeExercises) || [];
      var homeDonePro = homeExPro.filter(function (ex) { return ex.doneToday; }).length;
      var tpPro = (p.physiotherapy && p.physiotherapy.treatmentPlan) || { title: "Reabilitação", phase: "Fase 2", modality: "Híbrido", sessionsDone: 6, sessionsTotal: 12 };
      return '<div class="split-main">' +
        '<section class="surface"><div class="section-head"><div><h2 class="section-title">Tratamento & Adesão Remota</h2><div class="section-meta">' + esc(tpPro.title) + ' · ' + tpPro.sessionsDone + '/' + tpPro.sessionsTotal + ' sessões</div></div><div style="display:flex;gap:6px;align-items:center;"><span class="status-cell status-ok">' + homeDonePro + '/' + homeExPro.length + ' feitos hoje</span><button type="button" class="btn btn-secondary btn-sm" data-action="open-physio-treatment-modal">Editar tratamento</button></div></div>' +
          '<div class="list-stack" style="margin-bottom:12px;">' +
            homeExPro.map(function (ex) {
              return '<div class="list-row"><div><strong>' + esc(ex.name) + '</strong><div class="section-meta">' + esc(ex.category || "Reab") + ' · ' + esc(ex.jointLabel) + ' · ' + esc(ex.sets) + (ex.painReported ? ' · <strong class="delta-alert">⚠ Dor relatada</strong>' : '') + '</div></div><div style="display:flex;gap:6px;align-items:center;"><button type="button" class="btn btn-subtle btn-sm" data-action="open-physio-video" data-id="' + ex.id + '">▶ Vídeo</button><span class="status-cell ' + (ex.doneToday ? "status-ok" : "status-warn") + '">' + (ex.doneToday ? esc(ex.doneAt || "Concluído") : "Pendente") + '</span></div></div>';
            }).join("") +
          '</div>' +
          '<div class="divider"></div>' +
          '<div class="section-head"><h2 class="section-title">Liberação Articular e Restrições</h2><span class="status-cell ' + (p.workouts.painEva >= 5 ? "status-alert" : "status-ok") + '">EVA ' + p.workouts.painEva + '/10</span></div>' +
          '<form id="fisio-clearance-form" style="display:flex;flex-direction:column;gap:8px;">' +
            '<div class="field-group"><label class="field-label">Status de liberação (visível ao Personal e Paciente)</label><input type="text" name="status" class="input" value="' + esc(p.physiotherapy.clearanceStatus) + '" required></div>' +
            '<div class="field-group"><label class="field-label">Orientações e restrições biomecânicas</label><textarea name="restriction" class="textarea" rows="2">' + esc(p.physiotherapy.loadRestriction) + '</textarea></div>' +
            '<button type="submit" class="btn btn-primary btn-sm">Publicar liberação</button>' +
          '</form></section>' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Prescrever exercício e vídeo</h2><span class="section-meta">Vai direto ao App do Paciente</span></div>' +
          '<form id="add-home-physio-form" style="display:flex;flex-direction:column;gap:8px;">' +
            '<div class="field-group"><label class="field-label">Exercício</label><input type="text" name="name" class="input" placeholder="Ex: Mobilidade escapular com bastão" required></div>' +
            '<div class="grid-3"><div class="field-group"><label class="field-label">Tipo</label><select name="category" class="select"><option value="Fortalecimento">Fortalecimento</option><option value="Mobilidade">Mobilidade</option><option value="Estabilização">Estabilização</option><option value="Alongamento">Alongamento</option></select></div><div class="field-group"><label class="field-label">Região</label><select name="joint" class="select"><option value="ombro">Ombro</option><option value="quadril">Quadril</option><option value="joelho">Joelho</option><option value="coluna">Coluna</option></select></div><div class="field-group"><label class="field-label">Séries/Reps</label><input type="text" name="sets" class="input" value="3x 15 reps" required></div></div>' +
            '<input type="hidden" name="location" value="Clínica + Casa"><input type="hidden" name="duration" value="6 min"><input type="hidden" name="frequency" value="Diário">' +
            '<div class="field-group"><label class="field-label">Link de vídeo (YouTube/MP4 · opcional)</label><input type="url" name="videoUrl" class="input" placeholder="https://youtube.com/watch?v=..."></div>' +
            '<div class="field-group"><label class="field-label">Passo a passo de execução</label><input type="text" name="cue" class="input" placeholder="Execução controlada, sem dor..."></div>' +
            '<button type="submit" class="btn btn-primary btn-sm">Publicar no App do Paciente</button>' +
          '</form>' +
          '<div class="divider"></div>' +
          '<div class="list-stack">' + p.physiotherapy.functionalTests.map(function (ft) { return '<div class="list-row"><div><strong>' + esc(ft.name) + '</strong></div><div><strong class="text-gold">' + esc(ft.value) + '</strong> <span class="status-cell status-ok">' + esc(ft.status) + '</span></div></div>'; }).join("") + '</div></section>' +
      '</div>';
    }

    if (spec === "nutrologo") {
      var outLong = p.labs.biomarkers.filter(function (b) { return !Data.evaluateBiomarker(b).inDoctorRange; });
      return '<div class="split-main">' +
        '<section class="ai-block"><div class="section-head"><div><h2 class="section-title">Briefing de Longevidade &amp; Alvos Ótimos</h2><div class="section-meta">Idade biológica ' + idx.bioAge + ' anos (' + idx.bioDelta + 'a) · Pulseira H59 opcional</div></div><button type="button" class="btn btn-primary btn-sm" data-action="validate-briefing">' + (p.aiBriefingValidatedAt ? "Validado" : "Validar (CFM)") + '</button></div>' +
          '<div class="grid-2" style="gap:8px;">' +
            '<div class="surface-tint"><strong>Biomarcadores Preventivos:</strong> ' + outLong.length + ' fora da faixa ótima (' + (outLong.map(function (b) { return b.name; }).join(", ") || "tudo no alvo") + '). HOMA-IR ' + idx.homaIr + ' e TG/HDL ' + idx.tgHdl + '.</div>' +
            '<div class="surface-tint"><strong>Composição DEXA:</strong> Peso ' + p.weightCurrentKg.toFixed(1) + ' kg · ' + muscleDiffTxt + ' músculo esquelético · RCE ' + idx.rce + ' (' + idx.rceStatus + ').</div>' +
            '<div class="surface-tint"><strong>Recuperação (H59 opcional):</strong> HRV ' + p.wearable.hrvMs + ' ms · Sono ' + p.wearable.sleepHours + ' · FC repouso ' + p.wearable.restingHr + ' bpm.</div>' +
            '<div class="surface-tint"><strong>Protocolo Ativo:</strong> ' + p.medsAndSupps.filter(function (m) { return m.taken; }).length + '/' + p.medsAndSupps.length + ' itens confirmados hoje · Proteína ' + Math.round(totals.protein) + ' g.</div>' +
          '</div>' +
          '<div class="ai-disclaimer">Resolução CFM 2.454/2026: apoio informativo. Prescrição e metas ótimas exclusivas do médico assistente.</div></section>' +
        '<section class="surface surface-tight"><div class="section-head"><h2 class="section-title">Orientação ao paciente (vai ao App)</h2></div><form id="orientation-form" style="display:flex;flex-direction:column;gap:7px;"><textarea id="orientation-input" class="textarea" rows="3" placeholder="Ajustes de suplementação, janela de sono ou próxima coleta DEXA..."></textarea><button type="submit" class="btn btn-primary btn-sm">Publicar no App</button></form></section>' +
      '</div>';
    }

    if (spec === "geriatra") {
      var cg = (p.caregivers || [])[0];
      var mrpaG = computeValidatedMrpaStats(p.wearable.bpReadings);
      return '<div class="split-main">' +
        '<section class="ai-block"><div class="section-head"><div><h2 class="section-title">Briefing Geriatria 60+ &amp; Cuidador</h2><div class="section-meta">Acompanhamento contínuo · Pulseira H59 ativa</div></div><button type="button" class="btn btn-primary btn-sm" data-action="validate-briefing">' + (p.aiBriefingValidatedAt ? "Validado" : "Validar (CFM)") + '</button></div>' +
          '<div class="grid-2" style="gap:8px;">' +
            '<div class="surface-tint"><strong>Sinais Vitais (H59 + MRPA):</strong> FC ' + p.wearable.restingHr + ' bpm · SpO₂ ' + p.wearable.spo2 + '% · MRPA média ' + mrpaG.avgSys + 'x' + mrpaG.avgDia + ' mmHg (' + mrpaG.pct + '% no alvo).</div>' +
            '<div class="surface-tint"><strong>Medicações &amp; Estoque:</strong> ' + p.medsAndSupps.filter(function (m) { return m.taken; }).length + '/' + p.medsAndSupps.length + ' confirmadas hoje · Adesão 30d em alta.</div>' +
            '<div class="surface-tint"><strong>Mobilidade &amp; Quedas:</strong> Dor EVA ' + p.workouts.painEva + '/10 · Exercícios de equilíbrio e força funcional ativos em casa.</div>' +
            '<div class="surface-tint"><strong>Modo Cuidador Familiar:</strong> ' + (cg ? esc(cg.name) + ' (' + esc(cg.relation) + ') conectado em modo somente leitura.' : 'Nenhum cuidador autorizado no momento.') + '</div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;"><button type="button" class="btn btn-secondary btn-sm" data-action="open-caregiver-preview">Ver tela do cuidador</button></div></section>' +
        '<section class="surface surface-tight"><div class="section-head"><h2 class="section-title">Recado ao paciente / família</h2></div><form id="orientation-form" style="display:flex;flex-direction:column;gap:7px;"><textarea id="orientation-input" class="textarea" rows="3" placeholder="Orientação simples de remédios, hidratação ou caminhada..."></textarea><button type="submit" class="btn btn-primary btn-sm">Publicar no App</button></form></section>' +
      '</div>';
    }

    if (spec === "ortopedista") {
      var tpOrt = (p.physiotherapy && p.physiotherapy.treatmentPlan) || { title: "Reabilitação articular", sessionsDone: 6, sessionsTotal: 12 };
      return '<div class="split-main">' +
        '<section class="ai-block"><div class="section-head"><div><h2 class="section-title">Briefing Ortopedia · Pós-Op &amp; Dor</h2><div class="section-meta">' + esc(tpOrt.title) + ' · ' + tpOrt.sessionsDone + '/' + tpOrt.sessionsTotal + ' sessões</div></div><span class="status-cell ' + (p.workouts.painEva >= 5 ? "status-alert" : "status-ok") + '">EVA ' + p.workouts.painEva + '/10</span></div>' +
          '<div class="grid-2" style="gap:8px;">' +
            '<div class="surface-tint"><strong>Status Pós-Operatório:</strong> Fase 2 ativa · Evolução de amplitude articular (ADM) acompanhada com a Fisioterapia.</div>' +
            '<div class="surface-tint"><strong>Dor &amp; Sinais de Alerta:</strong> Dor EVA atual ' + p.workouts.painEva + '/10 · Limite de segurança configurado em EVA &gt;= 4/10.</div>' +
            '<div class="surface-tint"><strong>Liberação para Carga:</strong> ' + esc(p.physiotherapy.clearanceStatus) + ' · Restrições visíveis ao Fisioterapeuta e Personal.</div>' +
            '<div class="surface-tint"><strong>Exames &amp; Laudos:</strong> ' + (p.labs.uploadedFiles || []).length + ' documento(s) anexado(s) · 100% no celular, sem pulseira.</div>' +
          '</div></section>' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Atualizar Liberação Articular</h2></div>' +
          '<form id="fisio-clearance-form" style="display:flex;flex-direction:column;gap:8px;">' +
            '<div class="field-group"><label class="field-label">Status de liberação (sincroniza c/ Fisio e Personal)</label><input type="text" name="status" class="input" value="' + esc(p.physiotherapy.clearanceStatus) + '" required></div>' +
            '<div class="field-group"><label class="field-label">Orientações pós-op / retorno ao esporte</label><textarea name="restriction" class="textarea" rows="2">' + esc(p.physiotherapy.loadRestriction) + '</textarea></div>' +
            '<button type="submit" class="btn btn-primary btn-sm">Salvar e notificar equipe</button>' +
          '</form></section>' +
      '</div>';
    }

    if (spec === "performance") {
      var readinessPerf = Data.computeReadinessScore(s);
      return '<div class="split-main">' +
        '<section class="ai-block"><div class="section-head"><div><h2 class="section-title">Sala de Guerra · Performance (Corpo &amp; Mente)</h2><div class="section-meta">Prontidão ' + readinessPerf + '/100 · HRV ' + p.wearable.hrvMs + ' ms · ACWR ' + p.performance.acwr + '</div></div><button type="button" class="btn btn-primary btn-sm" data-action="validate-briefing">' + (p.aiBriefingValidatedAt ? "Validado" : "Validar (CFM)") + '</button></div>' +
          '<div class="grid-2" style="gap:8px;">' +
            '<div class="surface-tint"><strong>Prontidão &amp; Sono (H59):</strong> Score ' + readinessPerf + '/100, sono ' + esc(p.wearable.sleepHours) + ', FC repouso ' + p.wearable.restingHr + ' bpm e VO₂ max ' + p.wearable.vo2max + '.</div>' +
            '<div class="surface-tint"><strong>Carga Aguda : Crônica (ACWR):</strong> ' + p.performance.acwr + ' (' + esc(p.performance.acwrZone) + ') · Teto cardíaco ' + p.trainingHrMax + ' bpm · Dor EVA ' + p.workouts.painEva + '/10.</div>' +
            '<div class="surface-tint"><strong>Blindagem Mental (Psico/Psiq):</strong> Humor ' + p.wellbeing.todayMood + '/5, energia ' + p.wellbeing.todayEnergy + '/5 e estresse ' + p.wellbeing.todayStress + '/5. Notas clínicas de terapia e psiquiatria permanecem sigilosas (LGPD).</div>' +
            '<div class="surface-tint"><strong>Exames &amp; Combustível:</strong> Ferritina, Vitamina D, Testosterona e PCR-us acompanhados com ' + Math.round(totals.protein) + 'g proteína hoje.</div>' +
          '</div>' +
          '<div class="ai-disclaimer">Integração multidisciplinar LGPD: cada especialista vê apenas os indicadores autorizados para sua atuação.</div></section>' +
        '<section class="surface surface-tight"><div class="section-head"><h2 class="section-title">Direcionamento para atleta / equipe</h2></div><form id="orientation-form" style="display:flex;flex-direction:column;gap:7px;"><textarea id="orientation-input" class="textarea" rows="3" placeholder="Ajuste de carga, sono, recuperação ou alinhamento c/ nutri, fisio e psicólogo..."></textarea><button type="submit" class="btn btn-primary btn-sm">Publicar na Sala</button></form></section>' +
      '</div>';
    }

    // PERSONAL TRAINER — ZERO ECG/ARRHYTHMIA, ZERO BLOOD EXAMS, ZERO MEDICATIONS!
    return '<div class="split-main">' +
      '<section class="surface"><div class="section-head"><h2 class="section-title">Cockpit de Performance e Recuperação</h2><span class="status-cell status-ok">ACWR ' + p.performance.acwr + '</span></div>' +
        '<div class="grid-2" style="gap:8px;">' +
          '<div class="surface-tint"><strong>Prontidão e Sono:</strong> Score ' + Data.computeReadinessScore(s) + '/100, sono ' + p.wearable.sleepHours + ', HRV ' + p.wearable.hrvMs + ' ms (recuperado para carga alta).</div>' +
          '<div class="surface-tint"><strong>Carga Aguda : Crônica (ACWR):</strong> ' + p.performance.acwr + ' · ' + esc(p.performance.acwrZone) + ' (baixo risco de overtraining).</div>' +
          '<div class="surface-tint"><strong>Teto de FC (Cardiologista · somente leitura):</strong> Respeitar limite máximo de <strong class="text-gold">' + p.trainingHrMax + ' bpm</strong> nas sessões.</div>' +
          '<div class="surface-tint"><strong>Liberação Fisioterapia:</strong> ' + esc(p.physiotherapy.clearanceStatus) + ' · Dor EVA ' + p.workouts.painEva + '/10.</div>' +
        '</div>' +
        '<div class="divider"></div><div class="section-meta">' + esc(p.performance.correlationInsight) + '</div></section>' +
      '<section class="surface"><div class="section-head"><h2 class="section-title">Escopo de Privacidade (LGPD)</h2><span class="status-cell status-info">Protegido</span></div><p class="section-meta" style="margin-bottom:8px;">No perfil <strong>Personal Trainer</strong>, dados médicos sigilosos permanecem bloqueados automaticamente:</p><div class="list-stack">' +
        Data.SPECIALTY_RBAC.personal.hiddenByLgpd.map(function (h) { return '<div class="list-row"><span>' + esc(h) + '</span><span class="status-cell status-warn">Restrito</span></div>'; }).join("") +
      '</div></section>' +
    '</div>';
  }

  function renderProProntuario() {
    var s = Data.state, spec = s.ui.proSpecialty, rbac = Data.SPECIALTY_RBAC[spec];
    if (window.EncorpeiClinical) window.EncorpeiClinical.ensureSelectedPatientLoaded(s);
    var p = s.patient;
    var selectedPt = s.portfolio.find(function (x) { return x.id === s.ui.proSelectedPatientId; }) || s.portfolio[0];
    var isLive = true, totals = Data.computeNutritionTotals(s), proj = Data.computeWeightGoalProjection(p);

    // Guarantee current tab belongs to specialty's allowedTabs
    var validTab = rbac.allowedTabs.some(function (t) { return t.id === s.ui.proRecordTab; });
    var tab = validTab ? s.ui.proRecordTab : rbac.allowedTabs[0].id;
    s.ui.proRecordTab = tab;

    var tabsHtml = rbac.allowedTabs.map(function (t) {
      return '<button type="button" class="subtab ' + (tab === t.id ? "is-active" : "") + '" data-action="set-record-tab" data-tab="' + t.id + '">' + t.label + '</button>';
    }).join("");

    var bodyHtml = "";
    if (tab === "visao360") {
      bodyHtml = renderSpecialtyVisao360(spec);
    } else if (tab === "cardio_ecg") {
      bodyHtml = '<div class="grid-2"><section class="surface"><div class="section-head"><h2 class="section-title">ECG Derivação I e Monitor de Arritmia</h2><span class="status-cell status-ok">' + p.cardiology.afibEpisodes30d + ' FA (30d)</span></div>' + Charts.renderEcgStrip(p.wearable.restingHr, { hrv: p.wearable.hrvMs }) + '<div class="divider"></div><form id="hr-cap-form" style="display:flex;gap:8px;align-items:flex-end;"><div class="field-group"><label class="field-label">Prescrever FC máx. segura em treino (bpm)</label><input type="number" id="hr-cap-input" class="input tabular" min="100" max="200" value="' + p.trainingHrMax + '" style="width:140px;"></div><button type="submit" class="btn btn-primary btn-sm">Salvar limite</button></form></section><section class="surface"><div class="section-head"><h2 class="section-title">MRPA Validado (TIR ' + p.cardiology.tirMrpaPct + '%) e Zonas FC</h2></div>' + Charts.renderHrZonesBar(p.wearable.hrZones) + '<div class="divider"></div><div class="list-stack">' + p.wearable.bpReadings.map(function (r) { var est = r.validationStatus === "estimated"; return '<div class="list-row"><div><strong>' + r.sys + 'x' + r.dia + ' mmHg</strong> <span class="section-meta">· ' + esc(r.source) + '</span></div><span class="status-cell ' + (est ? "status-warn" : "status-ok") + '">' + (est ? "Estimativa" : "Validado") + '</span></div>'; }).join("") + '</div></section></div>';
    } else if (tab === "exames") {
      var allowedLabs = p.labs.biomarkers.filter(function (m) { return rbac.allowedBiomarkers.indexOf(m.id) !== -1; });
      var labsTable = '<div class="scroll-box-md desktop-table-only"><table class="data-table"><thead><tr><th>Biomarcador</th><th>Ant.</th><th>Atual</th><th>Lab</th><th>Alvo Médico</th><th>Status</th>' + (rbac.canEditLabTargets ? '<th></th>' : '') + '</tr></thead><tbody>' +
        allowedLabs.map(function (m) { var ev = Data.evaluateBiomarker(m); return '<tr><td style="font-weight:600;">' + esc(m.name) + '</td><td>' + ev.previous.value + '</td><td style="font-weight:700;">' + ev.current.value + ' ' + esc(m.unit) + '</td><td class="section-meta">' + esc(Data.formatRange(m.labMin, m.labMax, m.unit)) + '</td><td class="text-gold">' + esc(Data.formatRange(m.doctorMin, m.doctorMax, m.unit)) + '</td><td><span class="status-cell status-' + ev.statusCode + '">' + esc(ev.statusLabel) + '</span></td>' + (rbac.canEditLabTargets ? '<td style="white-space:nowrap;display:flex;gap:5px;"><button type="button" class="btn btn-secondary btn-sm" data-action="open-edit-target" data-id="' + m.id + '">Alvo</button><button type="button" class="btn btn-subtle btn-sm" data-cs-action="open-edit-bio-note" data-id="' + m.id + '">Nota</button></td>' : '') + '</tr>'; }).join("") +
      '</tbody></table></div>';
      var labsCards = '<div class="mobile-cards-only">' +
        allowedLabs.map(function (m) {
          var ev = Data.evaluateBiomarker(m);
          return '<div class="mobile-bio-card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;"><strong>' + esc(m.name) + '</strong><span class="status-cell status-' + ev.statusCode + '">' + esc(ev.statusLabel) + '</span></div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;"><strong class="text-gold tabular">' + ev.current.value + ' ' + esc(m.unit) + '</strong><span class="section-meta">Alvo: ' + esc(Data.formatRange(m.doctorMin, m.doctorMax, m.unit)) + '</span></div>' + (rbac.canEditLabTargets ? '<div style="margin-top:8px;"><button type="button" class="btn btn-secondary btn-sm" style="width:100%;" data-action="open-edit-target" data-id="' + m.id + '">Editar alvo médico</button></div>' : '') + '</div>';
        }).join("") +
      '</div>';
      bodyHtml = '<section class="surface"><div class="section-head"><h2 class="section-title">Exames filtrados para ' + esc(s.specialties[spec].label) + ' (' + allowedLabs.length + ')</h2><span class="section-meta">' + (rbac.canEditLabTargets ? "Edição de alvos habilitada" : "Visualização clínica somente leitura") + '</span></div>' + labsTable + labsCards + '</section>';
    } else if (tab === "meds_cardio") {
      bodyHtml = '<div class="grid-2"><section class="surface"><div class="section-head"><h2 class="section-title">Adesão Medicamentosa (30d)</h2></div><div class="list-stack">' + p.medsAndSupps.filter(function (m) { return m.kind === "medicamento"; }).map(function (m) { return '<div class="list-row"><div><strong>' + esc(m.name) + '</strong><div class="section-meta">' + esc(m.schedule) + ' · Estoque: ' + m.stockLeft + ' ' + esc(m.unit) + '</div></div><span class="status-cell status-ok">' + m.adherence30d + '%</span></div>'; }).join("") + '</div></section><section class="surface"><div class="section-head"><h2 class="section-title">Relatos de tolerância / efeitos colaterais</h2></div><div class="list-stack">' + p.sideEffects.map(function (se) { return '<div class="list-row"><div><strong>' + esc(se.date) + '</strong> · ' + esc(se.note) + '</div></div>'; }).join("") + '</div></section></div>';
    } else if (tab === "fisio_adm") {
      bodyHtml = '<div class="grid-2"><section class="surface"><div class="section-head"><h2 class="section-title">Amplitude de Movimento (ADM)</h2></div><div style="display:flex;flex-direction:column;gap:10px;">' +
        p.physiotherapy.romMetrics.map(function (rm) { var pct = Math.min(100, Math.round((rm.current / rm.target) * 100)); return '<div><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px;"><strong>' + esc(rm.joint) + '</strong><span class="tabular text-gold">' + rm.current + rm.unit + ' / ' + rm.target + rm.unit + ' (' + pct + '%)</span></div><div class="progress-track"><div class="progress-fill is-ok" style="width:' + pct + '%;"></div></div></div>'; }).join("") +
      '</div></section><section class="surface"><div class="section-head"><h2 class="section-title">Testes Funcionais e Simetria</h2></div><div class="list-stack">' +
        p.physiotherapy.functionalTests.map(function (ft) { return '<div class="list-row"><div><strong>' + esc(ft.name) + '</strong></div><div><strong class="tabular">' + esc(ft.value) + '</strong> <span class="status-cell status-ok">' + esc(ft.status) + '</span></div></div>'; }).join("") +
      '</div></section></div>';
    } else if (tab === "perf_cargas") {
      var sup = p.workouts.progressions.supino;
      bodyHtml = '<div class="grid-2"><section class="surface"><div class="section-head"><h2 class="section-title">Evolução de Força (Supino Halteres)</h2><span class="status-cell status-ok">+25% · ACWR ' + p.performance.acwr + '</span></div>' + Charts.renderPremiumLineChart(sup.history.map(function (h) { return { label: h.label, value: h.value }; }), { height: 170, unit: "kg" }) + '</section><section class="surface"><div class="section-head"><h2 class="section-title">Volume Semanal por Grupo Muscular</h2></div>' + Charts.renderMuscleVolumeBars(Data.computeWeeklyMuscleVolume(p.workouts)) + '</section></div>';
    } else if (tab === "prescrever") {
      bodyHtml = renderProWorkoutBuilder();
    } else if (tab === "nutricao") {
      bodyHtml = '<section class="surface"><div class="section-head"><h2 class="section-title">Pratos fotografados hoje e somatória</h2><span class="text-gold tabular">' + Math.round(totals.kcal) + '/' + p.nutrition.targets.kcal + ' kcal · ' + Math.round(totals.protein) + '/' + p.nutrition.targets.protein + 'g P</span></div><div class="list-stack">' + p.nutrition.mealsToday.map(function (m) { var th = m.photo ? '<img src="' + m.photo + '" alt="Prato">' : Charts.renderFallbackMealSvg(m.fallbackType || "omelete"); return '<div class="list-row"><div style="display:flex;align-items:center;gap:10px;"><div class="meal-thumb">' + th + '</div><div><strong>' + esc(m.title) + '</strong><div class="section-meta">' + esc(m.time) + ' · ' + esc(m.source) + '</div></div></div><div class="tabular" style="text-align:right;"><strong>' + Math.round(m.kcal) + ' kcal</strong><div class="delta-up">' + Math.round(m.protein) + 'g P</div></div></div>'; }).join("") + '</div></section>';
    } else if (tab === "corpo") {
      bodyHtml = '<section class="surface"><div class="section-head"><h2 class="section-title">Corpo, Meta e Densitometria (DEXA)</h2><div style="display:flex;gap:8px;"><button type="button" class="btn btn-primary btn-sm" data-action="open-dexa-modal">Subir DEXA (IA)</button><button type="button" class="btn btn-secondary btn-sm" data-action="open-manual-assessment">Avaliação manual</button></div></div><div class="grid-2"><div>' + Charts.renderWeightGoalChart(p.weightHistory, p.weightGoalKg, proj) + '</div><div>' + Charts.renderBodyGroupedBars(p.bodyAssessments) + '</div></div></section>';
    } else {
      bodyHtml = '<section class="surface"><div class="section-head"><h2 class="section-title">Mural Multidisciplinar (Care Team)</h2></div><div class="list-stack" style="margin-bottom:10px;">' + p.careTeamNotes.map(function (n) { return '<div class="list-row"><div><strong class="text-gold">' + esc(n.author) + '</strong> <span class="section-meta">· ' + esc(n.date) + '</span><div>' + esc(n.text) + '</div></div></div>'; }).join("") + '</div><form id="care-note-form" style="display:flex;gap:8px;"><input type="text" id="care-note-input" class="input" style="flex:1;" placeholder="Publicar nota interdisciplinar..."><button type="submit" class="btn btn-primary btn-sm">Publicar</button></form></section>';
    }

    if (window.EncorpeiClinical) bodyHtml += window.EncorpeiClinical.renderSpecialtyTabEnhancement(s, spec, tab);
    if (window.EncorpeiLifestyle && tab === "visao360" && (spec === "cardiologista" || spec === "endocrinologista" || spec === "nutrologo" || spec === "performance")) {
      bodyHtml += window.EncorpeiLifestyle.renderProHabitsSummary(s);
    }
    var haloHtml = window.EncorpeiClinical ? window.EncorpeiClinical.renderHaloPreVisitCopilot(s, spec) : "";
    return '<div class="page-header"><div><h1 class="page-title">' + esc(selectedPt.name) + ' · Visão ' + esc(s.specialties[spec].label) + '</h1><p class="page-subtitle">' + selectedPt.age + ' anos · ' + esc(selectedPt.program) + ' · ' + (selectedPt.status === "sem_dados" ? "Sem dados recentes" : "Prontidão " + selectedPt.readiness + "/100") + '</p></div><div class="header-controls"><button type="button" class="btn btn-secondary btn-sm" data-action="open-monthly-report">Resumo do Mês (PDF)</button><select class="select select-compact" id="record-patient-select">' + s.portfolio.map(function (pt) { return '<option value="' + pt.id + '" ' + (pt.id === selectedPt.id ? "selected" : "") + '>' + esc(pt.name) + '</option>'; }).join("") + '</select></div></div>' +
      '<div class="scope-shield"><span><strong>LGPD · Perfil ' + esc(s.specialties[spec].label) + ':</strong> Ocultos automaticamente: ' + esc(rbac.hiddenByLgpd.join(" · ")) + '</span><span class="text-gold">Acesso Auditado</span></div>' +
      haloHtml +
      (isLive ? '<div class="subtabs">' + tabsHtml + '</div>' : '') + bodyHtml;
  }

  function renderProAlertas() {
    var s = Data.state;
    return '<div class="page-header"><div><h1 class="page-title">Alertas (Fluxo Clínico) e Regras</h1><p class="page-subtitle">Aberto · Em avaliação · Contato feito · Resolvido · Risco clínico separado de silêncio operacional.</p></div></div><div class="split-main"><section class="surface"><div class="section-head"><h2 class="section-title">Fila de alertas (' + s.alerts.length + ')</h2></div><div class="list-stack">' + s.alerts.map(function (a) {
      var st = alertStageMeta(a.stage || (a.reviewed ? "resolvido" : "aberto"));
      var catLbl = a.category === "operacional" ? "Operacional" : "Clínico";
      return '<div class="list-row" style="flex-wrap:wrap;gap:8px;"><div style="flex:1;min-width:200px;"><strong>' + esc(a.patientName) + '</strong> <span class="status-cell ' + st.cls + '">' + st.label + '</span> <span class="section-meta">· ' + catLbl + ' · ' + esc(a.owner || "") + '</span><div class="section-meta">' + esc(a.title) + '</div></div><div style="display:flex;gap:6px;">' + (st.next ? '<button type="button" class="btn btn-secondary btn-sm" data-action="advance-alert-stage" data-id="' + a.id + '">' + st.btn + '</button>' : '') + '<button type="button" class="btn btn-subtle btn-sm" data-action="open-patient-record" data-id="' + a.patientId + '">Abrir</button></div></div>';
    }).join("") + '</div></section><section class="surface"><div class="section-head"><h2 class="section-title">Regras automáticas</h2></div><div class="list-stack">' + s.alertRules.map(function (r) { return '<div class="list-row"><span>' + esc(r.label) + '</span><label class="switch"><input type="checkbox" data-action="toggle-alert-rule" data-id="' + r.id + '" ' + (r.enabled ? "checked" : "") + '><span class="switch-slider"></span></label></div>'; }).join("") + '</div></section></div>';
  }

  function renderProProtocolos() {
    var s = Data.state;
    return '<div class="page-header"><div><h1 class="page-title">Protocolos, Jornadas e Padrões da Clínica</h1></div></div><div class="grid-3">' + s.protocols.map(function (pr) { return '<section class="surface" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;"><div><h2 class="section-title">' + esc(pr.name) + '</h2><p class="section-meta" style="margin-top:4px;">' + esc(pr.description) + '</p><div class="divider"></div><div class="list-stack">' + Object.keys(pr.targets).map(function (k) { var mk = s.patient.labs.biomarkers.find(function (b) { return b.id === k; }); var t = pr.targets[k]; return '<div class="list-row" style="padding:5px 0;"><span>' + esc(mk ? mk.name : k) + '</span><strong class="tabular text-gold">' + esc(Data.formatRange(t.min, t.max, mk ? mk.unit : "")) + '</strong></div>'; }).join("") + '</div></div><button type="button" class="btn btn-primary btn-sm" data-action="apply-protocol" data-id="' + pr.id + '">Aplicar a ' + esc(s.patient.name.split(" ")[0]) + '</button></section>'; }).join("") + '</div>' +
      (window.EncorpeiClinical ? window.EncorpeiClinical.renderAutomatedJourneysPro(s) : '');
  }

  function renderProClinica() {
    var s = Data.state, c = s.clinic, brand = Data.getActiveBrand(s);
    var isWl = brand.isWhiteLabel;
    var palette = [
      { label: "Ouro Champagne", accent: "#E8CF96", hover: "#F5E2B4", soft: "rgba(232, 207, 150, 0.14)" },
      { label: "Esmeralda Real", accent: "#22A978", hover: "#3AD195", soft: "rgba(58, 209, 149, 0.15)" },
      { label: "Azul Safira", accent: "#4A90D9", hover: "#70ADEB", soft: "rgba(74, 144, 217, 0.16)" },
      { label: "Platina Prata", accent: "#94A3B8", hover: "#CBD5E1", soft: "rgba(148, 163, 184, 0.16)" },
      { label: "Cobre Executivo", accent: "#C97A55", hover: "#DE9572", soft: "rgba(201, 122, 85, 0.15)" },
      { label: "Borgonha Longevidade", accent: "#C06478", hover: "#DB8295", soft: "rgba(192, 100, 120, 0.16)" }
    ];
    var shareUrl = (window.location.origin && window.location.origin !== "null" ? window.location.origin : "https://encorpei-saude.vercel.app") + "/?clinic=" + encodeURIComponent(c.customSlug || "cardiovida");
    var miniBrandMark = brand.isWhiteLabel
      ? (brand.logoDataUrl
          ? '<span class="wl-logo-medallion" style="width:42px;height:42px;border-color:' + esc(brand.accent) + ';"><img src="' + esc(brand.logoDataUrl) + '" alt="" /></span>'
          : '<span class="wl-mono-medallion" style="width:42px;height:42px;background:' + esc(brand.accent) + ';font-size:15px;">' + esc(brand.initials) + '</span>')
      : renderEcCareIconHtml(42);
    var miniSmallMark = brand.isWhiteLabel
      ? (brand.logoDataUrl
          ? '<span class="wl-logo-medallion" style="width:24px;height:24px;border-color:' + esc(brand.accent) + ';"><img src="' + esc(brand.logoDataUrl) + '" alt="" /></span>'
          : '<span class="wl-mono-medallion" style="width:24px;height:24px;background:' + esc(brand.accent) + ';font-size:10px;">' + esc(brand.initials) + '</span>')
      : renderEcCareIconHtml(24);

    return (
      renderModulePhotoHero({
        imgDark: "assets/doctor-fullbleed-dark.jpg",
        imgLight: "assets/doctor-fullbleed-light.jpg",
        kicker: "B2C ENCORPEI SAÚDE · WHITE-LABEL PARA CLÍNICAS",
        title: "Estúdio White-Label & Marca da Clínica",
        subtitle: "Escolha entre operar como Encorpei Saúde (B2C) ou vestir todo o app e login com o nome, logo e cores da sua clínica.",
        actionsHtml:
          '<button type="button" class="btn btn-primary btn-sm" data-action="set-wl-enabled" data-value="' + (isWl ? "0" : "1") + '">' + (isWl ? "Voltar para Encorpei Saúde B2C" : "Ativar White-Label agora") + '</button>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-action="preview-wl-patient">Ver App do Paciente</button>' +
          '<button type="button" class="btn btn-subtle btn-sm" data-action="go-login" data-role="patient">Ver Login</button>'
      }) +

      /* 1. DUAL MODEL SELECTOR */
      '<div class="wl-compare-grid">' +
        '<button type="button" class="wl-mode-card ' + (!isWl ? "is-active" : "") + '" data-action="set-wl-enabled" data-value="0">' +
          '<div class="wl-mode-card-top">' +
            '<span class="wl-mode-pill is-b2c">B2C · Não White-Label</span>' +
            (!isWl ? '<span class="status-cell status-ok">Ativo</span>' : '<span class="section-meta">Usar este</span>') +
          '</div>' +
          '<h2 class="wl-mode-card-title">Encorpei Saúde (Marca Própria)</h2>' +
          '<p class="wl-mode-card-desc">Venda direta ao consumidor com a identidade oficial Coroa Vital 360, Ouro Champagne e acesso livre ao app CEO 360º.</p>' +
        '</button>' +
        '<button type="button" class="wl-mode-card ' + (isWl ? "is-active" : "") + '" data-action="set-wl-enabled" data-value="1">' +
          '<div class="wl-mode-card-top">' +
            '<span class="wl-mode-pill is-wl">B2B2C · White-Label</span>' +
            (isWl ? '<span class="status-cell status-ok">Ativo</span>' : '<span class="section-meta">Ativar</span>') +
          '</div>' +
          '<h2 class="wl-mode-card-title">Clínica do Médico (' + esc(c.customBrandName || "Minha Clínica") + ')</h2>' +
          '<p class="wl-mode-card-desc">Personalize nome, logo, slogan, link de convite e cor metálica. Seus pacientes entram no app da sua clínica.</p>' +
        '</button>' +
      '</div>' +

      /* 1B. SPECIALTY PACK & PATIENT SCOPE CONTROL (B2B) */
      '<section class="surface surface-tight">' +
        '<div class="section-head" style="margin-bottom:8px;">' +
          '<div><h2 class="section-title">Especialidade da clínica & escopo do paciente</h2><span class="section-meta">Defina o que o paciente vê ao entrar com o seu login (Pulseira H59 ativa apenas em Cardiologia e B2C)</span></div>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-action="go-vertical" data-vertical="' + esc(c.primarySpecialty || s.ui.proSpecialty) + '">Abrir Landing desta Especialidade</button>' +
        '</div>' +
        '<div class="grid-2">' +
          '<div class="field-group">' +
            '<span class="field-label">Especialidade principal</span>' +
            '<div class="v360-pill-grid">' +
              Object.keys(Data.SPECIALTY_PATIENT_PACKS || {}).map(function (sk) {
                var pk = Data.SPECIALTY_PATIENT_PACKS[sk];
                return '<button type="button" class="v360-choice-pill ' + ((c.primarySpecialty || "cardiologista") === sk ? "is-active" : "") + '" data-action="set-clinic-specialty" data-value="' + sk + '">' + esc(pk.shortLabel) + (pk.hasWearable ? " · Pulseira" : "") + '</button>';
              }).join("") +
            '</div>' +
          '</div>' +
          '<div class="field-group">' +
            '<span class="field-label">O que o paciente enxerga no app</span>' +
            '<div class="segmented" role="group" aria-label="Escopo do app do paciente">' +
              '<button type="button" class="segmented-btn ' + (c.patientAppScope !== "completo" ? "is-active" : "") + '" data-action="set-clinic-scope" data-value="focado">Só minha especialidade (Focado)</button>' +
              '<button type="button" class="segmented-btn ' + (c.patientAppScope === "completo" ? "is-active" : "") + '" data-action="set-clinic-scope" data-value="completo">App Completo (CEO 360º)</button>' +
            '</div>' +
            '<span class="section-meta">' + ((c.primarySpecialty || "cardiologista") === "cardiologista" ? "Cardiologia: Pulseira H59 habilitada no app do paciente e nos convites." : "Esta especialidade roda 100% no celular, sem exibir módulo de pulseira.") + '</span>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* 2. 1-CLICK PRESETS */
      '<section class="surface surface-tight">' +
        '<div class="section-head" style="margin-bottom:8px;">' +
          '<div><h2 class="section-title">Presets rápidos em 1 toque</h2><span class="section-meta">Teste instantaneamente como fica o app em diferentes clínicas</span></div>' +
        '</div>' +
        '<div class="wl-preset-row">' +
          Data.WHITE_LABEL_PRESETS.map(function (pr) {
            var activePreset = (pr.mode === "b2c" && !isWl) || (pr.mode === "wl" && isWl && c.customSlug === pr.slug && c.customBrandName === pr.brandName);
            return (
              '<button type="button" class="wl-preset-chip ' + (activePreset ? "is-active" : "") + '" data-action="apply-wl-preset" data-id="' + pr.id + '">' +
                '<span class="wl-preset-dot" style="background:' + pr.accent + ';"></span>' +
                '<span><strong>' + esc(pr.label) + '</strong><small>' + esc(pr.desc) + '</small></span>' +
              '</button>'
            );
          }).join("") +
        '</div>' +
      '</section>' +

      /* 3. BRAND EDITOR + LIVE DUAL PREVIEW */
      '<div class="wl-studio-grid">' +
        '<section class="surface">' +
          '<div class="section-head">' +
            '<div><h2 class="section-title">Configurar identidade da clínica</h2><span class="section-meta">As mudanças refletem na hora no Login, Topbar e App do Paciente</span></div>' +
          '</div>' +
          '<form id="wl-brand-form" class="wl-form">' +
            '<div class="grid-2">' +
              '<div class="field-group"><label class="field-label" for="wl-name-input">Nome da clínica ou marca</label><input type="text" id="wl-name-input" name="brandName" class="input" placeholder="Ex: Instituto CardioVida" value="' + esc(c.customBrandName) + '" required></div>' +
              '<div class="field-group"><label class="field-label" for="wl-invite-input">Código de convite dos pacientes</label><input type="text" id="wl-invite-input" name="inviteCode" class="input tabular" placeholder="CLINICA-2026" value="' + esc(c.inviteCode) + '" required></div>' +
            '</div>' +
            '<div class="field-group"><label class="field-label" for="wl-tagline-input">Slogan ou subtítulo clínico</label><input type="text" id="wl-tagline-input" name="tagline" class="input" placeholder="Ex: Cardiologia Preventiva & Longevidade 360º" value="' + esc(c.customTagline) + '"></div>' +
            '<div class="wl-logo-upload-row">' +
              '<div class="wl-logo-preview-box">' + (c.customLogoDataUrl ? '<img src="' + esc(c.customLogoDataUrl) + '" alt="Logo da clínica">' : '<span class="wl-mono-medallion" style="width:44px;height:44px;background:' + esc(c.wlAccent) + ';font-size:16px;">' + esc(Data.buildBrandInitials(c.customBrandName)) + '</span>') + '</div>' +
              '<div style="flex:1;min-width:180px;">' +
                '<div style="font-size:0.86rem;font-weight:700;">Logo própria da clínica</div>' +
                '<div class="section-meta">PNG, JPG ou WebP · redimensionada automaticamente no aparelho.</div>' +
                '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">' +
                  '<label class="btn btn-secondary btn-sm" style="cursor:pointer;">↑ Subir logo<input type="file" id="wl-logo-upload" accept="image/*" style="display:none;"></label>' +
                  (c.customLogoDataUrl ? '<button type="button" class="btn btn-subtle btn-sm" data-action="clear-wl-logo">Usar monograma automático</button>' : '') +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="field-group">' +
              '<span class="field-label">Cor metálica / acento da marca</span>' +
              '<div class="swatch-row">' +
                palette.map(function (sw) {
                  return '<button type="button" class="swatch-btn ' + (c.wlAccent === sw.accent ? "is-active" : "") + '" style="background:' + sw.accent + ';" title="' + sw.label + '" aria-label="' + sw.label + '" data-action="set-wl-color" data-accent="' + sw.accent + '" data-hover="' + sw.hover + '" data-soft="' + sw.soft + '"></button>';
                }).join("") +
              '</div>' +
            '</div>' +
            '<div class="field-group">' +
              '<label class="field-label" for="wl-slug-input">Slug do link exclusivo</label>' +
              '<div class="wl-slug-row">' +
                '<input type="text" id="wl-slug-input" name="slug" class="input" value="' + esc(c.customSlug) + '" placeholder="cardiovida">' +
                '<button type="button" class="btn btn-secondary btn-sm" data-action="copy-wl-link">Copiar link White-Label</button>' +
              '</div>' +
              '<span class="section-meta" style="word-break:break-all;">' + esc(shareUrl) + '</span>' +
            '</div>' +
            '<div class="field-group">' +
              '<span class="field-label">Selo de rodapé</span>' +
              '<div class="segmented" role="group" aria-label="Selo de rodapé White-Label">' +
                '<button type="button" class="segmented-btn ' + (!c.showPoweredBy ? "is-active" : "") + '" data-action="set-wl-powered" data-value="0">White-Label 100% Puro</button>' +
                '<button type="button" class="segmented-btn ' + (c.showPoweredBy ? "is-active" : "") + '" data-action="set-wl-powered" data-value="1">Co-branded (Tecnologia Encorpei)</button>' +
              '</div>' +
            '</div>' +
            '<button type="submit" class="btn btn-primary" style="width:100%;">Salvar e aplicar identidade</button>' +
          '</form>' +
        '</section>' +

        /* LIVE DUAL PREVIEW */
        '<section class="surface wl-preview-panel">' +
          '<div class="section-head">' +
            '<div><h2 class="section-title">Preview ao vivo</h2><span class="section-meta">Como seus pacientes enxergam hoje</span></div>' +
            '<span class="wl-mode-pill ' + (brand.isWhiteLabel ? "is-wl" : "is-b2c") + '">' + (brand.isWhiteLabel ? "White-Label" : "B2C Encorpei") + '</span>' +
          '</div>' +
          '<div class="wl-preview-stage">' +
            '<div class="wl-mini-device">' +
              '<div class="wl-mini-label">1. Login da clínica</div>' +
              '<div class="wl-mini-login-card" style="border-color:' + esc(brand.accent) + '44;">' +
                miniBrandMark +
                '<strong class="wl-mini-brand">' + esc(brand.name) + '</strong>' +
                '<span class="wl-mini-tag">' + esc(brand.tagline) + '</span>' +
                '<div class="wl-mini-input">paciente@email.com</div>' +
                '<div class="wl-mini-cta" style="background:' + esc(brand.accent) + ';">Entrar no App</div>' +
                '<span class="wl-mini-foot">' + (brand.isWhiteLabel ? (brand.showPoweredBy ? "Tecnologia Encorpei Saúde" : "Exclusivo " + esc(brand.name)) : "Encorpei Saúde · B2C") + '</span>' +
              '</div>' +
              '<button type="button" class="btn btn-subtle btn-sm" style="width:100%;" data-action="go-login" data-role="patient">Abrir Login</button>' +
            '</div>' +
            '<div class="wl-mini-device">' +
              '<div class="wl-mini-label">2. App do Paciente (CEO 360º)</div>' +
              '<div class="wl-mini-app-card" style="border-color:' + esc(brand.accent) + '44;">' +
                '<div class="wl-mini-topbar">' + miniSmallMark + '<span>' + esc(brand.name) + '</span></div>' +
                '<div class="wl-mini-hero-pill" style="background:' + esc(brand.accentSoft) + ';color:' + esc(brand.accent) + ';">CEO 360º · 80%</div>' +
                '<div class="wl-mini-kpi-row">' +
                  '<div><small>Calorias</small><strong>2.150</strong></div>' +
                  '<div><small>Água</small><strong>2.4L</strong></div>' +
                '</div>' +
                '<div class="wl-mini-bar"><span style="width:80%;background:' + esc(brand.accent) + ';"></span></div>' +
                '<span class="wl-mini-foot">Convite: <strong>' + esc(brand.inviteCode) + '</strong></span>' +
              '</div>' +
              '<button type="button" class="btn btn-secondary btn-sm" style="width:100%;" data-action="preview-wl-patient">Abrir App do Paciente</button>' +
            '</div>' +
          '</div>' +
        '</section>' +
      '</div>' +

      /* 4. CLINIC CAPACITY & H59 KPIs */
      '<div class="grid-4">' +
        '<div class="surface surface-tight"><div class="metric-label">Plano</div><div class="metric-value text-gold">' + (isWl ? "White-Label" : "B2C + Pro") + '</div><div class="section-meta">R$ 1.290/mês</div></div>' +
        '<div class="surface surface-tight"><div class="metric-label">Pacientes</div><div class="metric-value tabular">' + c.seatsUsed + '/' + c.seatsLimit + '</div><div class="section-meta">27% capacidade</div></div>' +
        '<div class="surface surface-tight"><div class="metric-label">Pulseiras H59</div><div class="metric-value tabular">' + c.h59Allocated + ' ativas</div><div class="section-meta">' + c.h59Stock + ' estoque</div></div>' +
        '<div class="surface surface-tight"><div class="metric-label">Receita programas</div><div class="metric-value tabular delta-up">R$ ' + c.monthlyProgramRevenue.toLocaleString("pt-BR") + '</div><div class="section-meta">ROI 37x</div></div>' +
      '</div>' +
      (window.EncorpeiClinical ? window.EncorpeiClinical.renderClinicOpsSuite(s) : '')
    );
  }

  function renderPlanoPage() {
    var s = Data.state, mrr = s.ui.mrrPros * 290 + s.ui.mrrClinics * 1290, arr = mrr * 12, estPatients = s.ui.mrrPros * 42 + s.ui.mrrClinics * 180;
    var grossMargin = mrr > 0 ? Math.round(((mrr - Math.round(estPatients * 2.8)) / mrr) * 100) : 0;
    return '<div class="page-header"><div><h1 class="page-title">Mapa Executivo, Matriz RBAC e Simulador B2B2C</h1><p class="page-subtitle">Plano completo em docs/PLANO-MESTRE.md.</p></div></div>' +
      '<div class="grid-3"><section class="surface"><h2 class="section-title text-gold">1. RBAC Real por Especialidade</h2><p class="section-meta" style="margin-top:4px;">Cardio vê ECG/arritmia e MRPA; Endo vê GLP-1 e HOMA-IR; Nutri ajusta macros ao vivo; Fisio gere ADM/EVA; Personal vê 70 aparelhos e ACWR sem acesso a dados sigilosos médicos.</p></section><section class="surface"><h2 class="section-title text-gold">2. Índices de Longevidade</h2><p class="section-meta" style="margin-top:4px;">Idade biológica estimada, HOMA-IR, TG/HDL, RCE Cintura-Estatura, TIR MRPA, ACWR e leitura IA de Exames e Densitometria DEXA.</p></section><section class="surface"><h2 class="section-title text-gold">3. Dual Theme + Compliance</h2><p class="section-meta" style="margin-top:4px;">Modo Escuro Obsidian Futurista e Modo Claro Porcelana & Ouro Bronze com LGPD Art. 11, ANVISA RDC 657/2022 e CFM 2.454/2026.</p></section></div>' +
      '<section class="surface"><div class="section-head"><h2 class="section-title">Simulador de Receita Recorrente (MRR / ARR)</h2></div><div class="grid-2"><div style="display:flex;flex-direction:column;gap:12px;"><div><div style="display:flex;justify-content:space-between;font-weight:600;margin-bottom:4px;"><span>Profissionais (ticket R$ 290)</span><span class="tabular text-gold">' + s.ui.mrrPros + '</span></div><input type="range" min="10" max="1500" step="10" value="' + s.ui.mrrPros + '" id="mrr-pros-slider" style="width:100%;accent-color:var(--accent);"></div><div><div style="display:flex;justify-content:space-between;font-weight:600;margin-bottom:4px;"><span>Clínicas White-Label (R$ 1.290)</span><span class="tabular text-gold">' + s.ui.mrrClinics + '</span></div><input type="range" min="0" max="200" step="2" value="' + s.ui.mrrClinics + '" id="mrr-clinics-slider" style="width:100%;accent-color:var(--accent);"></div></div><div class="bento-2"><div class="surface-tint"><div class="metric-label">MRR estimado</div><div class="metric-value tabular text-gold">R$ ' + mrr.toLocaleString("pt-BR") + '</div></div><div class="surface-tint"><div class="metric-label">ARR anualizado</div><div class="metric-value tabular">R$ ' + arr.toLocaleString("pt-BR") + '</div></div><div class="surface-tint"><div class="metric-label">Pacientes ativos</div><div class="metric-value tabular">' + estPatients.toLocaleString("pt-BR") + '</div></div><div class="surface-tint"><div class="metric-label">Margem bruta</div><div class="metric-value tabular delta-up">' + grossMargin + '%</div></div></div></div></section>';
  }

  function openAssessmentFormModal(prefill, isDexaMode) {
    var d = prefill || { date: "07/12/2026", evaluator: Data.state.ui.workspace === "pro" ? Data.state.specialties[Data.state.ui.proSpecialty].doctorName : "Registro manual", method: isDexaMode ? "Densitometria DEXA" : "Avaliação Física", weight: Data.state.patient.weightCurrentKg, bodyFatPct: 18.0, fatMassKg: 14.8, skeletalMuscleKg: 38.0, almIndex: 8.7, vatCm2: 65, bmdTotal: 1.24, tScoreLumbar: 0.8, bmrKcal: 1940, waistCm: 87.5, abdomenCm: 89.5, armCm: 37.2, thighCm: 58.6 };
    var dexaBox = isDexaMode ? '<div class="surface-tint" style="margin-bottom:12px;"><div style="font-weight:700;margin-bottom:5px;">Leitura IA de Densitometria Óssea (DEXA) / Bioimpedância</div><div style="display:flex;gap:8px;flex-wrap:wrap;"><button type="button" class="btn btn-primary btn-sm" data-action="fill-dexa-ai">Simular leitura IA (DEXA Fleury)</button><label class="btn btn-secondary btn-sm" style="cursor:pointer;">Subir PDF / Foto<input type="file" id="dexa-file-input" accept=".pdf,image/*" style="display:none;"></label></div></div>' : '';
    openModal(isDexaMode ? "Subir Densitometria Óssea (DEXA) IA" : "Nova Avaliação Corporal", dexaBox +
      '<form id="assessment-modal-form" style="display:flex;flex-direction:column;gap:10px;"><div class="grid-2"><div class="field-group"><label class="field-label">Data</label><input type="text" name="date" class="input" value="' + esc(d.date) + '" required></div><div class="field-group"><label class="field-label">Método</label><input type="text" name="method" class="input" value="' + esc(d.method) + '" required></div></div><div class="field-group"><label class="field-label">Profissional / Laboratório</label><input type="text" name="evaluator" class="input" value="' + esc(d.evaluator) + '" required></div><div class="grid-3"><div class="field-group"><label class="field-label">Peso (kg)</label><input type="number" step="0.1" name="weight" class="input" value="' + d.weight + '" required></div><div class="field-group"><label class="field-label">% Gordura</label><input type="number" step="0.1" name="bodyFatPct" class="input" value="' + d.bodyFatPct + '" required></div><div class="field-group"><label class="field-label">Massa gorda</label><input type="number" step="0.1" name="fatMassKg" class="input" value="' + d.fatMassKg + '" required></div></div><div class="grid-3"><div class="field-group"><label class="field-label">Músculo (kg)</label><input type="number" step="0.1" name="skeletalMuscleKg" class="input" value="' + d.skeletalMuscleKg + '" required></div><div class="field-group"><label class="field-label">ALM/h²</label><input type="number" step="0.1" name="almIndex" class="input" value="' + d.almIndex + '"></div><div class="field-group"><label class="field-label">VAT (cm²)</label><input type="number" step="1" name="vatCm2" class="input" value="' + d.vatCm2 + '"></div></div><div class="grid-3"><div class="field-group"><label class="field-label">DMO</label><input type="number" step="0.01" name="bmdTotal" class="input" value="' + d.bmdTotal + '"></div><div class="field-group"><label class="field-label">T-Score</label><input type="number" step="0.1" name="tScoreLumbar" class="input" value="' + d.tScoreLumbar + '"></div><div class="field-group"><label class="field-label">TMB</label><input type="number" step="10" name="bmrKcal" class="input" value="' + d.bmrKcal + '"></div></div><div class="grid-4" style="gap:6px;"><div class="field-group"><label class="field-label">Cintura</label><input type="number" step="0.1" name="waistCm" class="input" value="' + d.waistCm + '"></div><div class="field-group"><label class="field-label">Abdômen</label><input type="number" step="0.1" name="abdomenCm" class="input" value="' + d.abdomenCm + '"></div><div class="field-group"><label class="field-label">Braço D</label><input type="number" step="0.1" name="armCm" class="input" value="' + d.armCm + '"></div><div class="field-group"><label class="field-label">Coxa D</label><input type="number" step="0.1" name="thighCm" class="input" value="' + d.thighCm + '"></div></div><div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Salvar</button></div></form>'
    );
  }

  function updateLandingNavScroll() {
    var nav = document.getElementById("landing-nav");
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 24);
  }

  function renderLandingPhoneScreen(pageId, overrideSpec) {
    var s = Data.state;
    var mapP = {
      hoje: renderPatientHoje,
      visao360: renderPatientVisao360,
      jejum: renderPatientJejum,
      fisioterapia: renderPatientFisioterapia,
      pulseira: renderPatientPulseira,
      nutricao: renderPatientNutricao,
      treinos: renderPatientTreinos,
      corpo: renderPatientCorpo,
      exames: renderPatientExames,
      remedios: renderPatientRemedios,
      bemestar: renderPatientBemEstar
    };
    if (!overrideSpec) {
      return (mapP[pageId] || renderPatientHoje)();
    }
    var prevOrigin = s.ui.patientOrigin;
    var prevSpec = s.ui.patientSpecialty;
    var prevScope = s.clinic.patientAppScope;
    var prevReturn = s.ui.wlPreviewReturnPro;
    s.ui.patientOrigin = "b2b";
    s.ui.patientSpecialty = overrideSpec;
    s.clinic.patientAppScope = "focado";
    s.ui.wlPreviewReturnPro = false;
    var html = "";
    try {
      html = (mapP[pageId] || renderPatientHoje)();
    } finally {
      s.ui.patientOrigin = prevOrigin;
      s.ui.patientSpecialty = prevSpec;
      s.clinic.patientAppScope = prevScope;
      s.ui.wlPreviewReturnPro = prevReturn;
    }
    return html;
  }

  function renderMain() {
    var s = Data.state;
    if (window.EncorpeiClinical) window.EncorpeiClinical.ensureClinicalState(s);
    if (window.EncorpeiLifestyle) window.EncorpeiLifestyle.ensureLifestyleState(s);
    applyThemeFromClinic();
    syncPortfolioLivePatient();

    var portalRoot = document.getElementById("portal-root");
    var topbar = document.getElementById("topbar");
    var appShell = document.getElementById("app-shell");
    var mobileNav = document.getElementById("mobile-nav");
    var route = s.ui.route || "landing";

    // Enforce authentication for private platforms
    if ((route === "patient" || route === "pro") && !s.auth.isAuthenticated) {
      s.ui.loginRole = route;
      route = "login";
      s.ui.route = "login";
    }

    if (route === "landing" || route === "login" || route === "plan") {
      if (Charts && Charts.stopLiveEcgCanvases) Charts.stopLiveEcgCanvases();
      topbar.style.display = "none";
      appShell.style.display = "none";
      mobileNav.style.display = "none";
      portalRoot.style.display = "block";
      if (route === "landing") {
        var prevScrollEl = document.getElementById("landing-phone-scroll");
        var prevPhoneScroll = prevScrollEl ? prevScrollEl.scrollTop : 0;
        var prevPhoneTab = prevScrollEl ? prevScrollEl.getAttribute("data-tab") : null;
        portalRoot.innerHTML = window.EncorpeiPortal.renderLanding(s, Data, Charts, ICONS, renderLandingPhoneScreen);
        var nextScrollEl = document.getElementById("landing-phone-scroll");
        if (nextScrollEl && prevPhoneTab && nextScrollEl.getAttribute("data-tab") === prevPhoneTab) {
          nextScrollEl.scrollTop = prevPhoneScroll;
        }
        updateLandingNavScroll();
        if (window.EncorpeiPortal.startLandingEngine) window.EncorpeiPortal.startLandingEngine(s);
        if (Charts && Charts.mountLiveEcgCanvases) Charts.mountLiveEcgCanvases();
      } else if (route === "login") {
        if (window.EncorpeiPortal.stopLandingEngine) window.EncorpeiPortal.stopLandingEngine();
        portalRoot.innerHTML = window.EncorpeiPortal.renderLogin(s, Data, ICONS);
      } else {
        if (window.EncorpeiPortal.stopLandingEngine) window.EncorpeiPortal.stopLandingEngine();
        portalRoot.innerHTML = window.EncorpeiPortal.renderPlanStandalone(s, renderPlanoPage());
      }
      return;
    }

    if (window.EncorpeiPortal && window.EncorpeiPortal.stopLandingEngine) window.EncorpeiPortal.stopLandingEngine();

    portalRoot.style.display = "none";
    portalRoot.innerHTML = "";
    topbar.style.display = "";
    appShell.style.display = "";
    mobileNav.style.display = "";
    s.ui.workspace = route;

    var identityEl = document.getElementById("platform-identity");
    var activeBrandTop = Data.getActiveBrand(s);
    var modePillHtml = activeBrandTop.isWhiteLabel
      ? ' <span class="wl-mode-pill is-wl" style="margin-left:6px;">White-Label · ' + esc(activeBrandTop.name) + '</span>'
      : (route === "patient" && Data.state.ui.patientOrigin === "b2b"
          ? ' <span class="wl-mode-pill is-wl" style="margin-left:6px;">' + esc((Data.SPECIALTY_PATIENT_PACKS[Data.state.ui.patientSpecialty] || {}).label || "B2B") + '</span>'
          : ' <span class="wl-mode-pill is-b2c" style="margin-left:6px;">B2C</span>');
    if (identityEl) {
      if (route === "patient") {
        identityEl.innerHTML = '<strong>Área do Paciente</strong> · ' + esc(s.auth.displayName || s.patient.name) + modePillHtml;
      } else {
        var spAuth = s.specialties[s.ui.proSpecialty];
        identityEl.innerHTML = '<strong>Painel do Médico</strong> · ' + esc(spAuth.doctorName) + ' · ' + esc(spAuth.doctorReg) + modePillHtml;
      }
    }

    renderTopbarActions();
    renderSidebarAndMobileNav();

    var main = document.getElementById("main-content"), html = "";
    var phoneBrandMini = activeBrandTop.isWhiteLabel
      ? (activeBrandTop.logoDataUrl
          ? '<span class="wl-logo-medallion" style="width:20px;height:20px;border-color:' + esc(activeBrandTop.accent) + ';"><img src="' + esc(activeBrandTop.logoDataUrl) + '" alt="" /></span>'
          : '<span class="wl-mono-medallion" style="width:20px;height:20px;background:' + esc(activeBrandTop.accent) + ';font-size:8.5px;">' + esc(activeBrandTop.initials) + '</span>')
      : renderEcCareIconHtml(20);
    if (route === "patient") {
      var expRoute = getPatientExp();
      if (expRoute.allowedPages.indexOf(s.ui.patientPage) === -1) s.ui.patientPage = "hoje";
      var mapP = { hoje: renderPatientHoje, visao360: renderPatientVisao360, jejum: renderPatientJejum, fisioterapia: renderPatientFisioterapia, pulseira: renderPatientPulseira, nutricao: renderPatientNutricao, treinos: renderPatientTreinos, corpo: renderPatientCorpo, exames: renderPatientExames, remedios: renderPatientRemedios, bemestar: renderPatientBemEstar };
      var innerHtml = (mapP[s.ui.patientPage] || renderPatientHoje)();
      if (s.ui.mobileSim) {
        var curNav = PATIENT_NAV.find(function (n) { return n.id === s.ui.patientPage; }) || PATIENT_NAV[0];
        var simNavList = PATIENT_NAV.filter(function (n) { return expRoute.allowedPages.indexOf(n.id) !== -1; });
        html = '<div class="phone-chassis"><div class="phone-statusbar"><span>09:41</span><div class="phone-island"></div><span>5G' + (expRoute.hasWearable ? ' · ' + s.patient.wearable.battery + '%' : '') + '</span></div><div class="phone-app-header"><div style="display:flex;align-items:center;gap:6px;font-family:var(--font-display);font-weight:800;font-size:13.5px;color:var(--accent);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + phoneBrandMini + '<span>' + esc(activeBrandTop.name) + '</span></div><div style="display:flex;align-items:center;gap:8px;flex-shrink:0;"><span class="section-meta">' + esc(curNav.shortLabel) + '</span><span class="avatar-circle" style="width:26px;height:26px;font-size:11px;">' + esc(s.patient.initials) + '</span></div></div><div class="phone-scroll-body" id="phone-scroll-body">' + innerHtml + '</div><div class="phone-tabbar">' + renderPatientTabBarHtml() + '</div><div class="mobile-sheet-root" id="phone-sheet-root" aria-hidden="true"></div></div>' +
          '<aside class="phone-companion"><div class="surface surface-tight"><h2 class="section-title">App do Paciente · Mobile</h2><p class="section-meta" style="margin-top:4px;">' + esc(expRoute.scopeLabel) + '</p><div class="nav-list" style="margin-top:8px;">' + simNavList.map(function (n) { return '<button type="button" class="nav-item ' + (s.ui.patientPage === n.id ? "is-active" : "") + '" data-patient-page="' + n.id + '" style="padding:6px 9px;"><span class="nav-item-left">' + ICONS[n.icon] + '<span>' + esc(n.label) + '</span></span></button>'; }).join("") + '</div><div class="divider"></div><button type="button" class="btn btn-secondary btn-sm" style="width:100%;" data-action="logout">Trocar conta / Sair</button></div></aside>';
      } else { html = innerHtml; }
    } else {
      var mapPro = { mesa: renderProMesa, pacientes: renderProPacientes, prontuario: renderProProntuario, alertas: renderProAlertas, protocolos: renderProProtocolos, clinica: renderProClinica };
      var innerPro = (mapPro[s.ui.proPage] || renderProMesa)();
      if (s.ui.mobileSim) {
        var spCur = s.specialties[s.ui.proSpecialty];
        var curProNav = PRO_NAV.find(function (n) { return n.id === s.ui.proPage; }) || PRO_NAV[0];
        var proInit = spCur.doctorName.replace("Dr. ", "").replace("Dra. ", "").split(" ").map(function (w) { return w[0]; }).slice(0, 2).join("");
        html = '<div class="phone-chassis"><div class="phone-statusbar"><span>09:41</span><div class="phone-island"></div><span>5G · MFA</span></div><div class="phone-app-header"><div style="display:flex;align-items:center;gap:6px;font-family:var(--font-display);font-weight:800;font-size:13.5px;color:var(--accent);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + phoneBrandMini + '<span>' + esc(activeBrandTop.isWhiteLabel ? activeBrandTop.name : "Painel do Médico") + '</span></div><div style="display:flex;align-items:center;gap:8px;flex-shrink:0;"><span class="section-meta">' + esc(curProNav.shortLabel) + '</span><span class="avatar-circle" style="width:26px;height:26px;font-size:11px;">' + esc(proInit) + '</span></div></div><div class="phone-scroll-body" id="phone-scroll-body">' + innerPro + '</div><div class="phone-tabbar">' + renderProTabBarHtml() + '</div><div class="mobile-sheet-root" id="phone-sheet-root" aria-hidden="true"></div></div>' +
          '<aside class="phone-companion"><div class="surface surface-tight"><h2 class="section-title">Painel do Médico · Mobile</h2><p class="section-meta" style="margin-top:4px;">Perfil ativo: <strong>' + esc(spCur.label) + '</strong> (' + esc(spCur.doctorReg) + ')</p><div class="nav-list" style="margin-top:8px;">' + PRO_NAV.map(function (n) { return '<button type="button" class="nav-item ' + (s.ui.proPage === n.id ? "is-active" : "") + '" data-pro-page="' + n.id + '" style="padding:6px 9px;"><span class="nav-item-left">' + ICONS[n.icon] + '<span>' + esc(n.label) + '</span></span></button>'; }).join("") + '</div><div class="divider"></div><button type="button" class="btn btn-secondary btn-sm" style="width:100%;" data-action="logout">Trocar conta / Sair</button></div></aside>';
      } else { html = innerPro; }
    }
    main.innerHTML = html;
    if (Charts && Charts.mountLiveEcgCanvases) Charts.mountLiveEcgCanvases();
    animateHumanBody360();
    if (s.patient && s.patient.fasting && s.patient.fasting.active) ensureTimerLoop();
  }

  /* ==================== TOOLTIP & EVENTS ==================== */
  var tooltipEl = document.getElementById("chart-tooltip");
  document.addEventListener("pointerover", function (e) {
    var hit = e.target.closest ? e.target.closest(".svg-hit") : null;
    if (!hit) return;
    tooltipEl.innerHTML = '<div style="font-size:12px;color:#9BA1AE;">' + esc(hit.getAttribute("data-tip-title") || "") + '</div><div style="font-family:var(--font-display);font-size:14px;font-weight:800;color:#F5DFA6;margin-top:2px;">' + esc(hit.getAttribute("data-tip-value") || "") + '</div>' + (hit.getAttribute("data-tip-sub") ? '<div style="font-size:12px;color:#CBD0DA;margin-top:2px;">' + esc(hit.getAttribute("data-tip-sub")) + '</div>' : '');
    tooltipEl.classList.add("is-visible");
  });
  document.addEventListener("pointermove", function (e) {
    if (!tooltipEl.classList.contains("is-visible")) return;
    tooltipEl.style.left = Math.min(window.innerWidth - 250, e.clientX + 14) + "px";
    tooltipEl.style.top = Math.max(12, e.clientY - 68) + "px";
  });
  document.addEventListener("pointerout", function (e) { if (e.target.closest && e.target.closest(".svg-hit")) tooltipEl.classList.remove("is-visible"); });

  document.addEventListener("click", function (e) {
    var s = Data.state;
    if (e.target && e.target.id === "phone-sheet-root") { closeMobileSheet(); return; }
    var wsBtn = e.target.closest("[data-workspace]");
    if (wsBtn) { closeMobileSheet(); s.ui.workspace = wsBtn.getAttribute("data-workspace"); Data.save(); renderMain(); window.scrollTo({ top: 0, behavior: "instant" }); return; }
    var pNav = e.target.closest("[data-patient-page]");
    if (pNav) {
      closeMobileSheet();
      var targetPatientPage = pNav.getAttribute("data-patient-page");
      if (s.ui.route === "landing") {
        s.ui.landingPhoneTab = targetPatientPage;
        Data.save();
        renderMain();
        var lps = document.getElementById("landing-phone-scroll");
        if (lps) lps.scrollTop = 0;
        return;
      }
      s.ui.route = "patient";
      s.ui.workspace = "patient";
      s.ui.patientPage = targetPatientPage;
      Data.save();
      renderMain();
      var psb = document.getElementById("phone-scroll-body");
      if (psb) psb.scrollTop = 0;
      else window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    var proNav = e.target.closest("[data-pro-page]");
    if (proNav) { closeMobileSheet(); s.ui.route = "pro"; s.ui.workspace = "pro"; s.ui.proPage = proNav.getAttribute("data-pro-page"); Data.save(); renderMain(); var psb2 = document.getElementById("phone-scroll-body"); if (psb2) psb2.scrollTop = 0; else window.scrollTo({ top: 0, behavior: "instant" }); return; }

    var actEl = e.target.closest("[data-action]");
    if (!actEl) return;
    var action = actEl.getAttribute("data-action");

    if (action === "set-theme") { s.ui.theme = actEl.getAttribute("data-value"); Data.save(); renderMain(); }
    else if (action === "go-landing") { closeMobileSheet(); closeModal(); s.ui.route = "landing"; Data.save(); renderMain(); window.scrollTo({ top: 0, behavior: "instant" }); }
    else if (action === "go-login") { closeMobileSheet(); closeModal(); var rRole = actEl.getAttribute("data-role"); if (rRole) s.ui.loginRole = rRole; s.ui.route = "login"; Data.save(); renderMain(); window.scrollTo({ top: 0, behavior: "instant" }); }
    else if (action === "go-login-closing") { s.ui.loginRole = s.ui.landingClosingRole || "patient"; s.ui.route = "login"; Data.save(); renderMain(); window.scrollTo({ top: 0, behavior: "instant" }); }
    else if (action === "go-plan") { closeMobileSheet(); closeModal(); s.ui.route = "plan"; Data.save(); renderMain(); window.scrollTo({ top: 0, behavior: "instant" }); }
    else if (action === "set-landing-preview") { s.ui.landingPreviewRole = actEl.getAttribute("data-value"); Data.save(); renderMain(); }
    else if (action === "set-landing-module") { s.ui.landingModuleTab = actEl.getAttribute("data-value"); Data.save(); renderMain(); }
    else if (action === "set-landing-physio") { s.ui.landingPhysioMode = actEl.getAttribute("data-value"); Data.save(); renderMain(); }
    else if (action === "set-landing-phone-tab") {
      s.ui.landingPhoneTab = actEl.getAttribute("data-value");
      Data.save();
      renderMain();
      var lpsTab = document.getElementById("landing-phone-scroll");
      if (lpsTab) lpsTab.scrollTop = 0;
    }
    else if (action === "set-landing-phone-skin") { s.ui.landingPhoneSkin = actEl.getAttribute("data-value"); Data.save(); renderMain(); }
    else if (action === "set-landing-workout-day") { s.ui.landingWorkoutDay = actEl.getAttribute("data-value"); Data.save(); renderMain(); }
    else if (action === "set-landing-journey") { s.ui.landingJourney = actEl.getAttribute("data-value"); Data.save(); renderMain(); }
    else if (action === "open-connect-pro") {
      var cMode = actEl.getAttribute("data-mode") || "medico";
      var isDocMode = cMode === "medico";
      var modalTitle = isDocMode
        ? "Quero acompanhamento médico · Rede Encorpei"
        : "Quero ajuda de um profissional · Rede Encorpei";
      var modalLead = isDocMode
        ? "Conectamos você a um médico especialista da nossa rede para acompanhar seus exames, batimentos e rotina em tempo real."
        : "Escolha o especialista ideal para montar seu cardápio, treinos e evolução mês a mês dentro do aplicativo.";
      var specOptions = isDocMode
        ? '<option>Cardiologista</option><option>Endocrinologista</option><option>Médico de Longevidade / Clínica Geral</option><option>Médico do Esporte</option><option>Equipe Completa (Médico + Nutri + Personal)</option>'
        : '<option>Nutricionista (Cardápio e Prato IA)</option><option>Personal Trainer (Academia e Cargas)</option><option>Fisioterapeuta (Mobilidade e Lesões)</option><option>Nutricionista + Personal Trainer</option><option>Equipe Completa (Médico + Nutri + Personal)</option>';
      openModal(modalTitle,
        '<form id="connect-pro-form" style="display:flex;flex-direction:column;gap:12px;">' +
          '<p class="section-meta">' + modalLead + '</p>' +
          '<div class="grid-2">' +
            '<div class="field-group"><label class="field-label">Especialista desejado</label><select name="specialty" class="select">' + specOptions + '</select></div>' +
            '<div class="field-group"><label class="field-label">Ciclo de acompanhamento</label><select name="cadence" class="select"><option>Plano Mensal (renovação flexível)</option><option selected>Plano Semestral (acompanhamento contínuo)</option><option>Plano Anual (programa de longevidade 360°)</option></select></div>' +
          '</div>' +
          '<div class="field-group"><label class="field-label">Seu objetivo principal</label><input type="text" name="goal" class="input" placeholder="Ex: emagrecer com saúde, ganhar massa, cuidar do coração, longevidade..." required></div>' +
          '<div class="grid-2">' +
            '<div class="field-group"><label class="field-label">Seu nome</label><input type="text" name="name" class="input" placeholder="Seu nome completo" required></div>' +
            '<div class="field-group"><label class="field-label">WhatsApp ou e-mail</label><input type="text" name="contact" class="input" value="' + esc(Data.DEMO_ACCOUNTS.patient.email) + '" required></div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-top:4px;">' +
            '<button type="button" class="split-text-link" style="font-size:0.84rem;" data-action="open-invite-code">Já tenho código do meu médico</button>' +
            '<div class="modal-actions" style="margin-top:0;"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Solicitar conexão</button></div>' +
          '</div>' +
        '</form>'
      );
    }
    else if (action === "open-order-band") {
      openModal("Pedir Pulseira Biométrica H9/H59 · Entrega em casa", '<form id="order-band-form" style="display:flex;flex-direction:column;gap:11px;"><p class="section-meta">Receba sua pulseira pronta para parear com o aplicativo Encorpei Saúde em segundos. Sem tela, leve e com até 14 dias de bateria.</p><div class="grid-2"><div class="field-group"><label class="field-label">Acabamento</label><select name="finish" class="select"><option>Titânio Escuro · Fecho Ouro Champagne</option><option>Preto Matte · Malha Esportiva</option><option>Grafite Escovado · Silicone Clínico</option></select></div><div class="field-group"><label class="field-label">Tamanho do pulso</label><select name="size" class="select"><option>P / M (14 a 18 cm)</option><option>G / GG (18 a 22 cm)</option></select></div></div><div class="grid-2"><div class="field-group"><label class="field-label">CEP de entrega</label><input type="text" name="cep" class="input tabular" placeholder="04538-133" required></div><div class="field-group"><label class="field-label">Seu e-mail</label><input type="email" name="email" class="input" value="' + esc(Data.DEMO_ACCOUNTS.patient.email) + '" required></div></div><div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Agora não</button><button type="submit" class="btn btn-primary">Confirmar pedido da pulseira</button></div></form>');
    }
    else if (action === "landing-add-water") { s.patient.hydration.currentMl = Math.min(4000, s.patient.hydration.currentMl + 250); s.ui.landingWaterMl = s.patient.hydration.currentMl; Data.save(); renderMain(); showToast("+250 ml registrados em tempo real!"); }
    else if (action === "set-landing-specialty") { s.ui.landingSpecialty = actEl.getAttribute("data-value"); Data.save(); renderMain(); }
    else if (action === "set-landing-closing-role") { s.ui.landingClosingRole = actEl.getAttribute("data-value"); Data.save(); renderMain(); }
    else if (action === "set-login-role") { s.ui.loginRole = actEl.getAttribute("data-value"); Data.save(); renderMain(); }
    else if (action === "toggle-login-pass") { s.ui.loginShowPassword = !s.ui.loginShowPassword; renderMain(); }
    else if (action === "logout") {
      closeMobileSheet(); closeModal();
      var prevRole = s.auth.role || "patient";
      s.auth = { isAuthenticated: false, role: null, displayName: "", email: "", reg: "", mfaVerified: false };
      s.ui.mobileSim = false;
      s.ui.loginRole = prevRole;
      s.ui.route = "login";
      Data.save(); renderMain(); window.scrollTo({ top: 0, behavior: "instant" });
      showToast("Sessão encerrada com segurança.");
    }
    else if (action === "open-pro-mobile-sheet") openProMobileSheet();
    else if (action === "open-invite-code") {
      openModal("Primeiro acesso por convite médico (LGPD)", '<form id="invite-code-form" style="display:flex;flex-direction:column;gap:10px;"><p class="section-meta">Informe o código nominal enviado pela sua clínica para ativar seu aplicativo e revisar suas permissões de privacidade.</p><div class="field-group"><label class="field-label">Código do convite</label><input type="text" name="code" class="input tabular" value="ENC-2026-CARDIO" required></div><div class="field-group"><label class="field-label">Seu e-mail</label><input type="email" name="email" class="input" value="' + esc(Data.DEMO_ACCOUNTS.patient.email) + '" required></div><div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Ativar e entrar</button></div></form>');
    }
    else if (action === "open-forgot-pass") {
      openModal("Recuperar acesso", '<form id="forgot-pass-form" style="display:flex;flex-direction:column;gap:10px;"><p class="section-meta">Enviaremos um link seguro de redefinição de senha para o seu e-mail cadastrado.</p><div class="field-group"><label class="field-label">E-mail cadastrado</label><input type="email" name="email" class="input" value="' + esc(s.ui.loginRole === "pro" ? Data.DEMO_ACCOUNTS.pro[s.ui.loginSpecialty].email : Data.DEMO_ACCOUNTS.patient.email) + '" required></div><div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Enviar link seguro</button></div></form>');
    }
    else if (action === "open-clinic-onboarding") {
      openModal("Credenciar clínica ou consultório", '<form id="clinic-onboarding-form" style="display:flex;flex-direction:column;gap:10px;"><p class="section-meta">Receba seu ambiente White-Label, kits Pulseira H59 e ativação do Painel Saúde para sua equipe multidisciplinar.</p><div class="field-group"><label class="field-label">Nome da clínica ou profissional</label><input type="text" name="clinic" class="input" placeholder="Ex: Instituto CardioVida" required></div><div class="grid-2"><div class="field-group"><label class="field-label">Especialidade principal</label><select name="spec" class="select"><option>Cardiologia</option><option>Endocrinologia</option><option>Nutrição</option><option>Fisioterapia</option><option>Personal Trainer</option><option>Clínica Multidisciplinar</option></select></div><div class="field-group"><label class="field-label">WhatsApp / Telefone</label><input type="text" name="phone" class="input" placeholder="(11) 99999-9999" required></div></div><div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Solicitar credenciamento</button></div></form>');
    }
    else if (action === "close-modal") closeModal();
    else if (action === "close-sheet") closeMobileSheet();
    else if (action === "open-mobile-sheet") openMobileSheet();
    else if (action === "set-mobile-sim") { s.ui.mobileSim = actEl.getAttribute("data-value") === "1"; Data.save(); renderMain(); }
    else if (action === "reset-demo") { Data.reset(); renderMain(); showToast("Dados demo restaurados."); }
    else if (action === "open-emergency") { closeMobileSheet(); openModal("Sinais de alarme · Emergência 192", '<p>Dor no peito em repouso, falta de ar súbita ou desmaio <strong>não entram em fila de aplicativo</strong>.</p><div class="surface-tint" style="margin:12px 0;"><strong>SAMU: 192</strong> · Bombeiros: 193 · Procure o pronto-socorro imediatamente.</div>'); }
    else if (action === "add-water") { var ml = Number(actEl.getAttribute("data-ml")) || 250; s.patient.hydration.currentMl += ml; Data.save(); renderMain(); showToast("+" + ml + " ml registrados."); }
    else if (action === "set-mood") { s.patient.wellbeing.todayMood = Number(actEl.getAttribute("data-mood")); s.patient.wellbeing.history[s.patient.wellbeing.history.length - 1].mood = s.patient.wellbeing.todayMood; Data.save(); renderMain(); showToast("Humor atualizado."); }
    else if (action === "set-energy") { s.patient.wellbeing.todayEnergy = Number(actEl.getAttribute("data-energy")); Data.save(); renderMain(); }
    else if (action === "set-stress") { s.patient.wellbeing.todayStress = Number(actEl.getAttribute("data-stress")); Data.save(); renderMain(); }
    else if (action === "open-quick-actions") { closeMobileSheet(); openQuickActionsModal(); }
    else if (action === "open-v360-body-modal") { closeMobileSheet(); openV360BodyModal(); }
    else if (action === "set-v360-model") {
      s.patient.vision360.bodyModel = actEl.getAttribute("data-value") === "feminino" ? "feminino" : "masculino";
      Data.save(); renderMain();
    }
    else if (action === "set-v360-goal") {
      var goalId = actEl.getAttribute("data-value");
      s.patient.vision360.primaryGoal = goalId;
      s.patient.vision360.cards.meta = true;
      var gObj = Data.VISION360_GOALS.find(function (g) { return g.id === goalId; });
      if (gObj) {
        s.patient.nutrition.targets.protein = Math.round(s.patient.weightCurrentKg * gObj.proteinPerKg);
      }
      Data.save(); renderMain();
      showToast("Meta atualizada: " + (gObj ? gObj.label : goalId) + " · Corpo 360° calibrado!");
    }
    else if (action === "toggle-v360-pain") {
      var zoneId = actEl.getAttribute("data-zone");
      var zones = s.patient.vision360.painZones || [];
      if (zoneId === "none") {
        s.patient.vision360.painZones = [];
        s.patient.vision360.painEva = 0;
        s.patient.workouts.painEva = 0;
      } else {
        var zIdx = zones.indexOf(zoneId);
        if (zIdx === -1) zones.push(zoneId);
        else zones.splice(zIdx, 1);
        s.patient.vision360.painZones = zones;
        if (zones.length && !s.patient.vision360.painEva) {
          s.patient.vision360.painEva = 3;
          s.patient.workouts.painEva = 3;
        }
      }
      s.patient.vision360.cards.fisioterapia = true;
      Data.save(); renderMain();
      showToast(s.patient.vision360.painZones.length ? "Proteção articular atualizada no CEO 360º." : "Foco articular marcado como sem dores.");
    }
    else if (action === "v360-fill-card") {
      var cardId = actEl.getAttribute("data-card");
      if (s.patient.vision360 && s.patient.vision360.cards && typeof s.patient.vision360.cards[cardId] !== "undefined") {
        var nextState = !s.patient.vision360.cards[cardId];
        s.patient.vision360.cards[cardId] = nextState;
        var stNow = Data.computeVision360Stats(s);
        Data.save(); renderMain();
        showToast(nextState ? "Camada preenchida! Corpo 360° subiu para " + stNow.pct + "%." : "Camada desmarcada · Corpo 360° em " + stNow.pct + "%.");
      }
    }
    else if (action === "v360-fill-next") {
      var stPrev = Data.computeVision360Stats(s);
      if (stPrev.nextPending) {
        s.patient.vision360.cards[stPrev.nextPending] = true;
        var stAfter = Data.computeVision360Stats(s);
        Data.save(); renderMain();
        showToast(stAfter.pct === 100 ? "Corpo 360° 100% completo!" : "Nível do corpo subiu para " + stAfter.pct + "%!");
      }
    }
    else if (action === "v360-reset-fill") {
      Object.keys(s.patient.vision360.cards).forEach(function (k) { s.patient.vision360.cards[k] = false; });
      Data.save(); renderMain();
      showToast("Corpo 360° zerado (0%). Preencha os cards para ver subir!");
    }
    else if (action === "open-fasting-doctor") { closeMobileSheet(); openFastingDoctorModal(); }
    else if (action === "set-fasting-protocol") {
      var hrs = Number(actEl.getAttribute("data-hours")) || 24;
      s.patient.fasting.protocolHours = hrs;
      s.patient.vision360.cards.jejum = true;
      Data.save(); renderMain();
      showToast(hrs >= 36 ? "Protocolo " + hrs + "h selecionado · Recomendado acompanhamento endocrinológico." : "Protocolo de jejum " + hrs + "h selecionado.");
    }
    else if (action === "fasting-start") {
      var fSt = s.patient.fasting;
      fSt.active = true;
      fSt.paused = false;
      fSt.startedAtMs = Date.now();
      s.patient.vision360.cards.jejum = true;
      Data.save(); ensureTimerLoop(); renderMain();
      showToast("Cronômetro de jejum iniciado!");
    }
    else if (action === "fasting-pause") {
      var fPs = s.patient.fasting;
      if (fPs.active && !fPs.paused) {
        fPs.accumulatedMs = (fPs.accumulatedMs || 0) + Math.max(0, Date.now() - (fPs.startedAtMs || Date.now()));
        fPs.paused = true;
        Data.save(); renderMain();
        showToast("Cronômetro de jejum pausado.");
      }
    }
    else if (action === "fasting-reset") {
      var fRs = s.patient.fasting;
      fRs.active = false;
      fRs.paused = false;
      fRs.accumulatedMs = 0;
      fRs.startedAtMs = Date.now();
      Data.save(); renderMain();
      showToast("Cronômetro zerado (00h 00m 00s) · Fase inicial 0–4h.");
    }
    else if (action === "fasting-finish") {
      var fFin = s.patient.fasting;
      var flFin = Data.computeFastingLive(fFin);
      fFin.active = false;
      fFin.paused = false;
      fFin.accumulatedMs = 0;
      fFin.startedAtMs = Date.now();
      fFin.history = fFin.history || [];
      fFin.history.unshift({ date: "Hoje", protocol: flFin.targetH + "h", completedHours: Number(flFin.elapsedH.toFixed(1)), feeling: "Concluído em " + flFin.elapsedShort + " (" + flFin.phase.shortTitle + ")", supervised: fFin.medicalSupportStatus === "ativo" });
      Data.save(); renderMain();
      showToast("Jejum de " + flFin.elapsedShort + " encerrado e salvo no histórico!");
    }
    else if (action === "fasting-jump-hours") {
      var jumpH = Math.max(0, Number(actEl.getAttribute("data-hours")) || 0);
      var fJp = s.patient.fasting;
      fJp.active = true;
      fJp.paused = false;
      fJp.accumulatedMs = Math.round(jumpH * 3600 * 1000);
      fJp.startedAtMs = Date.now();
      if (jumpH > fJp.protocolHours) fJp.protocolHours = jumpH >= 36 ? 48 : (jumpH >= 24 ? 36 : 24);
      s.patient.vision360.cards.jejum = true;
      Data.save(); ensureTimerLoop(); renderMain();
      showToast("Relógio em " + jumpH + "h · Veja o que acontece no seu corpo agora!");
    }
    else if (action === "approve-fasting-pro") {
      s.patient.fasting.medicalSupportStatus = "ativo";
      s.patient.fasting.medicalNote = "Supervisão ativa pela Dra. Camila Duarte (Endocrinologista): eletrólitos obrigatórios e monitoramento glicêmico liberado.";
      Data.save(); renderMain();
      showToast("Acompanhamento endocrinológico do jejum ativado no App do Paciente!");
    }
    else if (action === "open-physio-treatment-modal") { closeMobileSheet(); openPhysioTreatmentModal(); }
    else if (action === "open-physio-video") { openPhysioVideoModal(actEl.getAttribute("data-id")); }
    else if (action === "physio-add-session") {
      var tpS = s.patient.physiotherapy.treatmentPlan;
      if (tpS) {
        tpS.sessionsDone = Math.min(tpS.sessionsTotal || 12, (tpS.sessionsDone || 0) + 1);
        s.patient.vision360.cards.fisioterapia = true;
        Data.save(); renderMain();
        showToast("Sessão registrada (" + tpS.sessionsDone + "/" + tpS.sessionsTotal + ")!");
      }
    }
    else if (action === "physio-complete-from-modal") {
      var exDone = (s.patient.physiotherapy.homeExercises || []).find(function (x) { return x.id === actEl.getAttribute("data-id"); });
      if (exDone) {
        exDone.doneToday = true;
        var nowM = new Date();
        exDone.doneAt = "Hoje às " + String(nowM.getHours()).padStart(2, "0") + ":" + String(nowM.getMinutes()).padStart(2, "0");
        s.patient.vision360.cards.fisioterapia = true;
        closeModal(); Data.save(); renderMain();
        showToast("Exercício concluído e sincronizado com seu fisioterapeuta!");
      }
    }
    else if (action === "set-meal-slot") {
      s.ui.activeMealSlot = actEl.getAttribute("data-slot") || "jantar";
      Data.save(); renderMain();
    }
    else if (action === "quick-slot-meal") {
      s.ui.activeMealSlot = actEl.getAttribute("data-slot") || "jantar";
      var qPreset = actEl.getAttribute("data-preset");
      if (qPreset && s.patient.nutrition.presets[qPreset]) s.ui.activeMealPresetId = qPreset;
      s.ui.customMealImage = null;
      Data.save(); renderMain();
      showToast("Scanner pronto para fotografar " + s.ui.activeMealSlot + "!");
    }
    else if (action === "download-lab-file" || action === "download-lab-summary") {
      var fileObj = action === "download-lab-file"
        ? (s.patient.labs.uploadedFiles || []).find(function (fl) { return fl.id === actEl.getAttribute("data-id"); })
        : null;
      if (fileObj && fileObj.dataUrl) {
        var aOrig = document.createElement("a");
        aOrig.href = fileObj.dataUrl;
        aOrig.download = fileObj.name;
        document.body.appendChild(aOrig); aOrig.click(); document.body.removeChild(aOrig);
        showToast("Download iniciado: " + fileObj.name);
      } else {
        var idxD = Data.computeClinicalIndices(s.patient);
        var lines = [
          "ENCORPEI SAUDE · RELATORIO DE EXAMES E LEITURA IA",
          "Paciente: " + s.patient.name + " (" + s.patient.age + " anos)",
          "Arquivo: " + (fileObj ? fileObj.name : "Leitura_IA_Exames_Encorpei.txt"),
          "HOMA-IR: " + idxD.homaIr + " (" + idxD.homaStatus + ") | TG/HDL: " + idxD.tgHdl,
          "----------------------------------------------------",
          "RESUMO IA: " + (fileObj ? fileObj.summary : "Glicemia, HbA1c, HOMA-IR, PCR-us, Vitamina D e Testosterona no alvo. Revisar LDL e ApoB com Cardiologia."),
          "----------------------------------------------------",
          "BIOMARCADORES:"
        ].concat(s.patient.labs.biomarkers.map(function (b) {
          var ev = Data.evaluateBiomarker(b);
          return "- " + b.name + ": " + ev.current.value + " " + b.unit + " (Alvo medico: " + Data.formatRange(b.doctorMin, b.doctorMax, b.unit) + ") -> " + ev.statusLabel;
        }));
        var blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
        var dlUrl = URL.createObjectURL(blob);
        var aDl = document.createElement("a");
        aDl.href = dlUrl;
        aDl.download = (fileObj ? fileObj.name.replace(/\.pdf$/i, "") + "_Leitura_IA.txt" : "Encorpei_Saude_Leitura_Exames_IA.txt");
        document.body.appendChild(aDl); aDl.click(); document.body.removeChild(aDl);
        setTimeout(function () { URL.revokeObjectURL(dlUrl); }, 2000);
        showToast("Download do laudo + leitura IA iniciado!");
      }
    }
    else if (action === "set-physio-filter") {
      s.ui.physioFilter = actEl.getAttribute("data-value") || "todos";
      Data.save(); renderMain();
    }
    else if (action === "flag-physio-pain") {
      var exP = (s.patient.physiotherapy.homeExercises || []).find(function (x) { return x.id === actEl.getAttribute("data-id"); });
      if (exP) {
        exP.painReported = !exP.painReported;
        Data.save(); renderMain();
        showToast(exP.painReported ? "Alerta de dor neste exercício enviado ao médico e fisioterapeuta." : "Alerta de dor removido.");
      }
    }
    else if (action === "remove-home-physio") {
      s.patient.physiotherapy.homeExercises = (s.patient.physiotherapy.homeExercises || []).filter(function (x) { return x.id !== actEl.getAttribute("data-id"); });
      Data.save(); renderMain();
      showToast("Exercício removido da rotina em casa.");
    }
    else if (action === "set-uses-meds") {
      s.patient.usesMedications = actEl.getAttribute("data-value") === "1";
      Data.save(); renderMain();
      showToast(s.patient.usesMedications ? "Modo Medicamentos + Suplementação ativado." : "Modo Sem Medicamentos (só suplementação) ativado.");
    }
    else if (action === "open-medical-support") { closeMobileSheet(); openMedicalSupportModal(); }
    else if (action === "set-patient-care-mode") {
      s.ui.patientCareMode = actEl.getAttribute("data-value") === "solo" ? "solo" : "team";
      Data.save(); renderMain();
      showToast(s.ui.patientCareMode === "team" ? "Modo Com Médico Conectado ativo." : "Modo Autônomo (B2C) ativo.");
    }
    else if (action === "open-como-estou") openComoEstouModal();
    else if (action === "open-monthly-report") openMonthlyReportModal();
    else if (action === "print-monthly-report") { window.print(); }
    else if (action === "open-csv-import") openCsvImportModal("");
    else if (action === "load-sample-csv") { openCsvImportModal(window.EncorpeiWearableH59 ? window.EncorpeiWearableH59.SAMPLE_CSV : ""); }
    else if (action === "connect-h59-ble") {
      if (!window.EncorpeiWearableH59) { showToast("Driver BLE indisponível."); return; }
      window.EncorpeiWearableH59.conectarH59({
        onStatus: function (st, msg) {
          s.patient.wearable.syncState = st === "bloqueio" ? "nao_conectada" : st;
          s.patient.wearable.bleDiagnostics = msg;
          if (st === "atualizada") s.patient.wearable.lastConfirmedSync = "Agora (BLE real)";
          Data.save(); renderMain(); showToast(msg);
        },
        onBattery: function (lvl) { s.patient.wearable.battery = lvl; Data.save(); renderMain(); },
        onSample: function (sample) {
          s.patient.wearable.restingHr = sample.bpm;
          if (sample.rmssd) s.patient.wearable.hrvMs = Math.round(sample.rmssd);
          s.patient.wearable.deviceAdvertisedName = sample.deviceName;
          s.patient.wearable.lastConfirmedSync = "Agora (" + sample.channel + ")";
          s.patient.wearable.syncState = "atualizada";
          Data.save(); renderMain();
        }
      });
    }
    else if (action === "open-caregiver-preview") openCaregiverPreviewModal();
    else if (action === "open-add-caregiver") {
      openModal("Convidar familiar / cuidador (LGPD)", '<form id="add-caregiver-form" style="display:flex;flex-direction:column;gap:10px;"><p class="section-meta">Acesso somente leitura e revogável a qualquer momento. O cuidador não altera metas nem permissões.</p><div class="grid-2"><div class="field-group"><label class="field-label">Nome</label><input type="text" name="name" class="input" placeholder="Ex: João Ferreira" required></div><div class="field-group"><label class="field-label">Vínculo</label><input type="text" name="relation" class="input" value="Filho(a)" required></div></div><div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Gerar código de convite</button></div></form>');
    }
    else if (action === "revoke-caregiver") {
      s.patient.caregivers = (s.patient.caregivers || []).filter(function (c) { return c.id !== actEl.getAttribute("data-id"); });
      Data.save(); renderMain(); showToast("Acesso do cuidador revogado imediatamente (LGPD).");
    }
    else if (action === "request-target-review") {
      var bmReq = s.patient.labs.biomarkers.find(function (b) { return b.id === actEl.getAttribute("data-id"); });
      if (bmReq) {
        s.patient.targetReviewRequests = s.patient.targetReviewRequests || [];
        s.patient.targetReviewRequests.unshift({ date: "Hoje", marker: bmReq.name, owner: bmReq.doctorOwner });
        s.patient.careTeamNotes.unshift({ id: "req-" + Date.now(), date: "Hoje", author: s.patient.name + " (Solicitação)", text: "Solicitou revisão do alvo clínico de " + bmReq.name + " (" + Data.formatRange(bmReq.doctorMin, bmReq.doctorMax, bmReq.unit) + ")." });
        Data.save(); showToast("Pedido de revisão de " + bmReq.name + " enviado para " + bmReq.doctorOwner + ".");
      }
    }
    else if (action === "advance-alert-stage") {
      var alObj = s.alerts.find(function (a) { return a.id === actEl.getAttribute("data-id"); });
      if (alObj) {
        var curMeta = alertStageMeta(alObj.stage || (alObj.reviewed ? "resolvido" : "aberto"));
        if (curMeta.next) {
          alObj.stage = curMeta.next;
          alObj.reviewed = curMeta.next === "resolvido";
          alObj.owner = s.specialties[s.ui.proSpecialty].doctorName;
          Data.save(); renderMain();
          showToast("Alerta atualizado para: " + alertStageMeta(alObj.stage).label + ".");
        }
      }
    }
    else if (action === "sync-wearable") { s.patient.wearable.lastSync = "agora mesmo"; s.patient.wearable.lastConfirmedSync = "Agora (simulado)"; s.patient.wearable.syncState = "atualizada"; s.patient.wearable.steps += 145; Data.save(); renderMain(); showToast("Pulseira sincronizada · +145 passos confirmados."); }
    else if (action === "open-add-bp") { openModal("Registrar pressão arterial (MRPA)", '<form id="bp-modal-form" style="display:flex;flex-direction:column;gap:10px;"><div class="grid-2"><div class="field-group"><label class="field-label">Sistólica</label><input type="number" name="sys" class="input" value="121" required></div><div class="field-group"><label class="field-label">Diastólica</label><input type="number" name="dia" class="input" value="77" required></div></div><div class="field-group"><label class="field-label">Aparelho</label><input type="text" name="source" class="input" value="Manguito Omron"></div><div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Salvar</button></div></form>'); }
    else if (action === "select-meal-preset") { s.ui.activeMealPresetId = actEl.getAttribute("data-preset"); s.ui.customMealImage = null; s.ui.customMealName = null; Data.save(); renderMain(); }
    else if (action === "confirm-meal") {
      var preset = s.patient.nutrition.presets[s.ui.activeMealPresetId] || s.patient.nutrition.presets.salmon;
      var mTot = Data.computePresetMacros(preset);
      var slotId = s.ui.activeMealSlot || preset.defaultSlot || "jantar";
      var slotNames = { cafe: "Café da manhã", almoco: "Almoço", lanche: "Lanche", jantar: "Jantar" };
      var nowM = new Date();
      var hhmm = String(nowM.getHours()).padStart(2, "0") + ":" + String(nowM.getMinutes()).padStart(2, "0");
      s.patient.nutrition.mealsToday.unshift({
        id: "meal-" + Date.now(), slot: slotId, time: hhmm,
        title: s.ui.customMealName || preset.title,
        kcal: Math.round(mTot.kcal), protein: Math.round(mTot.protein), carbs: Math.round(mTot.carbs),
        fat: Math.round(mTot.fat), fiber: Math.round(mTot.fiber), sodium: Math.round(mTot.sodium),
        source: "Foto IA + TACO", photo: s.ui.customMealImage || preset.image || null, fallbackType: preset.fallbackType || "omelete"
      });
      s.patient.vision360.cards.nutricao = true;
      Data.save(); renderMain();
      showToast("+" + Math.round(mTot.kcal) + " kcal somadas em " + (slotNames[slotId] || slotId) + "!");
    }
    else if (action === "select-workout-day") { s.patient.workouts.selectedDayKey = actEl.getAttribute("data-day"); s.ui.workoutViewMode = "dia"; s.ui.workoutCollapsedMap = {}; Data.save(); renderMain(); }
    else if (action === "set-workout-view") { s.ui.workoutViewMode = actEl.getAttribute("data-value"); Data.save(); renderMain(); }
    else if (action === "open-day-to-train") { s.patient.workouts.selectedDayKey = actEl.getAttribute("data-day"); s.ui.workoutViewMode = "dia"; s.ui.workoutCollapsedMap = {}; Data.save(); renderMain(); window.scrollTo({ top: 0, behavior: "instant" }); }
    else if (action === "toggle-ex-accordion") { var exKey = actEl.getAttribute("data-ex-key"); s.ui.workoutCollapsedMap = s.ui.workoutCollapsedMap || {}; s.ui.workoutCollapsedMap[exKey] = !s.ui.workoutCollapsedMap[exKey]; Data.save(); renderMain(); }
    else if (action === "toggle-expand-all-ex") {
      var actDayEx = s.patient.workouts.days[s.patient.workouts.selectedDayKey];
      if (actDayEx && actDayEx.exercises) {
        s.ui.workoutCollapsedMap = s.ui.workoutCollapsedMap || {};
        var areAllOpen = actDayEx.exercises.every(function (ex) { return !s.ui.workoutCollapsedMap[actDayEx.key + ":" + ex.id]; });
        if (areAllOpen) {
          actDayEx.exercises.forEach(function (ex) { s.ui.workoutCollapsedMap[actDayEx.key + ":" + ex.id] = true; });
        } else {
          actDayEx.exercises.forEach(function (ex) { delete s.ui.workoutCollapsedMap[actDayEx.key + ":" + ex.id]; });
        }
        Data.save(); renderMain();
      }
    }
    else if (action === "set-workout-side") { s.ui.workoutSideTab = actEl.getAttribute("data-value"); Data.save(); renderMain(); }
    else if (action === "toggle-workout-clock") { liveTimer.workoutRunning = !liveTimer.workoutRunning; ensureTimerLoop(); renderMain(); }
    else if (action === "add-rest-15") { liveTimer.restSecondsLeft += 15; renderMain(); }
    else if (action === "skip-rest") { liveTimer.restSecondsLeft = 0; renderMain(); }
    else if (action === "cycle-set-type") { var dObj = s.patient.workouts.days[s.patient.workouts.selectedDayKey]; var st = dObj.exercises[Number(actEl.getAttribute("data-ex"))].sets[Number(actEl.getAttribute("data-set"))]; var ord = ["N", "W", "F", "D"]; st.type = ord[(ord.indexOf(st.type) + 1) % ord.length]; Data.save(); renderMain(); }
    else if (action === "add-set-row") { var dObj2 = s.patient.workouts.days[s.patient.workouts.selectedDayKey]; var ex2 = dObj2.exercises[Number(actEl.getAttribute("data-ex"))]; var last = ex2.sets[ex2.sets.length - 1] || { kg: 20, reps: 10, rpe: 8 }; ex2.sets.push({ type: "N", prev: last.kg + " kg x " + last.reps, kg: last.kg, reps: last.reps, rpe: last.rpe, done: false }); Data.save(); renderMain(); }
    else if (action === "finish-workout") { var dObj3 = s.patient.workouts.days[s.patient.workouts.selectedDayKey]; var stSum = Data.computeDayStats(dObj3); dObj3.status = "done"; liveTimer.workoutRunning = false; liveTimer.restSecondsLeft = 0; s.patient.workouts.sessionLogs.unshift({ date: "Hoje", title: dObj3.title, duration: Math.max(1, Math.round(liveTimer.workoutSeconds / 60)) + " min", volumeKg: stSum.volumeKg, prs: stSum.prs }); Data.save(); renderMain(); showToast("Treino finalizado e enviado ao Personal!"); }
    else if (action === "set-prog-metric") { s.ui.progressionMetric = actEl.getAttribute("data-value"); Data.save(); renderMain(); }
    else if (action === "set-body-view") { s.ui.bodyCompView = actEl.getAttribute("data-value"); Data.save(); renderMain(); }
    else if (action === "set-body-table") { s.ui.bodyTableTab = actEl.getAttribute("data-value"); Data.save(); renderMain(); }
    else if (action === "open-dexa-modal") openAssessmentFormModal(null, true);
    else if (action === "open-manual-assessment") openAssessmentFormModal(null, false);
    else if (action === "fill-dexa-ai") { openAssessmentFormModal(Data.DEXA_SAMPLE, true); showToast("IA leu o laudo DEXA Fleury!"); }
    else if (action === "open-add-weight") { openModal("Registrar peso", '<form id="weight-modal-form" style="display:flex;flex-direction:column;gap:10px;"><div class="field-group"><label class="field-label">Peso (kg)</label><input type="number" step="0.1" name="weight" class="input" value="' + s.patient.weightCurrentKg.toFixed(1) + '" required></div><div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Salvar</button></div></form>'); }
    else if (action === "open-edit-goal") { openModal("Meta de peso corporal", '<form id="goal-modal-form" style="display:flex;flex-direction:column;gap:10px;"><div class="field-group"><label class="field-label">Meta (kg)</label><input type="number" step="0.1" name="goal" class="input" value="' + s.patient.weightGoalKg.toFixed(1) + '" required></div><div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Atualizar meta</button></div></form>'); }
    else if (action === "select-biomarker") { s.ui.selectedBiomarkerId = actEl.getAttribute("data-id"); Data.save(); renderMain(); }
    else if (action === "set-lab-filter") { s.ui.labFilter = actEl.getAttribute("data-value"); Data.save(); renderMain(); }
    else if (action === "simulate-ocr-exam") {
      if (s.patient.labs.hasSimulatedNewExam) { showToast("Exame Jan/27 já importado."); return; }
      var nv = { glicemia: 82, hba1c: 5.2, insulina: 6.4, ldl: 68, apob: 64, hdl: 59, trig: 86, pcr: 0.6, vitd: 56, testo: 615, ferritina: 135, tsh: 1.9 };
      s.patient.labs.biomarkers.forEach(function (b) { if (typeof nv[b.id] === "number") b.history.push({ date: "Jan/27", value: nv[b.id] }); });
      s.patient.labs.hasSimulatedNewExam = true;
      s.patient.labs.uploadedFiles = s.patient.labs.uploadedFiles || [];
      s.patient.labs.uploadedFiles.unshift({
        id: "lab-jan27", name: "Checkup_Completo_Fleury_Jan2027.pdf", date: "Hoje", lab: "Fleury Diagnósticos (OCR IA)",
        markersCount: 12, status: "Lido pela IA",
        summary: "Excelente evolução! LDL caiu para 68 mg/dL e ApoB para 64 mg/dL — todos os 12 marcadores entraram no alvo médico rigoroso.",
        fileType: "application/pdf", dataUrl: null
      });
      s.patient.vision360.cards.exames = true;
      Data.save(); renderMain(); showToast("Exame Jan/27 lido pela IA: todos os 12 marcadores no alvo!");
    }
    else if (action === "open-add-med") { openModal("Adicionar item", '<form id="med-modal-form" style="display:flex;flex-direction:column;gap:10px;"><div class="field-group"><label class="field-label">Nome e dose</label><input type="text" name="name" class="input" required></div><div class="grid-2"><div class="field-group"><label class="field-label">Tipo</label><select name="kind" class="select"><option value="suplemento">Suplemento</option><option value="medicamento">Medicamento</option></select></div><div class="field-group"><label class="field-label">Horário</label><input type="text" name="schedule" class="input" value="Manhã" required></div></div><div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Salvar</button></div></form>'); }
    else if (action === "simulate-doc-upload") { s.patient.wellbeing.documents.unshift({ id: "doc-" + Date.now(), date: "Hoje", title: "Teste Ergométrico (PDF)", kind: "Cardio", aiSummary: "Capacidade 12,4 METs, resposta fisiológica ao esforço sem alterações isquêmicas." }); Data.save(); renderMain(); showToast("Laudo resumido por IA."); }
    else if (action === "open-patient-record") { var targetPtId = actEl.getAttribute("data-id"); if (window.EncorpeiClinical) window.EncorpeiClinical.switchActivePatient(s, targetPtId); else s.ui.proSelectedPatientId = targetPtId; s.ui.proPage = "prontuario"; s.ui.proRecordTab = Data.SPECIALTY_RBAC[s.ui.proSpecialty].allowedTabs[0].id; Data.save(); renderMain(); window.scrollTo({ top: 0, behavior: "instant" }); }
    else if (action === "open-specialty-cta") { s.ui.proSelectedPatientId = "pac-carlos"; s.ui.proPage = "prontuario"; s.ui.proRecordTab = Data.SPECIALTY_RBAC[s.ui.proSpecialty].ctaTab; Data.save(); renderMain(); }
    else if (action === "select-builder-day") { s.ui.proBuilderDayKey = actEl.getAttribute("data-day"); Data.save(); renderMain(); }
    else if (action === "builder-remove-ex") { s.patient.workouts.days[s.ui.proBuilderDayKey || "seg"].exercises.splice(Number(actEl.getAttribute("data-index")), 1); Data.save(); renderMain(); showToast("Exercício removido."); }
    else if (action === "set-pro-status-filter") { s.ui.proStatusFilter = actEl.getAttribute("data-value"); Data.save(); renderMain(); }
    else if (action === "set-record-tab") { s.ui.proRecordTab = actEl.getAttribute("data-tab"); Data.save(); renderMain(); }
    else if (action === "validate-briefing") { s.patient.aiBriefingValidatedAt = "Hoje (" + s.specialties[s.ui.proSpecialty].doctorName + ")"; Data.save(); renderMain(); showToast("Briefing validado (CFM 2.454/2026)."); }
    else if (action === "open-edit-target") { var bm = s.patient.labs.biomarkers.find(function (b) { return b.id === actEl.getAttribute("data-id"); }); if (!bm) return; openModal("Editar alvo: " + bm.name, '<form id="edit-target-form" data-id="' + bm.id + '" style="display:flex;flex-direction:column;gap:10px;"><div class="grid-2"><div class="field-group"><label class="field-label">Mínimo (' + esc(bm.unit) + ')</label><input type="number" step="0.1" name="min" class="input" value="' + bm.doctorMin + '" required></div><div class="field-group"><label class="field-label">Máximo (' + esc(bm.unit) + ')</label><input type="number" step="0.1" name="max" class="input" value="' + bm.doctorMax + '" required></div></div><div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Salvar alvo</button></div></form>'); }
    else if (action === "open-invite-patient") {
      var invSpec = s.ui.proSpecialty || "cardiologista";
      var invCardio = invSpec === "cardiologista";
      var invPack = Data.SPECIALTY_PATIENT_PACKS && Data.SPECIALTY_PATIENT_PACKS[invSpec];
      openModal("Convidar paciente (" + (invPack ? invPack.label : "Clínica") + ")",
        '<form id="invite-patient-form" style="display:flex;flex-direction:column;gap:10px;">' +
          '<div class="field-group"><label class="field-label">Nome completo</label><input type="text" name="name" class="input" required></div>' +
          '<div class="field-group"><label class="field-label">Programa</label><select name="program" class="select"><option>' + esc(invPack ? invPack.label + " Preventivo" : "Acompanhamento") + '</option><option>Protocolo GLP-1</option><option>Reabilitação & Mobilidade</option><option>Performance</option></select></div>' +
          '<div class="field-group"><label class="field-label">Versão do App para este paciente</label><select name="appScope" class="select"><option value="focado" selected>Somente ' + esc(invPack ? invPack.label : "minha especialidade") + ' (Focado · sem poluição)</option><option value="completo">App Completo (CEO 360º)</option></select></div>' +
          (invCardio ? '<label class="check-row"><input type="checkbox" class="check-box" name="h59" checked><span>Incluir kit Pulseira H59 (exclusivo Cardiologia)</span></label>' : '<div class="surface-tint" style="font-size:12px;">Acompanhamento 100% no celular (Pulseira H59 disponível apenas em Cardiologia e Encorpei Saúde B2C).</div>') +
          '<div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Gerar convite</button></div>' +
        '</form>'
      );
    }
    else if (action === "review-alert") { var al = s.alerts.find(function (a) { return a.id === actEl.getAttribute("data-id"); }); if (al) al.reviewed = true; Data.save(); renderMain(); showToast("Alerta revisado."); }
    else if (action === "apply-protocol") { var pr = s.protocols.find(function (x) { return x.id === actEl.getAttribute("data-id"); }); if (!pr) return; Object.keys(pr.targets).forEach(function (k) { var mk = s.patient.labs.biomarkers.find(function (b) { return b.id === k; }); if (mk) { mk.doctorMin = pr.targets[k].min; mk.doctorMax = pr.targets[k].max; } }); Data.save(); renderMain(); showToast("Protocolo aplicado."); }
    else if (action === "save-wl-name") { var inp = document.getElementById("wl-name-input"); if (inp && inp.value.trim()) { s.clinic.customBrandName = inp.value.trim(); s.clinic.name = inp.value.trim(); s.clinic.whiteLabelEnabled = true; Data.save(); renderMain(); showToast("Marca atualizada."); } }
    else if (action === "set-wl-enabled") {
      var enableWl = actEl.getAttribute("data-value") === "1";
      s.clinic.whiteLabelEnabled = enableWl;
      s.clinic.name = enableWl ? (s.clinic.customBrandName || "Minha Clínica") : "Encorpei Saúde";
      Data.save(); renderMain();
      showToast(enableWl ? ("Modo White-Label ativado: " + s.clinic.name) : "Modo Encorpei Saúde (B2C) ativado!");
    }
    else if (action === "apply-wl-preset") {
      var pid = actEl.getAttribute("data-id");
      var prObj = (Data.WHITE_LABEL_PRESETS || []).find(function (x) { return x.id === pid; });
      if (prObj) {
        s.clinic.whiteLabelEnabled = prObj.whiteLabelEnabled;
        if (prObj.mode === "b2c") {
          s.clinic.name = "Encorpei Saúde";
        } else {
          s.clinic.customBrandName = prObj.brandName;
          s.clinic.customTagline = prObj.tagline;
          s.clinic.customSlug = prObj.slug;
          s.clinic.customDomain = prObj.domain;
          s.clinic.inviteCode = prObj.inviteCode;
          s.clinic.wlAccent = prObj.accent;
          s.clinic.wlAccentHover = prObj.hover;
          s.clinic.wlAccentSoft = prObj.soft;
          s.clinic.showPoweredBy = prObj.showPoweredBy;
          s.clinic.customLogoDataUrl = "";
          s.clinic.name = prObj.brandName;
        }
        Data.save(); renderMain();
        showToast("Preset aplicado: " + prObj.label);
      }
    }
    else if (action === "set-wl-color") {
      syncWlDraftFromForm();
      s.clinic.wlAccent = actEl.getAttribute("data-accent");
      s.clinic.wlAccentHover = actEl.getAttribute("data-hover");
      s.clinic.wlAccentSoft = actEl.getAttribute("data-soft");
      s.clinic.accent = s.clinic.wlAccent;
      s.clinic.accentHover = s.clinic.wlAccentHover;
      s.clinic.accentSoft = s.clinic.wlAccentSoft;
      s.clinic.whiteLabelEnabled = true;
      s.clinic.name = s.clinic.customBrandName || "Minha Clínica";
      Data.save(); renderMain(); showToast("Cor da marca aplicada.");
    }
    else if (action === "set-wl-powered") {
      syncWlDraftFromForm();
      s.clinic.showPoweredBy = actEl.getAttribute("data-value") === "1";
      Data.save(); renderMain();
      showToast(s.clinic.showPoweredBy ? "Selo Co-branded ativado." : "White-Label 100% Puro ativado.");
    }
    else if (action === "clear-wl-logo") {
      syncWlDraftFromForm();
      s.clinic.customLogoDataUrl = "";
      Data.save(); renderMain();
      showToast("Logo removida · monograma automático ativo.");
    }
    else if (action === "copy-wl-link") {
      var slugCopy = Data.sanitizeBrandSlug(s.clinic.customSlug || s.clinic.customBrandName || "cardiovida");
      var originBase = (window.location.origin && window.location.origin !== "null") ? window.location.origin : "https://encorpei-saude.vercel.app";
      var fullUrl = originBase + "/?clinic=" + encodeURIComponent(slugCopy);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(fullUrl).then(function () { showToast("Link White-Label copiado!"); }).catch(function () { showToast("Link: " + fullUrl); });
      } else {
        showToast("Link: " + fullUrl);
      }
    }
    else if (action === "preview-wl-patient") {
      var prevSpec = s.ui.proSpecialty || s.clinic.primarySpecialty || "cardiologista";
      s.ui.wlPreviewReturnPro = true;
      s.ui.patientOrigin = "b2b";
      s.ui.patientSpecialty = prevSpec;
      s.auth = { isAuthenticated: true, role: "patient", displayName: s.patient.name, email: Data.DEMO_ACCOUNTS.patient.email, reg: "", mfaVerified: false };
      s.ui.route = "patient";
      s.ui.workspace = "patient";
      s.ui.patientPage = "hoje";
      Data.save(); renderMain(); window.scrollTo({ top: 0, behavior: "instant" });
      showToast("Visão do paciente (" + Data.SPECIALTY_PATIENT_PACKS[prevSpec].label + " · " + (s.clinic.patientAppScope === "completo" ? "360º" : "Focado") + ")");
    }
    else if (action === "return-wl-studio") {
      s.ui.wlPreviewReturnPro = false;
      var spRet = s.specialties[s.ui.proSpecialty || "cardiologista"];
      s.auth = { isAuthenticated: true, role: "pro", displayName: spRet.doctorName, email: Data.DEMO_ACCOUNTS.pro[s.ui.proSpecialty || "cardiologista"].email, reg: spRet.doctorReg, mfaVerified: true };
      s.ui.route = "pro";
      s.ui.workspace = "pro";
      s.ui.proPage = "clinica";
      Data.save(); renderMain(); window.scrollTo({ top: 0, behavior: "instant" });
    }
    else if (action === "go-vertical") {
      closeMobileSheet(); closeModal();
      var vKey = actEl.getAttribute("data-vertical") || "b2c";
      s.ui.landingVertical = vKey;
      s.ui.landingPhoneTab = "hoje";
      s.ui.route = "landing";
      if (vKey !== "b2c" && Data.SPECIALTY_PATIENT_PACKS[vKey]) {
        s.ui.proSpecialty = vKey;
        s.ui.loginSpecialty = vKey;
      }
      syncVerticalUrl(vKey);
      Data.save(); renderMain(); window.scrollTo({ top: 0, behavior: "instant" });
    }
    else if (action === "launch-specialty-patient") {
      closeMobileSheet(); closeModal();
      var lsKey = actEl.getAttribute("data-spec") || "cardiologista";
      s.clinic.primarySpecialty = lsKey;
      s.clinic.patientAppScope = "focado";
      s.ui.patientOrigin = "b2b";
      s.ui.patientSpecialty = lsKey;
      s.ui.proSpecialty = lsKey;
      s.ui.wlPreviewReturnPro = true;
      s.auth = { isAuthenticated: true, role: "patient", displayName: s.patient.name, email: Data.DEMO_ACCOUNTS.patient.email, reg: "", mfaVerified: false };
      s.ui.route = "patient";
      s.ui.workspace = "patient";
      s.ui.patientPage = "hoje";
      Data.save(); renderMain(); window.scrollTo({ top: 0, behavior: "instant" });
      showToast("App do Paciente · " + Data.SPECIALTY_PATIENT_PACKS[lsKey].label + " (Modo Focado)");
    }
    else if (action === "launch-specialty-pro") {
      closeMobileSheet(); closeModal();
      var lpKey = actEl.getAttribute("data-spec") || "cardiologista";
      var spObj = s.specialties[lpKey] || s.specialties.cardiologista;
      s.clinic.primarySpecialty = lpKey;
      s.ui.proSpecialty = lpKey;
      s.ui.loginSpecialty = lpKey;
      s.ui.proRecordTab = Data.SPECIALTY_RBAC[lpKey].allowedTabs[0].id;
      s.auth = { isAuthenticated: true, role: "pro", displayName: spObj.doctorName, email: Data.DEMO_ACCOUNTS.pro[lpKey].email, reg: spObj.doctorReg, mfaVerified: true };
      s.ui.route = "pro";
      s.ui.workspace = "pro";
      s.ui.proPage = "mesa";
      Data.save(); renderMain(); window.scrollTo({ top: 0, behavior: "instant" });
      showToast("Painel " + spObj.label + " aberto · RBAC ativo");
    }
    else if (action === "set-clinic-specialty") {
      var csKey = actEl.getAttribute("data-value") || "cardiologista";
      s.clinic.primarySpecialty = csKey;
      s.ui.proSpecialty = csKey;
      s.ui.patientSpecialty = csKey;
      Data.save(); renderMain();
      showToast("Especialidade da clínica definida para " + Data.SPECIALTY_PATIENT_PACKS[csKey].label);
    }
    else if (action === "set-clinic-scope") {
      var scVal = actEl.getAttribute("data-value") === "completo" ? "completo" : "focado";
      s.clinic.patientAppScope = scVal;
      Data.save(); renderMain();
      showToast(scVal === "completo" ? "Paciente com acesso ao App Completo (CEO 360º)." : "Paciente focado apenas na especialidade.");
    }
    else if (action === "copy-vertical-link") {
      var slugV = actEl.getAttribute("data-slug") || "cardiologia";
      var baseV = (window.location.origin && window.location.origin !== "null") ? window.location.origin : "https://encorpei-saude.vercel.app";
      var urlV = baseV + "/" + slugV;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(urlV).then(function () { showToast("Link copiado: " + urlV); }).catch(function () { showToast("Link: " + urlV); });
      } else { showToast("Link: " + urlV); }
    }
    else if (action === "open-wl-studio") {
      closeMobileSheet(); closeModal();
      var wlSpec = actEl.getAttribute("data-spec") || "cardiologista";
      s.clinic.whiteLabelEnabled = true;
      s.clinic.primarySpecialty = wlSpec;
      s.clinic.name = s.clinic.customBrandName || "Instituto CardioVida";
      s.ui.proSpecialty = wlSpec;
      var spWl = s.specialties[wlSpec] || s.specialties.cardiologista;
      s.auth = { isAuthenticated: true, role: "pro", displayName: spWl.doctorName, email: Data.DEMO_ACCOUNTS.pro[wlSpec].email, reg: spWl.doctorReg, mfaVerified: true };
      s.ui.route = "pro";
      s.ui.workspace = "pro";
      s.ui.proPage = "clinica";
      Data.save(); renderMain(); window.scrollTo({ top: 0, behavior: "instant" });
      showToast("Estúdio White-Label aberto · personalize sua clínica!");
    }
    else if (action === "start-b2c-login") {
      closeMobileSheet(); closeModal();
      s.clinic.whiteLabelEnabled = false;
      s.clinic.name = "Encorpei Saúde";
      s.ui.patientOrigin = "b2c";
      if (window.EncorpeiClinical) window.EncorpeiClinical.switchActivePatient(s, "pac-carlos", true);
      s.ui.landingVertical = "b2c";
      s.ui.loginRole = "patient";
      s.ui.route = "login";
      Data.save(); renderMain(); window.scrollTo({ top: 0, behavior: "instant" });
    }
  });

  document.addEventListener("change", function (e) {
    var s = Data.state, t = e.target;
    if (t.id === "specialty-select" || t.id === "mobile-specialty-select") {
      s.ui.proSpecialty = t.value;
      s.ui.loginSpecialty = t.value;
      s.ui.proRecordTab = Data.SPECIALTY_RBAC[t.value].allowedTabs[0].id;
      if (s.auth.isAuthenticated && s.auth.role === "pro") {
        s.auth.displayName = s.specialties[t.value].doctorName;
        s.auth.reg = s.specialties[t.value].doctorReg;
      }
      closeMobileSheet();
      Data.save();
      renderMain();
      showToast("Painel adaptado para " + s.specialties[t.value].label + " (RBAC LGPD).");
      return;
    }
    if (t.id === "login-specialty-select") {
      s.ui.loginSpecialty = t.value;
      Data.save();
      renderMain();
      return;
    }
    if (t.id === "login-mobile-check") {
      s.ui.loginStartMobile = !!t.checked;
      Data.save();
      return;
    }
    if (t.id === "exercise-prog-select") { s.ui.selectedExerciseId = t.value; Data.save(); renderMain(); return; }
    if (t.id === "record-patient-select") { if (window.EncorpeiClinical) window.EncorpeiClinical.switchActivePatient(s, t.value); else s.ui.proSelectedPatientId = t.value; Data.save(); renderMain(); return; }
    if (t.id === "builder-muscle-filter") { s.ui.builderMuscleFilter = t.value; Data.save(); renderMain(); return; }
    if (t.id === "template-apply-select") {
      var tpl = Data.WORKOUT_TEMPLATES[t.value];
      if (tpl) { s.patient.workouts.activeTemplateId = tpl.id; s.patient.workouts.planName = tpl.label; s.patient.workouts.days = tpl.build(); s.ui.expandedExerciseIdx = 0; s.ui.workoutCollapsedMap = {}; Data.save(); renderMain(); showToast("Modelo \"" + tpl.label + "\" aplicado!"); }
      return;
    }
    if (t.id === "dexa-file-input" && t.files && t.files[0]) { openAssessmentFormModal(Object.assign({}, Data.DEXA_SAMPLE, { evaluator: "Leitura IA: " + t.files[0].name }), true); showToast("DEXA lido pela IA!"); return; }
    if (t.id === "meal-photo-upload" && t.files && t.files[0]) { var file = t.files[0], reader = new FileReader(); reader.onload = function (ev) { s.ui.customMealImage = ev.target.result; s.ui.customMealName = "Prato IA (" + file.name + ")"; Data.save(); renderMain(); showToast("Foto lida pela IA · confira as gramas e clique em Confirmar!"); }; reader.readAsDataURL(file); return; }
    if (t.id === "lab-file-upload" && t.files && t.files[0]) {
      var labFile = t.files[0], labReader = new FileReader();
      labReader.onload = function (ev) {
        s.patient.labs.uploadedFiles = s.patient.labs.uploadedFiles || [];
        s.patient.labs.uploadedFiles.unshift({
          id: "lab-" + Date.now(),
          name: labFile.name,
          date: "Hoje",
          lab: "Upload do Paciente (Leitura IA)",
          markersCount: 12,
          status: "Lido pela IA",
          summary: "Laudo recebido e processado pela IA Encorpei: glicemia/HOMA-IR excelentes, PCR-us controlada e alerta de revisão médica mantido para perfil lipídico.",
          fileType: labFile.type || "application/pdf",
          dataUrl: ev.target.result
        });
        s.patient.vision360.cards.exames = true;
        Data.save(); renderMain();
        showToast("Exame \"" + labFile.name + "\" enviado e interpretado pela IA!");
      };
      labReader.readAsDataURL(labFile);
      return;
    }

    if (t.id === "wl-logo-upload" && t.files && t.files[0]) {
      syncWlDraftFromForm();
      var logoFile = t.files[0], logoReader = new FileReader();
      logoReader.onload = function (ev) {
        var imgObj = new Image();
        imgObj.onload = function () {
          try {
            var maxDim = 256, iw = imgObj.width || 256, ih = imgObj.height || 256;
            var scale = Math.min(1, maxDim / Math.max(iw, ih));
            var cw = Math.max(1, Math.round(iw * scale)), ch = Math.max(1, Math.round(ih * scale));
            var cv = document.createElement("canvas");
            cv.width = cw; cv.height = ch;
            var ctx = cv.getContext("2d");
            ctx.drawImage(imgObj, 0, 0, cw, ch);
            s.clinic.customLogoDataUrl = cv.toDataURL("image/png");
          } catch (err) {
            s.clinic.customLogoDataUrl = ev.target.result;
          }
          s.clinic.whiteLabelEnabled = true;
          s.clinic.name = s.clinic.customBrandName || "Minha Clínica";
          Data.save(); renderMain();
          showToast("Logo da clínica aplicada ao app e login!");
        };
        imgObj.onerror = function () { showToast("Não foi possível carregar essa imagem."); };
        imgObj.src = ev.target.result;
      };
      logoReader.readAsDataURL(logoFile);
      return;
    }
    if (t.id === "csv-file-input" && t.files && t.files[0]) {
      var csvReader = new FileReader();
      csvReader.onload = function (ev) { openCsvImportModal(String(ev.target.result || "")); };
      csvReader.readAsText(t.files[0]);
      return;
    }
    var action = t.getAttribute("data-action");
    if (action === "toggle-caregiver-scope") {
      var cgObj = (s.patient.caregivers || []).find(function (c) { return c.id === t.getAttribute("data-cg"); });
      if (cgObj) { cgObj.scopes[t.getAttribute("data-scope")] = t.checked; Data.save(); showToast("Permissão do cuidador atualizada."); }
      return;
    }
    if (action === "toggle-med") { var med = s.patient.medsAndSupps.find(function (m) { return m.id === t.getAttribute("data-id"); }); if (med) { med.taken = t.checked; Data.save(); renderMain(); } }
    else if (action === "toggle-fasting-el") { var fel = (s.patient.fasting.electrolytes || []).find(function (x) { return x.id === t.getAttribute("data-id"); }); if (fel) { fel.done = t.checked; Data.save(); renderMain(); } }
    else if (action === "toggle-home-physio") {
      var hex = (s.patient.physiotherapy.homeExercises || []).find(function (x) { return x.id === t.getAttribute("data-id"); });
      if (hex) {
        hex.doneToday = t.checked;
        var nowD = new Date();
        hex.doneAt = t.checked ? ("Hoje às " + String(nowD.getHours()).padStart(2, "0") + ":" + String(nowD.getMinutes()).padStart(2, "0")) : "";
        s.patient.vision360.cards.fisioterapia = true;
        if (s.patient.physiotherapy.remoteMonitoring && s.patient.physiotherapy.remoteMonitoring.weeklyDays && s.patient.physiotherapy.remoteMonitoring.weeklyDays[4]) {
          s.patient.physiotherapy.remoteMonitoring.weeklyDays[4].done = (s.patient.physiotherapy.homeExercises || []).some(function (x) { return x.doneToday; });
        }
        Data.save(); renderMain();
        showToast(t.checked ? "Exercício concluído e sincronizado com o médico/fisio!" : "Exercício desmarcado.");
      }
    }
    else if (action === "toggle-set") { var dayObj = s.patient.workouts.days[s.patient.workouts.selectedDayKey], ex = dayObj.exercises[Number(t.getAttribute("data-ex"))], stIdx = Number(t.getAttribute("data-set")); if (ex && ex.sets[stIdx]) { ex.sets[stIdx].done = t.checked; if (t.checked && ex.restSec > 0) { var nx = ex.sets[stIdx + 1]; if (!nx || nx.type !== "D") startRestTimer(ex.restSec); else showToast("Drop-set! Sem intervalo."); } Data.save(); renderMain(); } }
    else if (action === "toggle-scope") { var ct = s.patient.careTeam.find(function (c) { return c.id === t.getAttribute("data-ct"); }); if (ct) { ct.scopes[t.getAttribute("data-scope")] = t.checked; Data.save(); showToast("Permissão LGPD atualizada."); } }
    else if (action === "toggle-alert-rule") { var rule = s.alertRules.find(function (r) { return r.id === t.getAttribute("data-id"); }); if (rule) { rule.enabled = t.checked; Data.save(); } }
  });

  document.addEventListener("input", function (e) {
    var s = Data.state, t = e.target;
    if (t.id === "csv-raw-input") { var box = document.getElementById("csv-preview-box"); if (box) box.innerHTML = renderCsvPreviewBlock(t.value); return; }
    if (t.id === "pro-search-input") { s.ui.proSearch = t.value; renderMain(); var el = document.getElementById("pro-search-input"); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } return; }
    if (t.id === "builder-search-input") { s.ui.builderSearch = t.value; renderMain(); var b = document.getElementById("builder-search-input"); if (b) { b.focus(); b.setSelectionRange(b.value.length, b.value.length); } return; }
    if (t.id === "pain-eva-slider") { s.patient.workouts.painEva = Number(t.value); Data.save(); renderMain(); return; }
    if (t.id === "v360-pain-eva") { s.patient.vision360.painEva = Number(t.value); s.patient.workouts.painEva = Number(t.value); s.patient.vision360.cards.fisioterapia = true; Data.save(); renderMain(); return; }
    if (t.id === "mrr-pros-slider") { s.ui.mrrPros = Number(t.value); renderMain(); return; }
    if (t.id === "mrr-clinics-slider") { s.ui.mrrClinics = Number(t.value); renderMain(); return; }
    var action = t.getAttribute("data-action");
    if (action === "edit-meal-grams") { var preset = s.patient.nutrition.presets[s.ui.activeMealPresetId] || s.patient.nutrition.presets.salmon; var idx = Number(t.getAttribute("data-index")); if (preset.items[idx]) { preset.items[idx].grams = Math.max(0, Number(t.value) || 0); Data.save(); renderMain(); } }
    else if (action === "edit-set") { var dayObj = s.patient.workouts.days[s.patient.workouts.selectedDayKey]; var st = dayObj.exercises[Number(t.getAttribute("data-ex"))].sets[Number(t.getAttribute("data-set"))]; if (st) { st[t.getAttribute("data-field")] = Number(t.value) || 0; Data.save(); } }
  });

  document.addEventListener("submit", function (e) {
    e.preventDefault();
    var s = Data.state, f = e.target;
    if (f.id === "como-estou-form") {
      var checked = Array.prototype.slice.call(f.querySelectorAll('input[name="alarm"]:checked')).map(function (c) { return c.value; });
      var scoreVal = Number(f.score.value) || 7;
      var noteVal = (f.note.value || "").trim();
      s.patient.comoEstouLogs = s.patient.comoEstouLogs || [];
      if (checked.length > 0) {
        s.patient.comoEstouLogs.unshift({ date: "Agora", score: scoreVal, alarm: true, note: "Sinal de alarme marcado (" + checked.length + "). Encaminhado ao 192." });
        Data.save();
        openModal("Procure atendimento imediato · 192", '<div class="surface-tint" style="border-color:var(--alert);margin-bottom:12px;"><strong class="delta-alert" style="font-size:1rem;">Sinal de alarme identificado: não aguarde resposta no aplicativo.</strong><p style="margin-top:6px;">Ligue imediatamente para o <strong>SAMU 192</strong> ou peça a alguém para levá-lo ao pronto-socorro agora.</p></div><div class="list-stack"><div class="list-row"><strong>SAMU (Emergência Médica)</strong><strong class="delta-alert tabular">192</strong></div><div class="list-row"><strong>Corpo de Bombeiros</strong><strong class="tabular">193</strong></div></div><div class="modal-actions"><button type="button" class="btn btn-primary" data-action="close-modal">Entendi</button></div>');
        return;
      }
      s.patient.comoEstouLogs.unshift({ date: "Agora", score: scoreVal, alarm: false, note: noteVal || "Sem sinais de alarme relatados." });
      var mrpaStat = computeValidatedMrpaStats(s.patient.wearable.bpReadings);
      Data.save();
      openModal("Espelho dos seus números hoje", '<div style="display:flex;flex-direction:column;gap:10px;"><p class="section-meta">Estes são os seus registros de hoje comparados ao seu padrão recente. Este espelho descreve fatos e não substitui avaliação médica; o registro foi salvo para sua equipe.</p><div class="list-stack"><div class="list-row"><span>Frequência de repouso (Pulseira)</span><strong class="tabular">' + s.patient.wearable.restingHr + ' bpm (média 24h: ' + s.patient.wearable.avgHr24h + ')</strong></div><div class="list-row"><span>Pressão validada (manguito)</span><strong class="tabular">' + (mrpaStat.latest ? mrpaStat.latest.sys + 'x' + mrpaStat.latest.dia + ' mmHg · ' + mrpaStat.pct + '% no alvo (n=' + mrpaStat.count + ')' : 'Sem medida validada') + '</strong></div><div class="list-row"><span>Sono última noite · Hidratação</span><strong class="tabular">' + s.patient.wearable.sleepHours + ' · ' + s.patient.hydration.currentMl + ' ml</strong></div><div class="list-row"><span>Como você se sente agora</span><strong class="text-gold tabular">' + scoreVal + '/10</strong></div></div><div class="modal-actions"><button type="button" class="btn btn-primary" data-action="close-modal">Concluir e salvar</button></div></div>');
      return;
    }
    if (f.id === "csv-import-form") {
      var parsedCsv = window.EncorpeiWearableH59 ? window.EncorpeiWearableH59.parseWearableCsv(f.csv.value) : null;
      if (!parsedCsv || !parsedCsv.rows.length) { showToast("Nenhuma leitura válida encontrada no CSV."); return; }
      parsedCsv.rows.forEach(function (r) {
        if (r.type === "fc") s.patient.wearable.restingHr = parseInt(r.rawValue, 10) || s.patient.wearable.restingHr;
        else if (r.type === "spo2") s.patient.wearable.spo2 = parseInt(r.rawValue, 10) || s.patient.wearable.spo2;
        else if (r.type === "passos") s.patient.wearable.steps = Math.max(s.patient.wearable.steps, parseInt(r.rawValue, 10) || 0);
        else if (r.type === "pa") {
          var parts = r.rawValue.split(/[\/x]/i);
          if (parts.length === 2) s.patient.wearable.bpReadings.unshift({ id: "csv-bp-" + Date.now() + Math.random(), date: r.date.slice(0, 10), sys: parseInt(parts[0], 10) || 124, dia: parseInt(parts[1], 10) || 79, source: r.source, validationStatus: "estimated" });
        }
      });
      s.patient.wearable.lastConfirmedSync = "Agora (CSV · " + parsedCsv.rows.length + " itens)";
      s.patient.wearable.syncState = "atualizada";
      closeModal(); Data.save(); renderMain();
      showToast(parsedCsv.rows.length + " leituras importadas (" + parsedCsv.duplicatesIgnored + " duplicada ignorada · PA marcada como estimativa).");
      return;
    }
    if (f.id === "add-caregiver-form") {
      var code = generateInviteCode();
      s.patient.caregivers = s.patient.caregivers || [];
      s.patient.caregivers.push({ id: "cg-" + Date.now(), name: f.name.value.trim(), relation: f.relation.value.trim(), status: "ativo", inviteCode: code, scopes: { remedios: true, pressao: true, resumo: true } });
      closeModal(); Data.save(); renderMain();
      showToast("Convite gerado para " + f.name.value.trim() + " · Código " + code + " (expira em 30d).");
      return;
    }
    if (f.id === "private-note-form") {
      var pnInp = document.getElementById("private-note-input");
      if (pnInp && pnInp.value.trim()) {
        s.patient.clinicianPrivateNotes = s.patient.clinicianPrivateNotes || [];
        s.patient.clinicianPrivateNotes.unshift({ date: "Hoje", author: s.specialties[s.ui.proSpecialty].doctorName, text: pnInp.value.trim() });
        Data.save(); renderMain(); showToast("Anotação privada salva no prontuário (oculta ao paciente).");
      }
      return;
    }
    if (f.id === "login-patient-form") {
      var pEmail = (f.email.value || "").trim().toLowerCase();
      var pPass = (f.password.value || "").trim();
      if (pEmail !== "teste@teste.com.br" || pPass !== "123456") {
        showToast("E-mail ou senha inválidos. Use teste@teste.com.br e senha 123456.");
        return;
      }
      s.auth = { isAuthenticated: true, role: "patient", displayName: s.patient.name, email: pEmail, reg: "", mfaVerified: false };
      if (window.EncorpeiClinical && s.ui.patientOrigin !== "b2b") { window.EncorpeiClinical.switchActivePatient(s, "pac-carlos", true); s.auth.displayName = s.patient.name; }
      s.ui.route = "patient";
      s.ui.workspace = "patient";
      s.ui.patientPage = "hoje";
      s.ui.mobileSim = !!s.ui.loginStartMobile;
      Data.save(); renderMain(); window.scrollTo({ top: 0, behavior: "instant" });
      showToast("Bem-vindo, " + s.patient.name.split(" ").slice(0, 2).join(" ") + " · App do Paciente");
      return;
    }
    if (f.id === "login-pro-form") {
      var proEmail = (f.email.value || "").trim().toLowerCase();
      var proPass = (f.password.value || "").trim();
      if (proEmail !== "teste@teste.com.br" || proPass !== "123456") {
        showToast("E-mail ou senha inválidos. Use teste@teste.com.br e senha 123456.");
        return;
      }
      var chosenSpec = s.ui.loginSpecialty || "cardiologista";
      var spObj = s.specialties[chosenSpec];
      s.auth = { isAuthenticated: true, role: "pro", displayName: spObj.doctorName, email: proEmail, reg: spObj.doctorReg, mfaVerified: true };
      s.ui.proSpecialty = chosenSpec;
      s.ui.proRecordTab = Data.SPECIALTY_RBAC[chosenSpec].allowedTabs[0].id;
      s.ui.route = "pro";
      s.ui.workspace = "pro";
      s.ui.proPage = "mesa";
      s.ui.mobileSim = !!s.ui.loginStartMobile;
      Data.save(); renderMain(); window.scrollTo({ top: 0, behavior: "instant" });
      showToast("Painel Saúde · " + spObj.doctorName + " (" + spObj.label + ") · MFA AAL2");
      return;
    }
    if (f.id === "invite-code-form") {
      closeModal();
      s.auth = { isAuthenticated: true, role: "patient", displayName: s.patient.name, email: f.email.value.trim(), reg: "", mfaVerified: false };
      s.ui.route = "patient";
      s.ui.workspace = "patient";
      s.ui.patientPage = "hoje";
      Data.save(); renderMain(); window.scrollTo({ top: 0, behavior: "instant" });
      showToast("Convite " + f.code.value.trim() + " validado · Bem-vindo!");
      return;
    }
    if (f.id === "forgot-pass-form") {
      closeModal();
      showToast("Link de recuperação enviado para " + f.email.value.trim() + ".");
      return;
    }
    if (f.id === "clinic-onboarding-form") {
      closeModal();
      showToast("Solicitação de credenciamento recebida para " + f.clinic.value.trim() + "!");
      return;
    }
    if (f.id === "fasting-doctor-form") {
      var fProt = Number(f.protocol.value) || 36;
      var fMeds = f.meds ? f.meds.value : "";
      var fNote = f.note ? f.note.value.trim() : "";
      s.patient.fasting.protocolHours = fProt;
      s.patient.fasting.medicalSupportStatus = "solicitado";
      s.patient.fasting.medicalNote = "Pedido de acompanhamento para jejum de " + fProt + "h enviado à Dra. Camila Duarte (" + fMeds + ")." + (fNote ? " Obs: " + fNote : "");
      s.patient.careTeamNotes = s.patient.careTeamNotes || [];
      s.patient.careTeamNotes.unshift({ id: "fast-" + Date.now(), date: "Agora", author: s.patient.name + " → Endocrinologia", text: "Solicitou acompanhamento médico para protocolo de jejum de " + fProt + "h (" + fMeds + ")." });
      s.patient.vision360.cards.jejum = true;
      closeModal(); Data.save(); renderMain();
      showToast("Acompanhamento médico de jejum (" + fProt + "h) solicitado à Endocrinologia!");
      return;
    }
    if (f.id === "physio-treatment-form") {
      var techs = (f.techniques.value || "").split(",").map(function (x) { return x.trim(); }).filter(Boolean);
      s.patient.physiotherapy.treatmentPlan = {
        title: f.title.value.trim(),
        diagnosis: f.diagnosis.value.trim(),
        phase: f.phase.value,
        modality: f.modality.value,
        sessionsDone: Math.max(0, Number(f.sessionsDone.value) || 0),
        sessionsTotal: Math.max(1, Number(f.sessionsTotal.value) || 12),
        nextSession: f.nextSession.value.trim(),
        techniques: techs.length ? techs : ["Mobilidade articular"],
        patientNote: f.patientNote.value.trim()
      };
      s.patient.physiotherapy.clearanceStatus = f.phase.value;
      s.patient.vision360.cards.fisioterapia = true;
      closeModal(); Data.save(); renderMain();
      showToast("Plano de tratamento fisioterapêutico salvo e sincronizado!");
      return;
    }
    if (f.id === "add-home-physio-form") {
      var jMap = { ombro: "Ombro", quadril: "Quadril", joelho: "Joelho", coluna: "Coluna" };
      var jKey = f.joint ? f.joint.value : "ombro";
      var presc = s.ui.route === "pro" ? s.specialties[s.ui.proSpecialty].doctorName : "Inserido no App (visível ao profissional)";
      var cueRaw = (f.cue && f.cue.value.trim()) || "Executar com controle e sem dor aguda.";
      var parsedSteps = cueRaw.split(/[.!\n]+/).map(function (x) { return x.trim(); }).filter(Boolean);
      s.patient.physiotherapy.homeExercises = s.patient.physiotherapy.homeExercises || [];
      s.patient.physiotherapy.homeExercises.unshift({
        id: "phys-" + Date.now(),
        name: f.name.value.trim(),
        category: (f.category && f.category.value) || "Fortalecimento",
        location: (f.location && f.location.value) || "Clínica + Casa",
        joint: jKey,
        jointLabel: jMap[jKey] || "Articulação",
        sets: f.sets.value.trim() || "3x 12 reps",
        duration: (f.duration && f.duration.value.trim()) || "6 min",
        frequency: (f.frequency && f.frequency.value.trim()) || "Diário",
        prescribedBy: presc,
        videoUrl: (f.videoUrl && f.videoUrl.value.trim()) || "",
        videoDuration: (f.videoUrl && f.videoUrl.value.trim()) ? "Vídeo" : "0:45",
        demoType: jKey === "quadril" ? "glute_bridge" : (jKey === "joelho" ? "wall_sit" : "shoulder_rot"),
        cue: cueRaw,
        howToSteps: parsedSteps.length ? parsedSteps : [cueRaw],
        doneToday: false,
        doneAt: "",
        painReported: false
      });
      s.patient.vision360.cards.fisioterapia = true;
      Data.save(); renderMain();
      showToast("Exercício \"" + f.name.value.trim() + "\" adicionado ao tratamento!");
      return;
    }
    if (f.id === "v360-body-form") {
      var wv = Number(f.weight.value), gv = Number(f.goal.value), fv = Number(f.fatPct.value), mv = Number(f.muscleKg.value);
      if (wv > 30 && wv < 250) {
        s.patient.weightCurrentKg = wv;
        s.patient.weightHistory.push({ date: "Hoje", value: wv });
      }
      if (gv > 30 && gv < 250) s.patient.weightGoalKg = gv;
      var lastB = s.patient.bodyAssessments[s.patient.bodyAssessments.length - 1];
      if (lastB) {
        if (fv > 3 && fv < 60) lastB.bodyFatPct = fv;
        if (mv > 15 && mv < 100) lastB.skeletalMuscleKg = mv;
        lastB.weight = s.patient.weightCurrentKg;
      }
      s.patient.vision360.cards.composicao = true;
      closeModal(); Data.save(); renderMain();
      showToast("Composição corporal atualizada no Corpo 360°!");
      return;
    }
    if (f.id === "medical-support-msg-form") {
      var recName = f.recipient ? f.recipient.value : "Equipe Encorpei";
      var msgTxt = f.message ? f.message.value.trim() : "";
      if (msgTxt) {
        s.patient.careTeamNotes = s.patient.careTeamNotes || [];
        s.patient.careTeamNotes.unshift({
          id: "sup-" + Date.now(),
          date: "Agora",
          author: s.patient.name + " → " + recName,
          text: msgTxt + " [Anexo automático: FC " + s.patient.wearable.restingHr + " bpm · HRV " + s.patient.wearable.hrvMs + " ms · Sono " + s.patient.wearable.sleepHours + "]"
        });
        Data.save();
      }
      closeModal();
      showToast("Mensagem enviada para " + recName + " com seus dados de hoje!");
      return;
    }
    if (f.id === "connect-pro-form") {
      var specChosen = f.specialty ? f.specialty.value : "Especialista";
      var cadenceChosen = f.cadence ? f.cadence.value.split(" (")[0] : "Plano Semestral";
      closeModal();
      showToast("Solicitação recebida! Vamos conectar você a " + specChosen + " no " + cadenceChosen + ".");
      return;
    }
    if (f.id === "wl-brand-form") {
      var newName = (f.brandName && f.brandName.value.trim()) || "Minha Clínica";
      var newTag = (f.tagline && f.tagline.value.trim()) || "Medicina de Longevidade";
      var newSlug = Data.sanitizeBrandSlug((f.slug && f.slug.value.trim()) || newName);
      var newInvite = (f.inviteCode && f.inviteCode.value.trim().toUpperCase()) || "CLINICA-2026";
      s.clinic.whiteLabelEnabled = true;
      s.clinic.customBrandName = newName;
      s.clinic.customTagline = newTag;
      s.clinic.customSlug = newSlug;
      s.clinic.customDomain = "app." + newSlug + ".com.br";
      s.clinic.inviteCode = newInvite;
      s.clinic.name = newName;
      Data.save(); renderMain();
      showToast("Identidade \"" + newName + "\" salva e aplicada em todo o app!");
      return;
    }
    if (f.id === "order-band-form") {
      closeModal();
      showToast("Pedido da Pulseira H9/H59 registrado para o CEP " + f.cep.value.trim() + "! Enviaremos os detalhes para " + f.email.value.trim() + ".");
      return;
    }
    if (f.id === "nutri-targets-form") {
      s.patient.nutrition.targets.kcal = Number(f.kcal.value) || 2150;
      s.patient.nutrition.targets.protein = Number(f.protein.value) || 160;
      s.patient.nutrition.targets.carbs = Number(f.carbs.value) || 210;
      s.patient.nutrition.targets.fat = Number(f.fat.value) || 65;
      s.patient.nutrition.targets.fiber = Number(f.fiber.value) || 30;
      s.patient.hydration.goalMl = Number(f.water.value) || 2800;
      Data.save(); renderMain(); showToast("Metas nutricionais e de água atualizadas no App do Paciente!");
    } else if (f.id === "glp1-form") {
      s.patient.endocrinology.glp1Drug = f.drug.value.trim();
      s.patient.endocrinology.glp1Dose = f.dose.value.trim();
      s.patient.endocrinology.glp1Day = f.day.value.trim();
      Data.save(); renderMain(); showToast("Protocolo GLP-1 atualizado e sincronizado!");
    } else if (f.id === "fisio-clearance-form") {
      s.patient.physiotherapy.clearanceStatus = f.status.value.trim();
      s.patient.physiotherapy.loadRestriction = f.restriction.value.trim();
      Data.save(); renderMain(); showToast("Liberação articular atualizada para Personal e Paciente!");
    } else if (f.id === "assessment-modal-form") {
      var wVal = Number(f.weight.value);
      s.patient.bodyAssessments.push({ date: f.date.value.trim(), evaluator: f.evaluator.value.trim(), method: f.method.value.trim(), weight: wVal, bodyFatPct: Number(f.bodyFatPct.value), fatMassKg: Number(f.fatMassKg.value), leanMassTotalKg: Number((wVal - Number(f.fatMassKg.value)).toFixed(1)), skeletalMuscleKg: Number(f.skeletalMuscleKg.value), almIndex: Number(f.almIndex.value) || 8.5, visceralFat: Math.max(1, Math.round((Number(f.vatCm2.value) || 65) / 10)), vatCm2: Number(f.vatCm2.value) || 65, agRatio: 0.90, bmdTotal: Number(f.bmdTotal.value) || 1.24, tScoreLumbar: Number(f.tScoreLumbar.value) || 0.8, bmrKcal: Number(f.bmrKcal.value) || 1940, waistCm: Number(f.waistCm.value) || 87.5, abdomenCm: Number(f.abdomenCm.value) || 89.0, hipCm: 98.5, chestCm: 104.0, armCm: Number(f.armCm.value) || 37.2, thighCm: Number(f.thighCm.value) || 58.6, calfCm: 38.5 });
      s.patient.weightCurrentKg = wVal; s.patient.weightHistory.push({ date: f.date.value.trim().slice(0, 5), value: wVal });
      closeModal(); Data.save(); renderMain(); showToast("Avaliação corporal salva!");
    } else if (f.id === "builder-add-ex-form") {
      var libItem = Data.EXERCISE_LIBRARY.find(function (x) { return x.id === f.libId.value; }); if (!libItem) return;
      var count = Math.max(1, Math.min(8, Number(f.setsCount.value) || 3)), kg = Number(f.targetKg.value) || 30, repsNum = parseInt(f.repRange.value, 10) || 10, setsArr = [];
      for (var i = 0; i < count; i++) setsArr.push({ type: "N", prev: kg + " kg x " + repsNum, kg: kg, reps: repsNum, rpe: 8.0, done: false });
      var dk = s.ui.proBuilderDayKey || "seg";
      s.patient.workouts.days[dk].exercises.push({ id: libItem.id + "-" + Date.now(), name: libItem.name, muscle: libItem.muscle, equipment: libItem.equipment, repRange: f.repRange.value.trim() || libItem.defaultReps, restSec: Number(f.restSec.value) || libItem.defaultRest, tempo: libItem.tempo, notes: f.notes.value.trim() || "Prescrito no Painel Saúde.", prevBestKg: kg, sets: setsArr });
      Data.save(); renderMain(); showToast(libItem.name + " publicado no App do Paciente!");
    } else if (f.id === "goal-modal-form") { var ng = Number(f.goal.value); if (ng > 35 && ng < 200) { s.patient.weightGoalKg = ng; closeModal(); Data.save(); renderMain(); showToast("Meta atualizada!"); } }
    else if (f.id === "weight-modal-form") {
      var nw = Number(f.weight.value);
      if (nw > 30 && nw < 250) {
        s.patient.weightCurrentKg = nw; s.patient.weightHistory.push({ date: "Hoje", value: nw });
        var diffStart = (s.patient.weightStartKg - nw).toFixed(1), remGoal = Math.max(0, nw - s.patient.weightGoalKg).toFixed(1);
        closeModal(); Data.save(); renderMain();
        showToast(nw.toFixed(1) + " kg salvo · -" + diffStart + " kg no total, faltam " + remGoal + " kg para sua meta.");
      }
    }
    else if (f.id === "bp-modal-form") {
      var sysV = Number(f.sys.value), diaV = Number(f.dia.value);
      s.patient.wearable.bpReadings.unshift({ id: "bp-" + Date.now(), date: "Hoje", sys: sysV, dia: diaV, source: f.source.value.trim() || "Manguito", validationStatus: "validated" });
      var mStat = computeValidatedMrpaStats(s.patient.wearable.bpReadings);
      closeModal(); Data.save(); renderMain();
      showToast(sysV + "x" + diaV + " mmHg salva · " + (sysV < 130 && diaV < 80 ? "Dentro da meta! " : "Acima da meta: avisado no painel. ") + mStat.pct + "% no alvo (n=" + mStat.count + ").");
    }
    else if (f.id === "med-modal-form") { s.patient.medsAndSupps.push({ id: "item-" + Date.now(), name: f.name.value.trim(), kind: f.kind.value, schedule: f.schedule.value.trim(), taken: false, adherence30d: 100, stockLeft: 30, unit: "doses" }); closeModal(); Data.save(); renderMain(); showToast("Item adicionado."); }
    else if (f.id === "side-effect-form") { var inp = document.getElementById("side-effect-input"); if (inp && inp.value.trim()) { s.patient.sideEffects.unshift({ date: "Hoje", note: inp.value.trim() }); Data.save(); renderMain(); showToast("Observação salva."); } }
    else if (f.id === "orientation-form") { var oInp = document.getElementById("orientation-input"); if (oInp && oInp.value.trim()) { var sp = s.specialties[s.ui.proSpecialty]; s.patient.clinicianOrientations.unshift({ id: "o-" + Date.now(), date: "Hoje", author: sp.doctorName + " (" + sp.label + ")", text: oInp.value.trim() }); Data.save(); renderMain(); showToast("Orientação publicada!"); } }
    else if (f.id === "edit-target-form") { var bm = s.patient.labs.biomarkers.find(function (b) { return b.id === f.getAttribute("data-id"); }); if (bm) { bm.doctorMin = Number(f.min.value); bm.doctorMax = Number(f.max.value); closeModal(); Data.save(); renderMain(); showToast("Alvo atualizado em ambos os painéis!"); } }
    else if (f.id === "hr-cap-form") { var cap = Number(document.getElementById("hr-cap-input").value); if (cap >= 100 && cap <= 200) { s.patient.trainingHrMax = cap; Data.save(); renderMain(); showToast("Limite FC salvo e enviado ao Personal!"); } }
    else if (f.id === "care-note-form") { var cn = document.getElementById("care-note-input"); if (cn && cn.value.trim()) { var sp2 = s.specialties[s.ui.proSpecialty]; s.patient.careTeamNotes.unshift({ id: "n-" + Date.now(), date: "Hoje", author: sp2.doctorName + " (" + sp2.label + ")", text: cn.value.trim() }); Data.save(); renderMain(); showToast("Nota publicada."); } }
    else if (f.id === "invite-patient-form") { var nm = f.name.value.trim(); if (nm) { var useBand = !!(f.h59 && f.h59.checked); var pScope = (f.appScope && f.appScope.value) || "focado"; s.portfolio.push({ id: "pac-" + Date.now(), isLiveSynced: false, name: nm, age: 35, program: f.program.value, appScope: pScope, status: "ok", readiness: 80, wearableSummary: useBand ? "Pulseira H59" : "App Celular", adherencePct: 100, labFlag: "Convite enviado", lastActive: "agora", triageReason: "Convite LGPD enviado (" + (pScope === "completo" ? "360º" : "Focado") + ")." }); s.clinic.seatsUsed += 1; closeModal(); Data.save(); renderMain(); showToast("Convite gerado (" + (pScope === "completo" ? "App 360º" : "Focado") + ")!"); } }
  });

  window.addEventListener("popstate", function () {
    var v = Data.resolveVerticalFromUrl ? Data.resolveVerticalFromUrl() : "";
    Data.state.ui.landingVertical = v || "b2c";
    Data.state.ui.route = "landing";
    renderMain();
  });

  document.getElementById("modal-root").addEventListener("click", function (e) { if (e.target.id === "modal-root") closeModal(); });
  document.getElementById("mobile-sheet-root").addEventListener("click", function (e) { if (e.target.id === "mobile-sheet-root") closeMobileSheet(); });
  window.addEventListener("scroll", updateLandingNavScroll, { passive: true });

  if (window.EncorpeiClinical && window.EncorpeiClinical.init) {
    window.EncorpeiClinical.init({ renderMain: renderMain, openModal: openModal, closeModal: closeModal, showToast: showToast, esc: esc });
  }
  if (window.EncorpeiLifestyle && window.EncorpeiLifestyle.init) {
    window.EncorpeiLifestyle.init({ renderMain: renderMain, openModal: openModal, closeModal: closeModal, showToast: showToast, esc: esc });
  }
  renderMain();
})();
