(function () {
  var Data = window.EncorpeiData;
  var Charts = window.EncorpeiCharts;

  var liveTimer = { workoutRunning: false, workoutSeconds: 1125, restSecondsLeft: 0, intervalId: null };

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
    building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="17" rx="2"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/></svg>'
  };

  var PATIENT_NAV = [
    { id: "hoje", label: "Hoje", shortLabel: "Hoje", icon: "home" },
    { id: "treinos", label: "Treinos e Aparelhos", shortLabel: "Treinar", icon: "dumbbell" },
    { id: "nutricao", label: "Nutrição e Prato IA", shortLabel: "Comer", icon: "meal" },
    { id: "exames", label: "Exames e Alvos Médicos", shortLabel: "Exames", icon: "lab" },
    { id: "bemestar", label: "Médico, Equipe e LGPD", shortLabel: "Médico", icon: "heart" },
    { id: "pulseira", label: "Pulseira, ECG e Vitais", shortLabel: "Pulseira", icon: "watch" },
    { id: "corpo", label: "Corpo, Meta e DEXA", shortLabel: "Corpo", icon: "body" },
    { id: "remedios", label: "Medicamentos e Rotina", shortLabel: "Rotina", icon: "pill" }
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

  function openMobileSheet() {
    var s = Data.state, root = getSheetRoot();
    var extraItems = [
      { id: "pulseira", label: "Pulseira H59, ECG e Vitais", sub: "FC, ECG, Zonas Z1-Z5, HRV, SpO2 e Sono", icon: "watch" },
      { id: "corpo", label: "Corpo, Meta e Densitometria (DEXA)", sub: "Projeção da meta, RCE, DEXA IA e medidas", icon: "body" },
      { id: "remedios", label: "Medicamentos e Suplementos", sub: "Horários, estoque e efeitos colaterais", icon: "pill" },
      { id: "bemestar", label: "Bem-Estar, Relatórios IA e Equipe", sub: "Humor, laudos e permissões LGPD", icon: "spark" }
    ];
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
      { id: "protocolos", label: "Protocolos e Padrões", sub: "Alvos clínicos pré-configurados", icon: "sliders" },
      { id: "clinica", label: "Clínica e White-Label", sub: "Co-branding e estoque H59", icon: "building" }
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

  function applyThemeFromClinic() {
    var s = Data.state, c = s.clinic;
    var isLight = s.ui.theme === "light";
    if (isLight) document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");

    // Apply custom clinic accent only if user chose a non-default brand color
    var isDefaultGold = c.accent === "#D4AF6A" || c.accent === "#D9B46B" || c.accent === "#E8CF96";
    if (isDefaultGold) {
      document.documentElement.style.removeProperty("--accent");
      document.documentElement.style.removeProperty("--accent-hover");
      document.documentElement.style.removeProperty("--accent-soft");
    } else {
      document.documentElement.style.setProperty("--accent", c.accent);
      document.documentElement.style.setProperty("--accent-hover", c.accentHover);
      document.documentElement.style.setProperty("--accent-soft", c.accentSoft);
    }
    var brandEl = document.getElementById("brand-name");
    if (brandEl) {
      if (c.name === "Encorpei Saúde") brandEl.innerHTML = 'Encorpei <span class="saude-grad">Saúde</span>';
      else brandEl.textContent = c.name;
    }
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
      el.innerHTML = themeHtml + simToggleHtml +
        '<button type="button" class="btn btn-support-live btn-sm" data-action="open-medical-support"><span class="app2-live-dot" aria-hidden="true"></span><span>Suporte Médico</span></button>' +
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
    var careMode = Data.state.ui.patientCareMode || "team";
    var isSaudeActive = ["exames", "corpo", "pulseira", "remedios"].indexOf(cur) !== -1;
    var tabs = [
      { id: "hoje", label: "Hoje", icon: "home", active: cur === "hoje" },
      { id: "treinos", label: "Treinar", icon: "dumbbell", active: cur === "treinos" },
      { id: "nutricao", label: "Comer", icon: "meal", active: cur === "nutricao" },
      { id: "exames", label: "Saúde", icon: "lab", active: isSaudeActive },
      { id: "bemestar", label: "Médico", icon: "heart", active: cur === "bemestar", dot: careMode === "team" }
    ];
    return tabs.map(function (t) {
      return '<button type="button" class="mnav-btn ' + (t.active ? "is-active" : "") + '" data-patient-page="' + t.id + '">' +
        (t.dot ? '<span class="mnav-live-dot" aria-hidden="true"></span>' : '') +
        ICONS[t.icon] + '<span>' + t.label + '</span></button>';
    }).join("");
  }

  function renderProTabBarHtml() {
    var cur = Data.state.ui.proPage, isMoreActive = ["protocolos", "clinica"].indexOf(cur) !== -1;
    var tabs = [{ id: "mesa", label: "Mesa", icon: "home" }, { id: "pacientes", label: "Pacientes", icon: "users" }, { id: "prontuario", label: "Prontuário", icon: "record" }, { id: "alertas", label: "Alertas", icon: "bell" }];
    return tabs.map(function (t) { return '<button type="button" class="mnav-btn ' + (cur === t.id ? "is-active" : "") + '" data-pro-page="' + t.id + '">' + ICONS[t.icon] + '<span>' + t.label + '</span></button>'; }).join("") +
      '<button type="button" class="mnav-btn ' + (isMoreActive ? "is-active" : "") + '" data-action="open-pro-mobile-sheet">' + ICONS.more + '<span>Mais</span></button>';
  }

  function renderSidebarAndMobileNav() {
    var s = Data.state, shell = document.getElementById("app-shell"), sidebar = document.getElementById("sidebar"), mnav = document.getElementById("mobile-nav");
    shell.classList.toggle("no-sidebar", false);
    shell.classList.toggle("mobile-sim", (s.ui.route === "patient" || s.ui.route === "pro") && s.ui.mobileSim);

    if (s.ui.route === "patient") {
      var p = s.patient, outCount = p.labs.biomarkers.filter(function (b) { return !Data.evaluateBiomarker(b).inDoctorRange; }).length;
      var careMode = s.ui.patientCareMode || "team";
      sidebar.innerHTML =
        '<div class="sidebar-profile"><span class="avatar-circle">' + esc(p.initials) + '</span><div><div class="sidebar-profile-name">' + esc(p.name.split(" ").slice(0, 2).join(" ")) + '</div><div class="sidebar-profile-sub">Pulseira H59 · ' + p.wearable.battery + '%</div></div></div>' +
        '<nav class="nav-list">' + PATIENT_NAV.map(function (item) {
          var badge = item.id === "exames" && outCount > 0 ? '<span class="nav-count">' + outCount + '</span>' : (item.id === "bemestar" && careMode === "team" ? '<span class="app2-live-dot" aria-hidden="true"></span>' : "");
          return '<button type="button" class="nav-item ' + (s.ui.patientPage === item.id ? "is-active" : "") + '" data-patient-page="' + item.id + '"><span class="nav-item-left">' + ICONS[item.icon] + '<span>' + esc(item.label) + '</span></span>' + badge + '</button>';
        }).join("") + '</nav>' +
        '<div class="sidebar-support-box">' +
          '<button type="button" class="btn btn-primary btn-sm" style="width:100%;" data-action="open-medical-support">Suporte Médico · 1 toque</button>' +
          '<div class="sidebar-footer" style="padding:8px 2px 0;border-top:none;"><div>' + (careMode === "team" ? 'Equipe ativa: ' + p.careTeam.length + ' especialistas' : 'Modo Autônomo (B2C)') + '</div><div>LGPD · Consentimento ativo</div></div>' +
        '</div>';
      mnav.innerHTML = renderPatientTabBarHtml();
      return;
    }

    var sp = s.specialties[s.ui.proSpecialty], pendingAlerts = s.alerts.filter(function (a) { return !a.reviewed; }).length;
    sidebar.innerHTML =
      '<div class="sidebar-profile"><span class="avatar-circle">' + esc(sp.doctorName.replace("Dr. ", "").replace("Dra. ", "").split(" ").map(function (w) { return w[0]; }).slice(0, 2).join("")) + '</span><div><div class="sidebar-profile-name">' + esc(sp.doctorName) + '</div><div class="sidebar-profile-sub">' + esc(sp.label) + ' · RBAC</div></div></div>' +
      '<nav class="nav-list">' + PRO_NAV.map(function (item) {
        var badge = item.id === "alertas" && pendingAlerts > 0 ? '<span class="nav-count">' + pendingAlerts + '</span>' : "";
        return '<button type="button" class="nav-item ' + (s.ui.proPage === item.id ? "is-active" : "") + '" data-pro-page="' + item.id + '"><span class="nav-item-left">' + ICONS[item.icon] + '<span>' + esc(item.label) + '</span></span>' + badge + '</button>';
      }).join("") + '</nav>' +
      '<div class="sidebar-footer"><div>' + esc(s.clinic.clinicDisplayName) + '</div><div>MFA AAL2 · CFM 2.454/2026</div></div>';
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

  function renderPatientHoje() {
    var s = Data.state, p = s.patient, readiness = Data.computeReadinessScore(s), totals = Data.computeNutritionTotals(s);
    var hydroPct = Math.min(100, Math.round((p.hydration.currentMl / p.hydration.goalMl) * 100));
    var protPct = Math.min(100, Math.round((totals.protein / p.nutrition.targets.protein) * 100));
    var takenMeds = p.medsAndSupps.filter(function (m) { return m.taken; }).length;
    var proj = Data.computeWeightGoalProjection(p), idx = Data.computeClinicalIndices(p);
    var todayWorkout = p.workouts.days[p.workouts.selectedDayKey] || p.workouts.days.seg;
    var dayStats = Data.computeDayStats(todayWorkout);
    var workoutPct = dayStats.totalSets ? Math.round((dayStats.doneSets / dayStats.totalSets) * 100) : 0;
    var outLabs = p.labs.biomarkers.filter(function (b) { return !Data.evaluateBiomarker(b).inDoctorRange; });
    var mrpa = computeValidatedMrpaStats(p.wearable.bpReadings);
    var moodLabels = ["", "Muito baixo", "Baixo", "Estável", "Bom", "Excelente"];
    var careMode = s.ui.patientCareMode || "team";
    var firstName = p.name.split(" ")[0];

    var careCardHtml = careMode === "team"
      ? (
        '<section class="app2-care-card">' +
          '<div class="app2-care-top">' +
            '<div class="app2-care-identity">' +
              '<span class="app2-care-avatar">RM</span>' +
              '<div style="min-width:0;">' +
                '<div class="app2-care-name"><span class="app2-live-dot" aria-hidden="true"></span><span>Dr. Ricardo Mendes · Cardio</span></div>' +
                '<div class="section-meta">Monitoramento ativo · Privacidade LGPD</div>' +
              '</div>' +
            '</div>' +
            '<div class="segmented" role="group" aria-label="Alternar modo de cuidado">' +
              '<button type="button" class="segmented-btn is-active" data-action="set-patient-care-mode" data-value="team">Com médico</button>' +
              '<button type="button" class="segmented-btn" data-action="set-patient-care-mode" data-value="solo">Solo B2C</button>' +
            '</div>' +
          '</div>' +
          (p.clinicianOrientations.length
            ? '<div class="app2-care-note"><div class="app2-care-note-lbl">Última orientação · ' + esc(p.clinicianOrientations[0].author) + '</div><p>' + esc(p.clinicianOrientations[0].text) + '</p></div>'
            : '') +
          '<div class="app2-care-actions">' +
            '<button type="button" class="btn btn-primary btn-sm" style="flex:1;" data-action="open-medical-support">Falar com minha equipe</button>' +
            '<button type="button" class="btn btn-secondary btn-sm" data-patient-page="bemestar">Equipe (' + p.careTeam.length + ')</button>' +
          '</div>' +
        '</section>'
      )
      : (
        '<section class="app2-care-card is-solo">' +
          '<div class="app2-care-top">' +
            '<div style="min-width:0;">' +
              '<div class="app2-care-name"><span class="text-gold">Modo Autônomo (B2C)</span></div>' +
              '<div class="section-meta">Todos os recursos liberados no seu ritmo</div>' +
            '</div>' +
            '<div class="segmented" role="group" aria-label="Alternar modo de cuidado">' +
              '<button type="button" class="segmented-btn" data-action="set-patient-care-mode" data-value="team">Com médico</button>' +
              '<button type="button" class="segmented-btn is-active" data-action="set-patient-care-mode" data-value="solo">Solo B2C</button>' +
            '</div>' +
          '</div>' +
          '<div class="app2-care-note"><div class="app2-care-note-lbl">Suporte sob demanda</div><p>Quando quiser, conecte um médico, nutricionista ou personal da Rede Encorpei (mensal, semestral ou anual) recebendo todo o seu histórico pronto.</p></div>' +
          '<div class="app2-care-actions">' +
            '<button type="button" class="btn btn-primary btn-sm" style="flex:1;" data-action="open-medical-support">Ativar suporte médico</button>' +
            '<button type="button" class="btn btn-secondary btn-sm" data-action="open-invite-code">Código médico</button>' +
          '</div>' +
        '</section>'
      );

    return (
      renderQuickMobilePillStrip() +
      '<div class="app2-page-head">' +
        '<div>' +
          '<h1 class="app2-greeting">Bom dia, <span class="saude-grad">' + esc(firstName) + '</span></h1>' +
          '<p class="page-subtitle">Idade biológica <strong class="delta-up">' + idx.bioAge + ' anos (' + idx.bioDelta + 'a)</strong> · Pulseira ' + esc(p.wearable.lastConfirmedSync || p.wearable.lastSync) + '</p>' +
        '</div>' +
        '<div class="header-controls">' +
          '<button type="button" class="btn btn-primary btn-sm" data-action="open-medical-support">Suporte Médico</button>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-action="open-como-estou">Como estou?</button>' +
          '<button type="button" class="btn btn-subtle btn-sm" data-action="open-monthly-report">Resumo 30d</button>' +
        '</div>' +
      '</div>' +

      '<div class="app2-hero-grid">' +
        '<section class="app2-vitality-hero">' +
          '<div class="app2-vitality-main">' +
            Charts.renderReadinessRing(readiness, { size: 92 }) +
            '<div style="min-width:0;flex:1;">' +
              '<div class="app2-kicker-gold">Prontidão Encorpei · Hoje</div>' +
              '<h2 class="app2-hero-headline">Recuperação alta para evoluir hoje.</h2>' +
              '<p class="app2-hero-insight">' + esc(buildPatientAiSummary()) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="app2-vitals-strip">' +
            '<div class="app2-vital-item"><span>FC repouso</span><strong class="tabular">' + p.wearable.restingHr + ' bpm</strong></div>' +
            '<div class="app2-vital-item"><span>HRV noite</span><strong class="tabular delta-up">' + p.wearable.hrvMs + ' ms</strong></div>' +
            '<div class="app2-vital-item"><span>Sono</span><strong class="tabular">' + p.wearable.sleepHours + '</strong></div>' +
            '<div class="app2-vital-item"><span>Passos</span><strong class="tabular">' + p.wearable.steps.toLocaleString("pt-BR") + '</strong></div>' +
          '</div>' +
          '<div class="app2-hero-ecg">' + Charts.renderEcgStrip(p.wearable.restingHr, { hrv: p.wearable.hrvMs }) + '</div>' +
        '</section>' +
        careCardHtml +
      '</div>' +

      '<div class="app2-daily-3">' +
        '<article class="app2-action-card">' +
          '<div class="app2-action-top">' +
            '<div><div class="app2-action-tag text-gold">Treino de hoje</div><h3 class="app2-action-title">' + esc(todayWorkout.splitCode || "Treino") + ' · ' + esc(todayWorkout.shortFocus || todayWorkout.title) + '</h3></div>' +
            '<span class="status-cell status-ok tabular">ACWR ' + p.performance.acwr + '</span>' +
          '</div>' +
          '<div class="app2-action-metric tabular">' + dayStats.doneSets + '/' + dayStats.totalSets + ' <span>séries · ' + todayWorkout.exercises.length + ' aparelhos</span></div>' +
          '<div class="progress-track"><div class="progress-fill" style="width:' + workoutPct + '%;"></div></div>' +
          '<div class="app2-action-foot"><button type="button" class="btn btn-primary btn-sm" style="width:100%;" data-patient-page="treinos">Iniciar treino</button></div>' +
        '</article>' +

        '<article class="app2-action-card">' +
          '<div class="app2-action-top">' +
            '<div><div class="app2-action-tag" style="color:var(--info);">Alimentação · Prato IA</div><h3 class="app2-action-title">Meta de proteína e pratos</h3></div>' +
            '<span class="section-meta tabular">' + Math.round(totals.kcal) + ' kcal</span>' +
          '</div>' +
          '<div class="app2-action-metric tabular">' + Math.round(totals.protein) + 'g <span>de ' + p.nutrition.targets.protein + 'g hoje (' + protPct + '%)</span></div>' +
          '<div class="progress-track"><div class="progress-fill is-ok" style="width:' + protPct + '%;"></div></div>' +
          '<div class="app2-action-foot"><button type="button" class="btn btn-secondary btn-sm" style="width:100%;" data-patient-page="nutricao">Fotografar prato / Cardápio</button></div>' +
        '</article>' +

        '<article class="app2-action-card">' +
          '<div class="app2-action-top">' +
            '<div><div class="app2-action-tag">Corpo e hidratação</div><h3 class="app2-action-title">' + p.weightCurrentKg.toFixed(1) + ' kg · Meta ' + p.weightGoalKg.toFixed(1) + ' kg</h3></div>' +
            '<button type="button" class="btn btn-subtle btn-sm" data-patient-page="corpo">DEXA</button>' +
          '</div>' +
          '<div class="app2-action-metric tabular">' + p.hydration.currentMl + ' ml <span>de ' + p.hydration.goalMl + ' ml água (' + hydroPct + '%)</span></div>' +
          '<div class="progress-track"><div class="progress-fill is-info" style="width:' + hydroPct + '%;"></div></div>' +
          '<div class="app2-action-foot" style="display:flex;gap:6px;"><button type="button" class="btn btn-secondary btn-sm" style="flex:1;" data-action="add-water" data-ml="250">+250 ml</button><button type="button" class="btn btn-primary btn-sm" style="flex:1;" data-action="add-water" data-ml="500">+500 ml</button></div>' +
        '</article>' +
      '</div>' +

      '<div class="cockpit-split-eq">' +
        '<section class="surface">' +
          '<div class="section-head"><div><h2 class="section-title">Rotina de medicamentos e suplementos</h2><span class="section-meta tabular">' + takenMeds + '/' + p.medsAndSupps.length + ' confirmados hoje</span></div><button type="button" class="btn btn-subtle btn-sm" data-patient-page="remedios">Gerenciar</button></div>' +
          '<div class="grid-2" style="gap:4px 16px;">' +
            p.medsAndSupps.map(function (m) { return '<div class="list-row" style="padding:6px 0;"><label class="check-row"><input type="checkbox" class="check-box" data-action="toggle-med" data-id="' + m.id + '" ' + (m.taken ? "checked" : "") + '><div><div class="' + (m.taken ? "is-done-text" : "") + '" style="font-weight:600;">' + esc(m.name) + '</div><div class="section-meta">' + esc(m.schedule) + '</div></div></label><span class="section-meta tabular">' + m.adherence30d + '%</span></div>'; }).join("") +
          '</div>' +
        '</section>' +
        '<section class="surface">' +
          '<div class="section-head"><h2 class="section-title">Saúde em linguagem clara</h2><button type="button" class="btn btn-subtle btn-sm" data-patient-page="exames">Exames</button></div>' +
          '<div class="list-stack">' +
            '<div class="list-row"><div><strong>Coração e Pressão</strong><div class="section-meta">' + (mrpa.latest ? mrpa.latest.sys + 'x' + mrpa.latest.dia + ' mmHg validado · ' + mrpa.pct + '% no alvo' : 'Ritmo sinusal estável') + '</div></div><span class="status-cell status-ok">No alvo</span></div>' +
            '<div class="list-row"><div><strong>Metabolismo</strong><div class="section-meta">HOMA-IR ' + idx.homaIr + ' · TG/HDL ' + idx.tgHdl + ' · RCE ' + idx.rce + '</div></div><span class="status-cell status-ok">Ótimo</span></div>' +
            (outLabs.length
              ? '<div class="list-row"><div><strong>' + esc(outLabs[0].name) + ': ' + Data.evaluateBiomarker(outLabs[0]).current.value + ' ' + esc(outLabs[0].unit) + '</strong><div class="section-meta">Alvo médico: ' + esc(Data.formatRange(outLabs[0].doctorMin, outLabs[0].doctorMax, outLabs[0].unit)) + '</div></div>' +
                (careMode === "solo"
                  ? '<button type="button" class="btn btn-primary btn-sm" data-action="open-medical-support">Avaliar</button>'
                  : '<span class="status-cell status-warn">Em ajuste</span>') +
                '</div>'
              : '') +
          '</div>' +
          '<div class="divider"></div>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;"><span class="section-meta" style="font-weight:600;">Como está seu humor hoje?</span><span class="text-gold" style="font-size:12.5px;">' + moodLabels[p.wellbeing.todayMood] + '</span></div>' +
          '<div class="mood-scale">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" class="mood-btn ' + (p.wellbeing.todayMood === n ? "is-active" : "") + '" data-action="set-mood" data-mood="' + n + '">' + n + '/5</button>'; }).join("") + '</div>' +
        '</section>' +
      '</div>'
    );
  }

  function renderPatientPulseira() {
    var p = Data.state.patient, w = p.wearable, c = p.cardiology, mrpa = computeValidatedMrpaStats(w.bpReadings);
    var syncLabels = { atualizada: "Atualizada", conectando: "Conectando...", sincronizando: "Sincronizando...", falhou: "Falhou", atrasada: "Dados atrasados", nao_conectada: "Não conectada" };
    var syncCls = w.syncState === "atualizada" ? "status-ok" : (w.syncState === "falhou" ? "status-alert" : "status-warn");
    return (
      renderQuickMobilePillStrip() +
      '<div class="page-header">' +
        '<div><h1 class="page-title">' + esc(w.deviceAdvertisedName || w.deviceName) + ' · Biometria e ECG</h1><p class="page-subtitle"><span class="status-cell ' + syncCls + '">' + esc(syncLabels[w.syncState] || "Atualizada") + '</span> Última confirmação: ' + esc(w.lastConfirmedSync || w.lastSync) + ' · Bateria ' + w.battery + '%</p></div>' +
        '<div class="header-controls"><button type="button" class="btn btn-primary btn-sm" data-action="connect-h59-ble">Conectar H59 (BLE)</button><button type="button" class="btn btn-secondary btn-sm" data-action="open-csv-import">Importar CSV</button><button type="button" class="btn btn-secondary btn-sm" data-action="open-add-bp">+ MRPA Manguito</button><button type="button" class="btn btn-subtle btn-sm" data-action="sync-wearable">Sync demo</button></div>' +
      '</div>' +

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
      '</div>'
    );
  }

  function renderPatientNutricao() {
    var s = Data.state, p = s.patient, n = p.nutrition, totals = Data.computeNutritionTotals(s);
    var preset = n.presets[s.ui.activeMealPresetId] || n.presets.salmon, scanTotals = Data.computePresetMacros(preset);
    var photoHtml = s.ui.customMealImage ? '<img src="' + s.ui.customMealImage + '" alt="Prato">' : (preset.image ? '<img src="' + preset.image + '" alt="' + esc(preset.title) + '" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'block\';"><div style="display:none;width:100%;height:100%;">' + Charts.renderFallbackMealSvg(preset.fallbackType) + '</div>' : Charts.renderFallbackMealSvg(preset.fallbackType));
    function sumBar(label, consumed, target, unit, barCls) {
      var pct = Math.min(100, Math.round((consumed / target) * 100)), rem = Math.round(target - consumed);
      return '<div><div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:3px;"><span style="font-weight:600;">' + label + '</span><span class="tabular"><strong>' + Math.round(consumed) + '</strong>/' + target + unit + ' (' + (rem > 0 ? '-' + rem : 'OK') + ')</span></div><div class="progress-track"><div class="progress-fill ' + (barCls || "") + '" style="width:' + pct + '%;"></div></div></div>';
    }
    return (
      renderQuickMobilePillStrip() +
      '<div class="page-header"><div><h1 class="page-title">Nutrição, Foto do Prato (IA) e Somatória do Dia</h1><p class="page-subtitle">Metas definidas pela Nutricionista Marina Costa · Tabela TACO/TBCA.</p></div></div>' +
      '<div class="cockpit-nutrition">' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Scanner de prato (IA)</h2><span class="section-meta">TACO / TBCA</span></div><div class="meal-photo-box">' + photoHtml + '</div><div class="meal-presets">' + Object.keys(n.presets).map(function (k) { return '<button type="button" class="preset-btn ' + (!s.ui.customMealImage && s.ui.activeMealPresetId === k ? "is-active" : "") + '" data-action="select-meal-preset" data-preset="' + k + '">' + esc(n.presets[k].label) + '</button>'; }).join("") + '</div><label class="upload-bar" style="cursor:pointer;"><span>Subir foto real</span><span class="btn btn-secondary btn-sm">Enviar</span><input type="file" accept="image/*" id="meal-photo-upload" style="display:none;"></label><div class="scroll-box" style="max-height:150px;margin-top:8px;">' +
          preset.items.map(function (item, idx) { return '<div class="ingredient-row"><div style="font-weight:600;font-size:13px;">' + esc(item.name) + '</div><div style="display:flex;align-items:center;gap:3px;"><input type="number" min="0" max="800" step="5" class="gram-input" data-action="edit-meal-grams" data-index="' + idx + '" value="' + item.grams + '"><span class="section-meta">g</span></div><div class="tabular" style="text-align:right;font-weight:600;font-size:13px;">' + Math.round((item.kcalPer100 * item.grams) / 100) + '</div></div>'; }).join("") +
        '</div><div class="divider"></div><div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:13px;"><span>Prato: <strong class="tabular text-gold">' + Math.round(scanTotals.kcal) + ' kcal</strong></span><span class="tabular delta-up"><strong>' + Math.round(scanTotals.protein) + ' g</strong> prot.</span></div><button type="button" class="btn btn-primary" style="width:100%;" data-action="confirm-meal">Registrar foto e somar no dia</button></section>' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Refeições hoje (' + n.mealsToday.length + ')</h2><span class="section-meta">Um a um</span></div><div class="list-stack scroll-box-tall">' +
          n.mealsToday.map(function (m) { var th = m.photo ? '<img src="' + m.photo + '" alt="Prato">' : Charts.renderFallbackMealSvg(m.fallbackType || "omelete"); return '<div class="list-row"><div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;"><div class="meal-thumb">' + th + '</div><div style="min-width:0;"><div style="font-weight:600;font-size:13px;">' + esc(m.title) + '</div><div class="section-meta">' + esc(m.time) + ' · C ' + Math.round(m.carbs) + 'g · G ' + Math.round(m.fat) + 'g</div></div></div><div class="tabular" style="text-align:right;flex-shrink:0;"><div style="font-weight:700;">' + Math.round(m.kcal) + '</div><div class="delta-up" style="font-size:12.5px;">' + Math.round(m.protein) + 'g P</div></div></div>'; }).join("") +
        '</div></section>' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Somatória consolidada do dia</h2></div><div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">' + Charts.renderMacroDonut(totals.protein, totals.carbs, totals.fat, totals.kcal) + '<div style="font-size:13px;display:flex;flex-direction:column;gap:4px;"><div><strong class="text-gold">Proteína:</strong> ' + Math.round(totals.protein) + '/' + n.targets.protein + 'g</div><div><strong style="color:var(--info);">Carbo:</strong> ' + Math.round(totals.carbs) + '/' + n.targets.carbs + 'g</div><div><strong style="color:var(--warn);">Gordura:</strong> ' + Math.round(totals.fat) + '/' + n.targets.fat + 'g</div><div><strong>Água:</strong> ' + p.hydration.currentMl + '/' + p.hydration.goalMl + ' ml</div></div></div><div style="display:flex;flex-direction:column;gap:10px;">' +
          sumBar("Calorias totais", totals.kcal, n.targets.kcal, " kcal", "") + sumBar("Proteína total", totals.protein, n.targets.protein, "g", "is-ok") + sumBar("Carboidratos", totals.carbs, n.targets.carbs, "g", "is-info") + sumBar("Gorduras", totals.fat, n.targets.fat, "g", "is-warn") + sumBar("Fibras", totals.fiber, n.targets.fiber, "g", "is-ok") + sumBar("Sódio", totals.sodium, n.targets.sodium, "mg", totals.sodium > n.targets.sodium ? "is-alert" : "is-info") +
        '</div></section>' +
      '</div>'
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
      '<div class="page-header">' +
        '<div><h1 class="page-title">Treinos, Programação Semanal e Cargas</h1><p class="page-subtitle">' + esc(w.planName) + ' · Teto Cardio <= ' + p.trainingHrMax + ' bpm · Fisio: ' + esc(p.physiotherapy.clearanceStatus) + '</p></div>' +
        '<div class="segmented" role="tablist" aria-label="Modo de visualização dos treinos">' +
          '<button type="button" class="segmented-btn ' + (viewMode === "dia" ? "is-active" : "") + '" data-action="set-workout-view" data-value="dia">Treino do dia</button>' +
          '<button type="button" class="segmented-btn ' + (viewMode === "semana" ? "is-active" : "") + '" data-action="set-workout-view" data-value="semana">Mapa completo da semana</button>' +
        '</div>' +
      '</div>' +
      weekBoardHtml +
      daySheetHtml
    );
  }

  function renderPatientCorpo() {
    var s = Data.state, p = s.patient, firstA = p.bodyAssessments[0], lastA = p.bodyAssessments[p.bodyAssessments.length - 1];
    var proj = Data.computeWeightGoalProjection(p), idx = Data.computeClinicalIndices(p), lostKg = (p.weightStartKg - p.weightCurrentKg).toFixed(1);
    var compChartHtml = s.ui.bodyCompView === "barras" ? Charts.renderBodyGroupedBars(p.bodyAssessments)
      : (s.ui.bodyCompView === "gordura" ? Charts.renderPremiumLineChart(p.bodyAssessments.map(function (a) { return { label: a.date.slice(0, 5), value: a.bodyFatPct, sub: "VAT " + a.vatCm2 + " cm²" }; }), { height: 200, unit: "%", color: "warn" })
        : '<div class="grid-3" style="gap:10px;padding:12px 0;"><div class="surface-tint"><div class="metric-label">DMO Total</div><div class="metric-value tabular text-gold">' + lastA.bmdTotal.toFixed(2) + ' g/cm²</div><div class="section-meta delta-up">T-Score +' + lastA.tScoreLumbar.toFixed(1) + '</div></div><div class="surface-tint"><div class="metric-label">ALM/h²</div><div class="metric-value tabular">' + lastA.almIndex.toFixed(1) + '</div><div class="section-meta delta-up">Reserva ótima</div></div><div class="surface-tint"><div class="metric-label">VAT / TMB</div><div class="metric-value tabular">' + lastA.vatCm2 + ' cm²</div><div class="section-meta">TMB ' + lastA.bmrKcal + ' kcal</div></div></div>');
    var compRows = [{ label: "Peso corporal", key: "weight", unit: "kg", good: "lower" }, { label: "% Gordura", key: "bodyFatPct", unit: "%", good: "lower" }, { label: "Massa muscular", key: "skeletalMuscleKg", unit: "kg", good: "higher" }, { label: "Massa gorda", key: "fatMassKg", unit: "kg", good: "lower" }, { label: "VAT Visceral", key: "vatCm2", unit: "cm²", good: "lower" }, { label: "DMO Óssea", key: "bmdTotal", unit: "g/cm²", good: "higher" }];
    var circRows = [{ label: "Cintura", key: "waistCm", unit: "cm", good: "lower" }, { label: "Abdômen", key: "abdomenCm", unit: "cm", good: "lower" }, { label: "Quadril", key: "hipCm", unit: "cm", good: "lower" }, { label: "Tórax", key: "chestCm", unit: "cm", good: "higher" }, { label: "Braço D", key: "armCm", unit: "cm", good: "higher" }, { label: "Coxa D", key: "thighCm", unit: "cm", good: "higher" }];
    var activeRows = s.ui.bodyTableTab === "circ" ? circRows : compRows;

    return (
      renderQuickMobilePillStrip() +
      '<div class="page-header"><div><h1 class="page-title">Corpo, Meta, RCE e Densitometria (DEXA)</h1><p class="page-subtitle">Idade biológica: ' + idx.bioAge + ' anos · IMC ' + idx.bmi + ' · Relação Cintura-Estatura (RCE): ' + idx.rce + ' (' + idx.rceStatus + ')</p></div><div class="header-controls"><button type="button" class="btn btn-primary btn-sm" data-action="open-dexa-modal">Subir DEXA (IA)</button><button type="button" class="btn btn-secondary btn-sm" data-action="open-manual-assessment">Avaliação manual</button><button type="button" class="btn btn-subtle btn-sm" data-action="open-edit-goal">Editar meta</button></div></div>' +
      '<div class="grid-4">' +
        '<div class="surface surface-tight"><div class="metric-label">Peso atual</div><div class="metric-value tabular">' + p.weightCurrentKg.toFixed(1) + ' kg</div><div class="section-meta delta-up">-' + lostKg + ' kg desde início</div></div>' +
        '<div class="surface surface-tight"><div class="metric-label">Distância da meta (' + p.weightGoalKg.toFixed(1) + ' kg)</div><div class="metric-value tabular text-gold">' + (proj.remainingKg > 0 ? "Faltam " + proj.remainingKg.toFixed(1) + " kg" : "Atingida") + '</div><div class="section-meta">' + proj.progressPct + '% concluído</div></div>' +
        '<div class="surface surface-tight"><div class="metric-label">Previsão até a meta</div><div class="metric-value tabular">' + esc(proj.etaDateLabel) + '</div><div class="section-meta">' + esc(proj.etaText) + ' · ' + esc(proj.monthlyRateLabel) + '</div></div>' +
        '<div class="surface surface-tight"><div class="metric-label">Músculo / RCE</div><div class="metric-value tabular">' + lastA.skeletalMuscleKg.toFixed(1) + ' kg · ' + idx.rce + '</div><div class="section-meta delta-up">+' + (lastA.skeletalMuscleKg - firstA.skeletalMuscleKg).toFixed(1) + ' kg · ' + idx.rceStatus + '</div></div>' +
      '</div>' +
      '<div class="grid-2">' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Jornada até a meta (' + p.weightGoalKg.toFixed(1) + ' kg)</h2><button type="button" class="btn btn-subtle btn-sm" data-action="open-add-weight">+ Peso</button></div>' + Charts.renderWeightGoalChart(p.weightHistory, p.weightGoalKg, proj) + '<div class="goal-meter"><div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:5px;"><span>Início ' + p.weightStartKg.toFixed(1) + ' kg</span><strong class="text-gold">' + proj.progressPct + '% · Faltam ' + proj.remainingKg.toFixed(1) + ' kg</strong><span>Meta ' + p.weightGoalKg.toFixed(1) + ' kg</span></div><div class="progress-track"><div class="progress-fill is-ok" style="width:' + proj.progressPct + '%;"></div></div></div></section>' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Composição corporal e DEXA</h2><div class="segmented"><button type="button" class="segmented-btn ' + (s.ui.bodyCompView === "barras" ? "is-active" : "") + '" data-action="set-body-view" data-value="barras">Músculo/Gord.</button><button type="button" class="segmented-btn ' + (s.ui.bodyCompView === "gordura" ? "is-active" : "") + '" data-action="set-body-view" data-value="gordura">% Gord.</button><button type="button" class="segmented-btn ' + (s.ui.bodyCompView === "dexa" ? "is-active" : "") + '" data-action="set-body-view" data-value="dexa">DEXA</button></div></div>' + compChartHtml + '</section>' +
      '</div>' +
      '<section class="surface"><div class="section-head"><h2 class="section-title">Histórico das avaliações (' + p.bodyAssessments.length + ')</h2><div class="segmented"><button type="button" class="segmented-btn ' + (s.ui.bodyTableTab === "comp" ? "is-active" : "") + '" data-action="set-body-table" data-value="comp">Composição e DEXA</button><button type="button" class="segmented-btn ' + (s.ui.bodyTableTab === "circ" ? "is-active" : "") + '" data-action="set-body-table" data-value="circ">Circunferências</button></div></div>' +
        '<div class="desktop-table-only table-wrap"><table class="data-table"><thead><tr><th>Métrica</th>' + p.bodyAssessments.map(function (a) { return '<th>' + esc(a.date) + '</th>'; }).join("") + '<th>Variação</th></tr></thead><tbody>' + activeRows.map(function (row) { var diff = lastA[row.key] - firstA[row.key], sign = diff > 0 ? "+" : "", isGood = (row.good === "lower" && diff <= 0) || (row.good === "higher" && diff >= 0); return '<tr><td style="font-weight:600;">' + row.label + '</td>' + p.bodyAssessments.map(function (a) { return '<td>' + a[row.key] + ' ' + row.unit + '</td>'; }).join("") + '<td class="' + (isGood ? "delta-up" : "delta-warn") + '">' + sign + diff.toFixed(1) + ' ' + row.unit + '</td></tr>'; }).join("") + '</tbody></table></div>' +
        '<div class="mobile-cards-only">' + activeRows.map(function (row) { var diff = lastA[row.key] - firstA[row.key], sign = diff > 0 ? "+" : "", isGood = (row.good === "lower" && diff <= 0) || (row.good === "higher" && diff >= 0); return '<div class="mobile-bio-card"><div style="display:flex;justify-content:space-between;"><span style="font-weight:600;">' + row.label + '</span><strong class="tabular">' + lastA[row.key] + ' ' + row.unit + '</strong></div><div style="display:flex;justify-content:space-between;font-size:12.5px;margin-top:3px;"><span class="section-meta">Início: ' + firstA[row.key] + ' ' + row.unit + '</span><span class="' + (isGood ? "delta-up" : "delta-warn") + '">' + sign + diff.toFixed(1) + ' ' + row.unit + '</span></div></div>'; }).join("") + '</div>' +
      '</section>'
    );
  }

  function renderPatientExames() {
    var s = Data.state, p = s.patient, idx = Data.computeClinicalIndices(p);
    var list = p.labs.biomarkers.filter(function (b) { var ev = Data.evaluateBiomarker(b); return s.ui.labFilter === "fora" ? !ev.inDoctorRange : (s.ui.labFilter === "melhorou" ? ev.trend === "Melhorou" : true); });
    var selected = p.labs.biomarkers.find(function (b) { return b.id === s.ui.selectedBiomarkerId; }) || p.labs.biomarkers[0], selEval = Data.evaluateBiomarker(selected), selSign = selEval.delta > 0 ? "+" : "";

    return (
      renderQuickMobilePillStrip() +
      '<div class="page-header"><div><h1 class="page-title">Exames Laboratoriais e Índices Metabólicos</h1><p class="page-subtitle">HOMA-IR: <strong class="delta-up">' + idx.homaIr + ' (' + idx.homaStatus + ')</strong> · Relação TG/HDL: <strong class="delta-up">' + idx.tgHdl + ' (' + idx.tgHdlStatus + ')</strong></p></div><div class="header-controls"><div class="segmented"><button type="button" class="segmented-btn ' + (s.ui.labFilter === "todos" ? "is-active" : "") + '" data-action="set-lab-filter" data-value="todos">Todos</button><button type="button" class="segmented-btn ' + (s.ui.labFilter === "fora" ? "is-active" : "") + '" data-action="set-lab-filter" data-value="fora">Fora alvo</button><button type="button" class="segmented-btn ' + (s.ui.labFilter === "melhorou" ? "is-active" : "") + '" data-action="set-lab-filter" data-value="melhorou">Melhoraram</button></div><button type="button" class="btn btn-primary btn-sm" data-action="simulate-ocr-exam">' + (p.labs.hasSimulatedNewExam ? "Jan/27 importado" : "Simular OCR exame") + '</button></div></div>' +
      '<div class="cockpit-split-eq">' +
        '<section class="surface"><div class="desktop-table-only scroll-box-tall"><table class="data-table"><thead><tr><th>Biomarcador</th><th>Ant.</th><th>Atual</th><th>Alvo Médico</th><th>Status</th></tr></thead><tbody>' +
          list.map(function (m) { var ev = Data.evaluateBiomarker(m); return '<tr class="is-selectable ' + (m.id === selected.id ? "is-selected" : "") + '" data-action="select-biomarker" data-id="' + m.id + '"><td style="font-weight:600;">' + esc(m.name) + '</td><td class="section-meta">' + ev.previous.value + '</td><td style="font-weight:700;">' + ev.current.value + ' ' + esc(m.unit) + '</td><td class="text-gold">' + esc(Data.formatRange(m.doctorMin, m.doctorMax, m.unit)) + '</td><td><span class="status-cell status-' + ev.statusCode + '">' + esc(ev.statusLabel) + '</span></td></tr>'; }).join("") +
        '</tbody></table></div><div class="mobile-cards-only">' +
          list.map(function (m) { var ev = Data.evaluateBiomarker(m); return '<div class="mobile-bio-card ' + (m.id === selected.id ? "is-selected" : "") + '" data-action="select-biomarker" data-id="' + m.id + '"><div style="display:flex;justify-content:space-between;gap:8px;"><strong>' + esc(m.name) + '</strong><span class="status-cell status-' + ev.statusCode + '">' + esc(ev.statusLabel) + '</span></div><div style="display:flex;justify-content:space-between;margin-top:4px;"><strong class="tabular text-gold">' + ev.current.value + ' ' + esc(m.unit) + '</strong><span class="section-meta">Alvo: ' + esc(Data.formatRange(m.doctorMin, m.doctorMax, m.unit)) + '</span></div></div>'; }).join("") +
        '</div></section>' +
        '<section class="surface"><div class="section-head"><div><h2 class="section-title">' + esc(selected.name) + '</h2><div class="section-meta">' + esc(selEval.trend) + ' (' + selSign + selEval.pct.toFixed(0) + '% vs. ' + esc(selEval.previous.date) + ') · Alvo clínico definido por ' + esc(selected.doctorOwner) + ' (somente leitura)</div></div><span class="status-cell status-' + selEval.statusCode + '">' + esc(selEval.statusLabel) + '</span></div>' + Charts.renderRangeGauge(selected) + Charts.renderLabPremiumChart(selected) +
          '<div class="grid-3" style="gap:8px;margin-top:10px;"><div class="surface-tint"><div class="metric-label">HOMA-IR</div><div class="metric-value tabular delta-up" style="font-size:1.1rem;">' + idx.homaIr + '</div></div><div class="surface-tint"><div class="metric-label">TG / HDL</div><div class="metric-value tabular delta-up" style="font-size:1.1rem;">' + idx.tgHdl + '</div></div><div class="surface-tint"><div class="metric-label">Padrão Lab</div><div class="metric-value tabular" style="font-size:1rem;">' + esc(Data.formatRange(selected.labMin, selected.labMax, "")) + '</div></div></div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:10px;flex-wrap:wrap;"><span class="section-meta">Apenas seu médico altera alvos clínicos.</span><button type="button" class="btn btn-subtle btn-sm" data-action="request-target-review" data-id="' + selected.id + '">Solicitar revisão ao médico</button></div></section>' +
      '</div>'
    );
  }

  function renderPatientRemedios() {
    var p = Data.state.patient, meds = p.medsAndSupps.filter(function (m) { return m.kind === "medicamento"; }), supps = p.medsAndSupps.filter(function (m) { return m.kind === "suplemento"; });
    function rList(items) { return items.map(function (m) { var low = m.stockLeft <= 7; return '<div class="list-row"><label class="check-row"><input type="checkbox" class="check-box" data-action="toggle-med" data-id="' + m.id + '" ' + (m.taken ? "checked" : "") + '><div><div class="' + (m.taken ? "is-done-text" : "") + '" style="font-weight:600;">' + esc(m.name) + '</div><div class="section-meta">' + esc(m.schedule) + ' · ' + m.adherence30d + '% (30d)</div></div></label><span class="status-cell ' + (low ? "status-warn" : "status-ok") + '">' + m.stockLeft + ' ' + esc(m.unit) + '</span></div>'; }).join(""); }
    return renderQuickMobilePillStrip() + '<div class="page-header"><div><h1 class="page-title">Medicamentos, Suplementos e Adesão</h1></div><button type="button" class="btn btn-primary btn-sm" data-action="open-add-med">Adicionar item</button></div><div class="cockpit-3"><section class="surface"><div class="section-head"><h2 class="section-title">Medicamentos</h2></div><div class="list-stack">' + rList(meds) + '</div></section><section class="surface"><div class="section-head"><h2 class="section-title">Suplementos</h2></div><div class="list-stack">' + rList(supps) + '</div></section><section class="surface"><div class="section-head"><h2 class="section-title">Efeitos colaterais</h2></div><div class="list-stack" style="margin-bottom:10px;">' + p.sideEffects.map(function (se) { return '<div class="list-row"><div><strong>' + esc(se.date) + '</strong> · ' + esc(se.note) + '</div></div>'; }).join("") + '</div><form id="side-effect-form" style="display:flex;flex-direction:column;gap:8px;"><input type="text" id="side-effect-input" class="input" placeholder="Registrar sintoma..."><button type="submit" class="btn btn-secondary btn-sm">Registrar</button></form></section></div>';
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
            ? "Fale com seus especialistas anexando automaticamente HRV, sono, treinos e exames — ou acione a triagem de sinais de alarme e 192 imediatamente."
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
    return renderQuickMobilePillStrip() + '<div class="page-header"><div><h1 class="page-title">Médico, Equipe, Bem-Estar e Privacidade (LGPD)</h1></div><button type="button" class="btn btn-secondary btn-sm" data-action="simulate-doc-upload">Simular laudo</button></div>' + supportHubHtml + '<div class="cockpit-3"><section class="surface"><div class="section-head"><h2 class="section-title">Check-in diário</h2></div><div style="display:flex;flex-direction:column;gap:8px;"><div><div class="field-label" style="margin-bottom:4px;">Humor (' + wb.todayMood + '/5)</div><div class="mood-scale">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" class="mood-btn ' + (wb.todayMood === n ? "is-active" : "") + '" data-action="set-mood" data-mood="' + n + '">' + n + '</button>'; }).join("") + '</div></div><div><div class="field-label" style="margin-bottom:4px;">Energia (' + wb.todayEnergy + '/5)</div><div class="mood-scale">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" class="mood-btn ' + (wb.todayEnergy === n ? "is-active" : "") + '" data-action="set-energy" data-energy="' + n + '">' + n + '</button>'; }).join("") + '</div></div><div><div class="field-label" style="margin-bottom:4px;">Estresse (' + wb.todayStress + '/5)</div><div class="mood-scale">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" class="mood-btn ' + (wb.todayStress === n ? "is-active" : "") + '" data-action="set-stress" data-stress="' + n + '">' + n + '</button>'; }).join("") + '</div></div></div></section><section class="surface"><div class="section-head"><h2 class="section-title">Humor (7 dias)</h2></div>' + Charts.renderPremiumLineChart(wb.history.map(function (d) { return { label: d.label, value: d.mood }; }), { height: 155, unit: "/5", targetMin: 3.5, targetMax: 5, targetLabel: "Positivo" }) + '</section><section class="surface"><div class="section-head"><h2 class="section-title">Documentos IA</h2></div><div class="list-stack scroll-box" style="max-height:190px;">' + wb.documents.map(function (doc) { return '<div class="list-row" style="align-items:flex-start;"><div><div style="font-weight:700;font-size:13px;">' + esc(doc.title) + '</div><div class="section-meta">' + esc(doc.aiSummary) + '</div></div></div>'; }).join("") + '</div></section></div>' + cgHtml + '<section class="surface"><div class="section-head"><h2 class="section-title">Minha Equipe de Saúde e Privacidade (LGPD)</h2></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Profissional</th><th>Exames</th><th>Pulseira</th><th>Nutrição</th><th>Treinos</th><th>Humor</th></tr></thead><tbody>' + p.careTeam.map(function (ct) { function sw(sc) { return '<label class="switch"><input type="checkbox" data-action="toggle-scope" data-ct="' + ct.id + '" data-scope="' + sc + '" ' + (ct.scopes[sc] ? "checked" : "") + '><span class="switch-slider"></span></label>'; } return '<tr><td><strong>' + esc(ct.name) + '</strong> <span class="section-meta">· ' + esc(ct.role) + '</span></td><td>' + sw("exames") + '</td><td>' + sw("wearables") + '</td><td>' + sw("nutricao") + '</td><td>' + sw("treinos") + '</td><td>' + sw("humor") + '</td></tr>'; }).join("") + '</tbody></table></div></section>';
  }

  /* ==================== PROFESSIONAL PAGES (SPECIALTY-DRIVEN RBAC) ==================== */

  function renderProMesa() {
    var s = Data.state, spec = s.ui.proSpecialty, sp = s.specialties[spec], rbac = Data.SPECIALTY_RBAC[spec];
    var prioritized = s.portfolio.slice().sort(function (a, b) { return portfolioStatusMeta(a.status).rank - portfolioStatusMeta(b.status).rank; });
    return (
      '<div class="page-header">' +
        '<div><h1 class="page-title">Mesa de Controle · ' + esc(sp.label) + '</h1><p class="page-subtitle">' + esc(sp.doctorName) + ' · ' + esc(rbac.focusSummary) + '</p></div>' +
        '<div class="header-controls"><button type="button" class="btn btn-secondary btn-sm" data-action="open-specialty-cta">' + esc(rbac.ctaLabel) + '</button><button type="button" class="btn btn-primary btn-sm" data-action="open-invite-patient">Convidar paciente</button></div>' +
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
      '</div>'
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

    if (spec === "cardiologista") {
      var privNotes = p.clinicianPrivateNotes || [];
      var checkins = p.comoEstouLogs || [];
      return '<div class="split-main">' +
        '<section class="ai-block"><div class="section-head"><div><h2 class="section-title">Briefing Cardiológico IA</h2><div class="section-meta">' + (p.aiBriefingValidatedAt ? "Validado: " + p.aiBriefingValidatedAt : "Zero-PII · Revisão médica obrigatória") + '</div></div><button type="button" class="btn btn-primary btn-sm" data-action="validate-briefing">' + (p.aiBriefingValidatedAt ? "Validado" : "Validar (CFM)") + '</button></div>' +
          '<div class="grid-2" style="gap:8px;">' +
            '<div class="surface-tint"><strong>Ritmo e ECG:</strong> ' + esc(p.cardiology.rhythmStatus) + ', ' + p.cardiology.afibEpisodes30d + ' episódios de FA (30d), QTc ' + p.cardiology.qtcMs + ' ms, FC repouso ' + p.wearable.restingHr + ' bpm.</div>' +
            '<div class="surface-tint"><strong>MRPA e Capacidade:</strong> Média 122x78 mmHg (' + computeValidatedMrpaStats(p.wearable.bpReadings).pct + '% no alvo, n=' + computeValidatedMrpaStats(p.wearable.bpReadings).count + '). VO2 max ' + p.wearable.vo2max + '.</div>' +
            '<div class="surface-tint"><strong>Lipídeos e Inflamação:</strong> LDL 92 (-28%) e ApoB 78 seguem acima do seu alvo (&lt; 70). PCR-us 0,8 e TG/HDL ' + idx.tgHdl + ' (ótimo).</div>' +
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
      return '<div class="split-main">' +
        '<section class="ai-block"><div class="section-head"><div><h2 class="section-title">Briefing Endocrinológico e GLP-1</h2><div class="section-meta">HOMA-IR ' + idx.homaIr + ' · Idade biológica ' + idx.bioAge + ' anos</div></div><button type="button" class="btn btn-primary btn-sm" data-action="validate-briefing">' + (p.aiBriefingValidatedAt ? "Validado" : "Validar (CFM)") + '</button></div>' +
          '<div class="grid-2" style="gap:8px;">' +
            '<div class="surface-tint"><strong>Controle Glicêmico:</strong> Glicemia 84 mg/dL, HbA1c 5,3% e HOMA-IR ' + idx.homaIr + ' (' + idx.homaStatus + ').</div>' +
            '<div class="surface-tint"><strong>Proteção Muscular em GLP-1:</strong> Perdeu 6,8 kg mantendo +1,7 kg de massa muscular esquelética no DEXA (ALM/h² 8,6).</div>' +
            '<div class="surface-tint"><strong>Painel Hormonal:</strong> Testosterona 585 ng/dL, TSH 2,1 mUI/L, Vit D 52 ng/mL, Ferritina 142 (todos no alvo).</div>' +
            '<div class="surface-tint"><strong>Aderência Proteica:</strong> Hoje ' + Math.round(totals.protein) + ' / ' + p.nutrition.targets.protein + ' g · Meta peso em ' + esc(proj.etaDateLabel) + '.</div>' +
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
      return '<div class="split-main">' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Liberação Articular e Restrições de Carga</h2><span class="status-cell ' + (p.workouts.painEva >= 5 ? "status-alert" : "status-ok") + '">EVA ' + p.workouts.painEva + '/10</span></div>' +
          '<form id="fisio-clearance-form" style="display:flex;flex-direction:column;gap:8px;">' +
            '<div class="field-group"><label class="field-label">Status de liberação (visível ao Personal e Paciente)</label><input type="text" name="status" class="input" value="' + esc(p.physiotherapy.clearanceStatus) + '" required></div>' +
            '<div class="field-group"><label class="field-label">Orientações e restrições biomecânicas</label><textarea name="restriction" class="textarea" rows="3">' + esc(p.physiotherapy.loadRestriction) + '</textarea></div>' +
            '<button type="submit" class="btn btn-primary">Publicar liberação para Personal e Paciente</button>' +
          '</form></section>' +
        '<section class="surface"><div class="section-head"><h2 class="section-title">Resumo Funcional Rápido</h2></div><div class="list-stack">' + p.physiotherapy.functionalTests.map(function (ft) { return '<div class="list-row"><div><strong>' + esc(ft.name) + '</strong></div><div><strong class="text-gold">' + esc(ft.value) + '</strong> <span class="status-cell status-ok">' + esc(ft.status) + '</span></div></div>'; }).join("") + '</div></section>' +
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
    var s = Data.state, p = s.patient, spec = s.ui.proSpecialty, rbac = Data.SPECIALTY_RBAC[spec];
    var selectedPt = s.portfolio.find(function (x) { return x.id === s.ui.proSelectedPatientId; }) || s.portfolio[0];
    var isLive = selectedPt.isLiveSynced, totals = Data.computeNutritionTotals(s), proj = Data.computeWeightGoalProjection(p);

    // Guarantee current tab belongs to specialty's allowedTabs
    var validTab = rbac.allowedTabs.some(function (t) { return t.id === s.ui.proRecordTab; });
    var tab = validTab ? s.ui.proRecordTab : rbac.allowedTabs[0].id;
    s.ui.proRecordTab = tab;

    var tabsHtml = rbac.allowedTabs.map(function (t) {
      return '<button type="button" class="subtab ' + (tab === t.id ? "is-active" : "") + '" data-action="set-record-tab" data-tab="' + t.id + '">' + t.label + '</button>';
    }).join("");

    var bodyHtml = "";
    if (!isLive) {
      bodyHtml = '<section class="surface"><h2 class="section-title">' + esc(selectedPt.name) + '</h2><p class="section-meta" style="margin:6px 0 12px;">' + esc(selectedPt.triageReason) + '</p><button type="button" class="btn btn-primary btn-sm" data-action="open-patient-record" data-id="pac-carlos">Abrir prontuário sincronizado (Carlos Eduardo)</button></section>';
    } else if (tab === "visao360") {
      bodyHtml = renderSpecialtyVisao360(spec);
    } else if (tab === "cardio_ecg") {
      bodyHtml = '<div class="grid-2"><section class="surface"><div class="section-head"><h2 class="section-title">ECG Derivação I e Monitor de Arritmia</h2><span class="status-cell status-ok">' + p.cardiology.afibEpisodes30d + ' FA (30d)</span></div>' + Charts.renderEcgStrip(p.wearable.restingHr, { hrv: p.wearable.hrvMs }) + '<div class="divider"></div><form id="hr-cap-form" style="display:flex;gap:8px;align-items:flex-end;"><div class="field-group"><label class="field-label">Prescrever FC máx. segura em treino (bpm)</label><input type="number" id="hr-cap-input" class="input tabular" min="100" max="200" value="' + p.trainingHrMax + '" style="width:140px;"></div><button type="submit" class="btn btn-primary btn-sm">Salvar limite</button></form></section><section class="surface"><div class="section-head"><h2 class="section-title">MRPA Validado (TIR ' + p.cardiology.tirMrpaPct + '%) e Zonas FC</h2></div>' + Charts.renderHrZonesBar(p.wearable.hrZones) + '<div class="divider"></div><div class="list-stack">' + p.wearable.bpReadings.map(function (r) { var est = r.validationStatus === "estimated"; return '<div class="list-row"><div><strong>' + r.sys + 'x' + r.dia + ' mmHg</strong> <span class="section-meta">· ' + esc(r.source) + '</span></div><span class="status-cell ' + (est ? "status-warn" : "status-ok") + '">' + (est ? "Estimativa" : "Validado") + '</span></div>'; }).join("") + '</div></section></div>';
    } else if (tab === "exames") {
      var allowedLabs = p.labs.biomarkers.filter(function (m) { return rbac.allowedBiomarkers.indexOf(m.id) !== -1; });
      var labsTable = '<div class="scroll-box-md desktop-table-only"><table class="data-table"><thead><tr><th>Biomarcador</th><th>Ant.</th><th>Atual</th><th>Lab</th><th>Alvo Médico</th><th>Status</th>' + (rbac.canEditLabTargets ? '<th></th>' : '') + '</tr></thead><tbody>' +
        allowedLabs.map(function (m) { var ev = Data.evaluateBiomarker(m); return '<tr><td style="font-weight:600;">' + esc(m.name) + '</td><td>' + ev.previous.value + '</td><td style="font-weight:700;">' + ev.current.value + ' ' + esc(m.unit) + '</td><td class="section-meta">' + esc(Data.formatRange(m.labMin, m.labMax, m.unit)) + '</td><td class="text-gold">' + esc(Data.formatRange(m.doctorMin, m.doctorMax, m.unit)) + '</td><td><span class="status-cell status-' + ev.statusCode + '">' + esc(ev.statusLabel) + '</span></td>' + (rbac.canEditLabTargets ? '<td><button type="button" class="btn btn-secondary btn-sm" data-action="open-edit-target" data-id="' + m.id + '">Editar alvo</button></td>' : '') + '</tr>'; }).join("") +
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

    return '<div class="page-header"><div><h1 class="page-title">' + esc(selectedPt.name) + ' · Visão ' + esc(s.specialties[spec].label) + '</h1><p class="page-subtitle">' + selectedPt.age + ' anos · ' + esc(selectedPt.program) + ' · ' + (selectedPt.status === "sem_dados" ? "Sem dados recentes" : "Prontidão " + selectedPt.readiness + "/100") + '</p></div><div class="header-controls"><button type="button" class="btn btn-secondary btn-sm" data-action="open-monthly-report">Resumo do Mês (PDF)</button><select class="select select-compact" id="record-patient-select">' + s.portfolio.map(function (pt) { return '<option value="' + pt.id + '" ' + (pt.id === selectedPt.id ? "selected" : "") + '>' + esc(pt.name) + '</option>'; }).join("") + '</select></div></div>' +
      '<div class="scope-shield"><span><strong>LGPD · Perfil ' + esc(s.specialties[spec].label) + ':</strong> Ocultos automaticamente: ' + esc(rbac.hiddenByLgpd.join(" · ")) + '</span><span class="text-gold">Acesso Auditado</span></div>' +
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
    return '<div class="page-header"><div><h1 class="page-title">Protocolos e Padrões da Clínica</h1></div></div><div class="grid-3">' + s.protocols.map(function (pr) { return '<section class="surface" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;"><div><h2 class="section-title">' + esc(pr.name) + '</h2><p class="section-meta" style="margin-top:4px;">' + esc(pr.description) + '</p><div class="divider"></div><div class="list-stack">' + Object.keys(pr.targets).map(function (k) { var mk = s.patient.labs.biomarkers.find(function (b) { return b.id === k; }); var t = pr.targets[k]; return '<div class="list-row" style="padding:5px 0;"><span>' + esc(mk ? mk.name : k) + '</span><strong class="tabular text-gold">' + esc(Data.formatRange(t.min, t.max, mk ? mk.unit : "")) + '</strong></div>'; }).join("") + '</div></div><button type="button" class="btn btn-primary btn-sm" data-action="apply-protocol" data-id="' + pr.id + '">Aplicar a Carlos Eduardo</button></section>'; }).join("") + '</div>';
  }

  function renderProClinica() {
    var c = Data.state.clinic;
    var palette = [
      { label: "Ouro Champagne", accent: "#E8CF96", hover: "#F5E2B4", soft: "rgba(232, 207, 150, 0.14)" },
      { label: "Platina Prata", accent: "#94A3B8", hover: "#CBD5E1", soft: "rgba(148, 163, 184, 0.16)" },
      { label: "Esmeralda Real", accent: "#22A978", hover: "#3AD195", soft: "rgba(58, 209, 149, 0.15)" },
      { label: "Cobre Executivo", accent: "#C97A55", hover: "#DE9572", soft: "rgba(201, 122, 85, 0.15)" }
    ];
    return '<div class="page-header"><div><h1 class="page-title">Clínica, White-Label e Pulseiras H59</h1></div></div><div class="grid-4"><div class="surface surface-tight"><div class="metric-label">Plano</div><div class="metric-value text-gold">White-Label</div><div class="section-meta">R$ 1.290/mês</div></div><div class="surface surface-tight"><div class="metric-label">Pacientes</div><div class="metric-value tabular">' + c.seatsUsed + '/' + c.seatsLimit + '</div><div class="section-meta">27% capacidade</div></div><div class="surface surface-tight"><div class="metric-label">Pulseiras H59</div><div class="metric-value tabular">' + c.h59Allocated + ' ativas</div><div class="section-meta">' + c.h59Stock + ' estoque</div></div><div class="surface surface-tight"><div class="metric-label">Receita programas</div><div class="metric-value tabular delta-up">R$ ' + c.monthlyProgramRevenue.toLocaleString("pt-BR") + '</div><div class="section-meta">ROI 37x</div></div></div><section class="surface"><div class="section-head"><h2 class="section-title">Co-branding Claro e Escuro</h2></div><div class="grid-2"><div class="field-group"><label class="field-label">Nome no topo</label><div style="display:flex;gap:8px;"><input type="text" id="wl-name-input" class="input" style="flex:1;" value="' + esc(c.name) + '"><button type="button" class="btn btn-primary btn-sm" data-action="save-wl-name">Aplicar</button></div></div><div class="field-group"><span class="field-label">Acento metálico</span><div class="swatch-row">' + palette.map(function (sw) { return '<button type="button" class="swatch-btn ' + (c.accent === sw.accent ? "is-active" : "") + '" style="background:' + sw.accent + ';" title="' + sw.label + '" data-action="set-wl-color" data-accent="' + sw.accent + '" data-hover="' + sw.hover + '" data-soft="' + sw.soft + '"></button>'; }).join("") + '</div></div></div></section>';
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

  function renderLandingPhoneScreen(pageId) {
    var mapP = {
      hoje: renderPatientHoje,
      pulseira: renderPatientPulseira,
      nutricao: renderPatientNutricao,
      treinos: renderPatientTreinos,
      corpo: renderPatientCorpo,
      exames: renderPatientExames,
      remedios: renderPatientRemedios,
      bemestar: renderPatientBemEstar
    };
    return (mapP[pageId] || renderPatientHoje)();
  }

  function renderMain() {
    var s = Data.state;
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
    if (identityEl) {
      if (route === "patient") {
        identityEl.innerHTML = '<strong>Área do Paciente</strong> · ' + esc(s.auth.displayName || s.patient.name);
      } else {
        var spAuth = s.specialties[s.ui.proSpecialty];
        identityEl.innerHTML = '<strong>Painel Saúde</strong> · ' + esc(spAuth.doctorName) + ' · ' + esc(spAuth.doctorReg);
      }
    }

    renderTopbarActions();
    renderSidebarAndMobileNav();

    var main = document.getElementById("main-content"), html = "";
    if (route === "patient") {
      var mapP = { hoje: renderPatientHoje, pulseira: renderPatientPulseira, nutricao: renderPatientNutricao, treinos: renderPatientTreinos, corpo: renderPatientCorpo, exames: renderPatientExames, remedios: renderPatientRemedios, bemestar: renderPatientBemEstar };
      var innerHtml = (mapP[s.ui.patientPage] || renderPatientHoje)();
      if (s.ui.mobileSim) {
        var curNav = PATIENT_NAV.find(function (n) { return n.id === s.ui.patientPage; }) || PATIENT_NAV[0];
        html = '<div class="phone-chassis"><div class="phone-statusbar"><span>09:41</span><div class="phone-island"></div><span>5G · ' + s.patient.wearable.battery + '%</span></div><div class="phone-app-header"><div style="font-family:var(--font-display);font-weight:800;font-size:14px;color:var(--accent);">' + esc(s.clinic.name) + '</div><div style="display:flex;align-items:center;gap:8px;"><span class="section-meta">' + esc(curNav.shortLabel) + '</span><span class="avatar-circle" style="width:26px;height:26px;font-size:11px;">' + esc(s.patient.initials) + '</span></div></div><div class="phone-scroll-body" id="phone-scroll-body">' + innerHtml + '</div><div class="phone-tabbar">' + renderPatientTabBarHtml() + '</div><div class="mobile-sheet-root" id="phone-sheet-root" aria-hidden="true"></div></div>' +
          '<aside class="phone-companion"><div class="surface surface-tight"><h2 class="section-title">App do Paciente · Mobile</h2><p class="section-meta" style="margin-top:4px;">Navegue pelas 8 telas do paciente no celular ou alterne o tema no topo:</p><div class="nav-list" style="margin-top:8px;">' + PATIENT_NAV.map(function (n) { return '<button type="button" class="nav-item ' + (s.ui.patientPage === n.id ? "is-active" : "") + '" data-patient-page="' + n.id + '" style="padding:6px 9px;"><span class="nav-item-left">' + ICONS[n.icon] + '<span>' + esc(n.label) + '</span></span></button>'; }).join("") + '</div><div class="divider"></div><button type="button" class="btn btn-secondary btn-sm" style="width:100%;" data-action="logout">Trocar conta / Sair</button></div></aside>';
      } else { html = innerHtml; }
    } else {
      var mapPro = { mesa: renderProMesa, pacientes: renderProPacientes, prontuario: renderProProntuario, alertas: renderProAlertas, protocolos: renderProProtocolos, clinica: renderProClinica };
      var innerPro = (mapPro[s.ui.proPage] || renderProMesa)();
      if (s.ui.mobileSim) {
        var spCur = s.specialties[s.ui.proSpecialty];
        var curProNav = PRO_NAV.find(function (n) { return n.id === s.ui.proPage; }) || PRO_NAV[0];
        var proInit = spCur.doctorName.replace("Dr. ", "").replace("Dra. ", "").split(" ").map(function (w) { return w[0]; }).slice(0, 2).join("");
        html = '<div class="phone-chassis"><div class="phone-statusbar"><span>09:41</span><div class="phone-island"></div><span>5G · MFA</span></div><div class="phone-app-header"><div style="font-family:var(--font-display);font-weight:800;font-size:14px;color:var(--accent);">Painel Saúde</div><div style="display:flex;align-items:center;gap:8px;"><span class="section-meta">' + esc(curProNav.shortLabel) + '</span><span class="avatar-circle" style="width:26px;height:26px;font-size:11px;">' + esc(proInit) + '</span></div></div><div class="phone-scroll-body" id="phone-scroll-body">' + innerPro + '</div><div class="phone-tabbar">' + renderProTabBarHtml() + '</div><div class="mobile-sheet-root" id="phone-sheet-root" aria-hidden="true"></div></div>' +
          '<aside class="phone-companion"><div class="surface surface-tight"><h2 class="section-title">Painel Saúde · Mobile</h2><p class="section-meta" style="margin-top:4px;">Perfil ativo: <strong>' + esc(spCur.label) + '</strong> (' + esc(spCur.doctorReg) + ')</p><div class="nav-list" style="margin-top:8px;">' + PRO_NAV.map(function (n) { return '<button type="button" class="nav-item ' + (s.ui.proPage === n.id ? "is-active" : "") + '" data-pro-page="' + n.id + '" style="padding:6px 9px;"><span class="nav-item-left">' + ICONS[n.icon] + '<span>' + esc(n.label) + '</span></span></button>'; }).join("") + '</div><div class="divider"></div><button type="button" class="btn btn-secondary btn-sm" style="width:100%;" data-action="logout">Trocar conta / Sair</button></div></aside>';
      } else { html = innerPro; }
    }
    main.innerHTML = html;
    if (Charts && Charts.mountLiveEcgCanvases) Charts.mountLiveEcgCanvases();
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
    else if (action === "confirm-meal") { var preset = s.patient.nutrition.presets[s.ui.activeMealPresetId] || s.patient.nutrition.presets.salmon; var mTot = Data.computePresetMacros(preset); s.patient.nutrition.mealsToday.unshift({ id: "meal-" + Date.now(), time: "Agora", title: s.ui.customMealName || preset.title, kcal: Math.round(mTot.kcal), protein: Math.round(mTot.protein), carbs: Math.round(mTot.carbs), fat: Math.round(mTot.fat), fiber: Math.round(mTot.fiber), sodium: Math.round(mTot.sodium), source: "Foto IA + TACO", photo: s.ui.customMealImage || preset.image || null, fallbackType: preset.fallbackType || "omelete" }); Data.save(); renderMain(); showToast("Refeição com foto somada!"); }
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
    else if (action === "simulate-ocr-exam") { if (s.patient.labs.hasSimulatedNewExam) { showToast("Exame Jan/27 já importado."); return; } var nv = { glicemia: 82, hba1c: 5.2, insulina: 6.4, ldl: 68, apob: 64, hdl: 59, trig: 86, pcr: 0.6, vitd: 56, testo: 615, ferritina: 135, tsh: 1.9 }; s.patient.labs.biomarkers.forEach(function (b) { if (typeof nv[b.id] === "number") b.history.push({ date: "Jan/27", value: nv[b.id] }); }); s.patient.labs.hasSimulatedNewExam = true; Data.save(); renderMain(); showToast("OCR Jan/27 concluído!"); }
    else if (action === "open-add-med") { openModal("Adicionar item", '<form id="med-modal-form" style="display:flex;flex-direction:column;gap:10px;"><div class="field-group"><label class="field-label">Nome e dose</label><input type="text" name="name" class="input" required></div><div class="grid-2"><div class="field-group"><label class="field-label">Tipo</label><select name="kind" class="select"><option value="suplemento">Suplemento</option><option value="medicamento">Medicamento</option></select></div><div class="field-group"><label class="field-label">Horário</label><input type="text" name="schedule" class="input" value="Manhã" required></div></div><div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Salvar</button></div></form>'); }
    else if (action === "simulate-doc-upload") { s.patient.wellbeing.documents.unshift({ id: "doc-" + Date.now(), date: "Hoje", title: "Teste Ergométrico (PDF)", kind: "Cardio", aiSummary: "Capacidade 12,4 METs, resposta fisiológica ao esforço sem alterações isquêmicas." }); Data.save(); renderMain(); showToast("Laudo resumido por IA."); }
    else if (action === "open-patient-record") { s.ui.proSelectedPatientId = actEl.getAttribute("data-id"); s.ui.proPage = "prontuario"; s.ui.proRecordTab = Data.SPECIALTY_RBAC[s.ui.proSpecialty].allowedTabs[0].id; Data.save(); renderMain(); window.scrollTo({ top: 0, behavior: "instant" }); }
    else if (action === "open-specialty-cta") { s.ui.proSelectedPatientId = "pac-carlos"; s.ui.proPage = "prontuario"; s.ui.proRecordTab = Data.SPECIALTY_RBAC[s.ui.proSpecialty].ctaTab; Data.save(); renderMain(); }
    else if (action === "select-builder-day") { s.ui.proBuilderDayKey = actEl.getAttribute("data-day"); Data.save(); renderMain(); }
    else if (action === "builder-remove-ex") { s.patient.workouts.days[s.ui.proBuilderDayKey || "seg"].exercises.splice(Number(actEl.getAttribute("data-index")), 1); Data.save(); renderMain(); showToast("Exercício removido."); }
    else if (action === "set-pro-status-filter") { s.ui.proStatusFilter = actEl.getAttribute("data-value"); Data.save(); renderMain(); }
    else if (action === "set-record-tab") { s.ui.proRecordTab = actEl.getAttribute("data-tab"); Data.save(); renderMain(); }
    else if (action === "validate-briefing") { s.patient.aiBriefingValidatedAt = "Hoje (" + s.specialties[s.ui.proSpecialty].doctorName + ")"; Data.save(); renderMain(); showToast("Briefing validado (CFM 2.454/2026)."); }
    else if (action === "open-edit-target") { var bm = s.patient.labs.biomarkers.find(function (b) { return b.id === actEl.getAttribute("data-id"); }); if (!bm) return; openModal("Editar alvo: " + bm.name, '<form id="edit-target-form" data-id="' + bm.id + '" style="display:flex;flex-direction:column;gap:10px;"><div class="grid-2"><div class="field-group"><label class="field-label">Mínimo (' + esc(bm.unit) + ')</label><input type="number" step="0.1" name="min" class="input" value="' + bm.doctorMin + '" required></div><div class="field-group"><label class="field-label">Máximo (' + esc(bm.unit) + ')</label><input type="number" step="0.1" name="max" class="input" value="' + bm.doctorMax + '" required></div></div><div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Salvar alvo</button></div></form>'); }
    else if (action === "open-invite-patient") { openModal("Convidar paciente (LGPD)", '<form id="invite-patient-form" style="display:flex;flex-direction:column;gap:10px;"><div class="field-group"><label class="field-label">Nome</label><input type="text" name="name" class="input" required></div><div class="field-group"><label class="field-label">Programa</label><select name="program" class="select"><option>Cardio Preventivo</option><option>Protocolo GLP-1</option><option>Performance</option></select></div><label class="check-row"><input type="checkbox" class="check-box" name="h59" checked><span>Incluir kit Pulseira H59</span></label><div class="modal-actions"><button type="button" class="btn btn-subtle" data-action="close-modal">Cancelar</button><button type="submit" class="btn btn-primary">Gerar convite</button></div></form>'); }
    else if (action === "review-alert") { var al = s.alerts.find(function (a) { return a.id === actEl.getAttribute("data-id"); }); if (al) al.reviewed = true; Data.save(); renderMain(); showToast("Alerta revisado."); }
    else if (action === "apply-protocol") { var pr = s.protocols.find(function (x) { return x.id === actEl.getAttribute("data-id"); }); if (!pr) return; Object.keys(pr.targets).forEach(function (k) { var mk = s.patient.labs.biomarkers.find(function (b) { return b.id === k; }); if (mk) { mk.doctorMin = pr.targets[k].min; mk.doctorMax = pr.targets[k].max; } }); Data.save(); renderMain(); showToast("Protocolo aplicado."); }
    else if (action === "save-wl-name") { var inp = document.getElementById("wl-name-input"); if (inp && inp.value.trim()) { s.clinic.name = inp.value.trim(); Data.save(); renderMain(); showToast("Marca atualizada."); } }
    else if (action === "set-wl-color") { s.clinic.accent = actEl.getAttribute("data-accent"); s.clinic.accentHover = actEl.getAttribute("data-hover"); s.clinic.accentSoft = actEl.getAttribute("data-soft"); Data.save(); renderMain(); showToast("Acento aplicado."); }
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
    if (t.id === "record-patient-select") { s.ui.proSelectedPatientId = t.value; Data.save(); renderMain(); return; }
    if (t.id === "builder-muscle-filter") { s.ui.builderMuscleFilter = t.value; Data.save(); renderMain(); return; }
    if (t.id === "template-apply-select") {
      var tpl = Data.WORKOUT_TEMPLATES[t.value];
      if (tpl) { s.patient.workouts.activeTemplateId = tpl.id; s.patient.workouts.planName = tpl.label; s.patient.workouts.days = tpl.build(); s.ui.expandedExerciseIdx = 0; s.ui.workoutCollapsedMap = {}; Data.save(); renderMain(); showToast("Modelo \"" + tpl.label + "\" aplicado!"); }
      return;
    }
    if (t.id === "dexa-file-input" && t.files && t.files[0]) { openAssessmentFormModal(Object.assign({}, Data.DEXA_SAMPLE, { evaluator: "Leitura IA: " + t.files[0].name }), true); showToast("DEXA lido pela IA!"); return; }
    if (t.id === "meal-photo-upload" && t.files && t.files[0]) { var file = t.files[0], reader = new FileReader(); reader.onload = function (ev) { s.ui.customMealImage = ev.target.result; s.ui.customMealName = "Prato IA (" + file.name + ")"; Data.save(); renderMain(); showToast("Foto analisada!"); }; reader.readAsDataURL(file); return; }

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
    else if (f.id === "invite-patient-form") { var nm = f.name.value.trim(); if (nm) { s.portfolio.push({ id: "pac-" + Date.now(), isLiveSynced: false, name: nm, age: 35, program: f.program.value, status: "ok", readiness: 80, wearableSummary: f.h59.checked ? "Pulseira H59" : "Pendente", adherencePct: 100, labFlag: "Convite enviado", lastActive: "agora", triageReason: "Convite LGPD enviado." }); s.clinic.seatsUsed += 1; closeModal(); Data.save(); renderMain(); showToast("Convite gerado!"); } }
  });

  document.getElementById("modal-root").addEventListener("click", function (e) { if (e.target.id === "modal-root") closeModal(); });
  document.getElementById("mobile-sheet-root").addEventListener("click", function (e) { if (e.target.id === "mobile-sheet-root") closeMobileSheet(); });
  window.addEventListener("scroll", updateLandingNavScroll, { passive: true });

  renderMain();
})();
