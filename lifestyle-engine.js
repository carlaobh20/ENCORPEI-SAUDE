/* ==================== ENCORPEI LIFESTYLE & RETENTION ENGINE v28.0 ==================== */
(function () {
  var _ctx = {
    renderMain: function () {},
    openModal: function () {},
    closeModal: function () {},
    showToast: function () {},
    esc: function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
  };
  function esc(s) { return _ctx.esc(s); }

  var HABIT_DEFS = [
    { id: "magnesio", label: "Magnésio à noite", hrvDelta: 9, sleepDelta: 12 },
    { id: "sol_manha", label: "Sol manhã 15 min", hrvDelta: 7, sleepDelta: 10 },
    { id: "treino_cedo", label: "Treino antes 17h", hrvDelta: 5, sleepDelta: 8 },
    { id: "sauna_gelo", label: "Recuperação térmica", hrvDelta: 6, sleepDelta: 7 },
    { id: "cafeina_tarde", label: "Cafeína após 15h", hrvDelta: -9, sleepDelta: -18 },
    { id: "alcool", label: "Álcool ontem", hrvDelta: -14, sleepDelta: -24 },
    { id: "jantar_tardio", label: "Jantar após 21h", hrvDelta: -8, sleepDelta: -15 },
    { id: "tela_cama", label: "Tela antes de dormir", hrvDelta: -5, sleepDelta: -14 }
  ];

  var CYCLE_PHASES = {
    menstrual: { label: "Menstrual", days: "D1 a D5", train: "Reduzir carga máxima; priorizar caminhada, mobilidade e sono.", nutri: "Reforçar ferro, vitamina C, água e anti-inflamatórios naturais.", hrv: "HRV pode oscilar para baixo; respeitar fadiga percebida." },
    folicular: { label: "Folicular", days: "D6 a D13", train: "Melhor janela para força, PRs e treinos intensos.", nutri: "Boa tolerância a carboidratos no pré e pós-treino.", hrv: "Tendência de HRV alta e recuperação acelerada." },
    ovulatoria: { label: "Ovulatória", days: "D14 a D16", train: "Pico de potência; atenção redobrada a joelho/tornozelo.", nutri: "Manter proteína alta e hidratação reforçada.", hrv: "Energia elevada; leve alta de temperatura basal." },
    lutea: { label: "Lútea", days: "D17 a D28", train: "Preferir volume moderado, técnica e cardio Zona 2.", nutri: "Gasto energético sobe ~100 a 250 kcal; priorizar magnésio e fibras.", hrv: "FC de repouso ligeiramente mais alta e HRV menor é fisiológico." },
    perimenopausa: { label: "Perimenopausa", days: "Contínuo", train: "Musculação pesada 3 a 4x/sem para proteger osso e músculo.", nutri: "Meta proteica 1,8 g/kg, cálcio, vitamina D e ômega-3.", hrv: "Monitorar calorões, latência do sono e estresse." }
  };

  function buildDefaultLifestyle(patient) {
    var nameLower = String((patient && patient.name) || "").toLowerCase();
    var isFemale = nameLower.indexOf("mariana") !== -1 || nameLower.indexOf("patr") !== -1 || nameLower.indexOf("helena") !== -1 || nameLower.indexOf("camila") !== -1;
    return {
      streakDays: 14,
      wakeTime: "06:30",
      bedTime: "22:30",
      habitsToday: { magnesio: true, sol_manha: true, treino_cedo: true },
      womensHealth: { enabled: isFemale, mode: "ciclo", phase: "folicular", dayOfCycle: 11 },
      mentalCheck: { phq2a: 0, phq2b: 1, gad2a: 0, gad2b: 1, lastDate: "07/12" },
      medicalId: {
        bloodType: "O+",
        allergies: "Dipirona (leve)",
        conditions: "Acompanhamento preventivo metabólico e cardiovascular",
        emergencyName: "Ana Paula Ferreira",
        emergencyPhone: "(11) 99842-1104"
      },
      preventiveRadar: [
        { id: "pr-1", title: "Reexame LDL, ApoB e HbA1c", due: "em 42 dias", done: false },
        { id: "pr-2", title: "Densitometria DEXA Semestral", due: "em 55 dias", done: false },
        { id: "pr-3", title: "Ecocardiograma Anual", due: "em 11 meses", done: true },
        { id: "pr-4", title: "Vacina Herpes-Zóster / Influenza", due: "revisar carteira", done: false },
        { id: "pr-5", title: "Check-up Odontológico / Oftalmo", due: "em 3 meses", done: false }
      ],
      whatIf: { ldl: 65, vo2: 52, sleepH: 7.5 },
      progressPhotos: {
        blurPrivacy: true,
        sliderPct: 52,
        beforeLabel: "Ago/26 · 89,2 kg",
        afterLabel: "Dez/26 · 82,4 kg",
        beforeUrl: "",
        afterUrl: ""
      }
    };
  }

  function ensureLifestyleState(state) {
    if (!state || !state.patient) return;
    if (!state.patient.lifestyle) {
      state.patient.lifestyle = buildDefaultLifestyle(state.patient);
    }
  }

  function addHours(hhmm, deltaH) {
    var parts = String(hhmm || "06:30").split(":");
    var totalMin = (parseInt(parts[0], 10) || 6) * 60 + (parseInt(parts[1], 10) || 30) + Math.round(deltaH * 60);
    totalMin = ((totalMin % 1440) + 1440) % 1440;
    return String(Math.floor(totalMin / 60)).padStart(2, "0") + ":" + String(totalMin % 60).padStart(2, "0");
  }

  /* ==================== 1. DAILY FOCUS ("THE ONE THING") + CIRCADIAN CLOCK ==================== */
  function renderDailyFocusAndCircadian(state) {
    ensureLifestyleState(state);
    var p = state.patient, ls = p.lifestyle, Data = window.EncorpeiData;
    var totals = Data.computeNutritionTotals(state);
    var protGap = Math.round(p.nutrition.targets.protein - totals.protein);
    var waterGap = Math.round(p.hydration.goalMl - p.hydration.currentMl);
    var focusTitle = "Manter seu ritmo até o sono";
    var focusReason = "Metas principais em dia! Feche a noite evitando telas 45 min antes de dormir.";
    var focusAction = 'data-ls-action="open-circadian-edit"';
    var focusBtn = "Ajustar horário";

    if (protGap > 30) {
      focusTitle = "Completar +" + protGap + " g de proteína hoje";
      focusReason = "Ação de maior impacto para proteger massa muscular e saciedade nas próximas 24h.";
      focusAction = 'data-patient-page="nutricao"';
      focusBtn = "Ir para Nutrição";
    } else if (waterGap > 500) {
      focusTitle = "Beber mais " + waterGap + " ml de água";
      focusReason = "Melhora desempenho cognitivo, pressão arterial e recuperação do treino.";
      focusAction = 'data-action="add-water" data-ml="350"';
      focusBtn = "+350 ml agora";
    }

    var sunEnd = addHours(ls.wakeTime, 1.5);
    var caffCut = addHours(ls.wakeTime, 8);
    var dinnerCut = addHours(ls.bedTime, -2.5);

    return (
      '<section class="ls-focus-banner">' +
        '<div class="ls-focus-main">' +
          '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">' +
            '<span class="cs-kicker" style="margin:0;">FOCO ÚNICO DE HOJE · PADRÃO 2026</span>' +
            '<span class="status-cell status-ok tabular">🔥 ' + ls.streakDays + ' dias seguidos</span>' +
          '</div>' +
          '<h2 class="cs-title" style="font-size:1.06rem;">' + esc(focusTitle) + '</h2>' +
          '<p class="cs-sub">' + esc(focusReason) + '</p>' +
        '</div>' +
        '<button type="button" class="btn btn-primary btn-sm" ' + focusAction + '>' + esc(focusBtn) + '</button>' +
      '</section>' +
      '<section class="cs-section cs-section-compact">' +
        '<div class="cs-section-head" style="margin-bottom:8px;">' +
          '<div><div class="cs-kicker">RELÓGIO CIRCADIANO · ULTRAHUMAN STYLE</div><h2 class="cs-title">Janelas Biológicas do Seu Dia</h2></div>' +
          '<button type="button" class="btn btn-subtle btn-sm" data-ls-action="open-circadian-edit">Acordo: ' + esc(ls.wakeTime) + ' · Dormir: ' + esc(ls.bedTime) + '</button>' +
        '</div>' +
        '<div class="ls-circadian-rail">' +
          '<div class="ls-circ-step is-sun"><span>☀ Luz solar</span><strong>' + esc(ls.wakeTime) + ' a ' + esc(sunEnd) + '</strong></div>' +
          '<div class="ls-circ-step is-caff"><span>☕ Corte cafeína</span><strong>até ' + esc(caffCut) + '</strong></div>' +
          '<div class="ls-circ-step is-meal"><span>🍽 Última refeição</span><strong>até ' + esc(dinnerCut) + '</strong></div>' +
          '<div class="ls-circ-step is-sleep"><span>🌙 Melatonina</span><strong>' + esc(ls.bedTime) + '</strong></div>' +
        '</div>' +
      '</section>'
    );
  }

  /* ==================== 2. WHOOP JOURNAL / OURA HABIT CORRELATIONS ==================== */
  function renderHabitCorrelations(state) {
    ensureLifestyleState(state);
    var ls = state.patient.lifestyle;
    var activeCount = HABIT_DEFS.filter(function (h) { return ls.habitsToday[h.id]; }).length;
    var netHrv = HABIT_DEFS.reduce(function (acc, h) { return acc + (ls.habitsToday[h.id] ? h.hrvDelta : 0); }, 0);
    return (
      '<section class="cs-section">' +
        '<div class="cs-section-head">' +
          '<div><div class="cs-kicker">DIÁRIO COM CORRELAÇÃO · WHOOP JOURNAL &amp; OURA TAGS</div><h2 class="cs-title">Hábitos de Hoje x Impacto Estimado no HRV</h2><p class="cs-sub">Marque em 1 toque o que fez nas últimas 24h e veja como cada escolha mexe na sua recuperação.</p></div>' +
          '<span class="status-cell ' + (netHrv >= 0 ? "status-ok" : "status-alert") + ' tabular">Impacto líquido: ' + (netHrv >= 0 ? "+" : "") + netHrv + ' ms HRV · ' + activeCount + ' tags</span>' +
        '</div>' +
        '<div class="ls-tag-grid">' +
          HABIT_DEFS.map(function (h) {
            var on = !!ls.habitsToday[h.id];
            var cls = h.hrvDelta >= 0 ? "is-pos" : "is-neg";
            return '<button type="button" class="ls-tag-btn ' + (on ? "is-active " + cls : "") + '" data-ls-action="toggle-habit" data-id="' + h.id + '"><span>' + esc(h.label) + '</span><strong class="tabular">' + (h.hrvDelta > 0 ? "+" : "") + h.hrvDelta + ' ms</strong></button>';
          }).join("") +
        '</div>' +
        '<div class="divider"></div>' +
        '<div class="cs-grid-2">' +
          HABIT_DEFS.slice(0, 6).map(function (h) {
            var pct = Math.min(100, Math.abs(h.hrvDelta) * 5.5);
            return '<div class="ls-corr-row"><span style="font-size:0.78rem;">' + esc(h.label) + '</span><div class="ls-corr-track"><span class="' + (h.hrvDelta >= 0 ? "is-ok" : "is-alert") + '" style="width:' + pct + '%;"></span></div><strong class="tabular ' + (h.hrvDelta >= 0 ? "delta-up" : "delta-alert") + '" style="font-size:0.78rem;">' + (h.hrvDelta > 0 ? "+" : "") + h.hrvDelta + ' ms</strong></div>';
          }).join("") +
        '</div>' +
      '</section>'
    );
  }

  function renderProHabitsSummary(state) {
    ensureLifestyleState(state);
    var ls = state.patient.lifestyle;
    var active = HABIT_DEFS.filter(function (h) { return ls.habitsToday[h.id]; });
    var netHrv = active.reduce(function (a, h) { return a + h.hrvDelta; }, 0);
    return (
      '<section class="cs-section cs-section-compact">' +
        '<div class="cs-section-head" style="margin-bottom:6px;"><div><div class="cs-kicker">CORRELAÇÃO DE HÁBITOS (ÚLTIMAS 24H)</div><strong style="font-size:0.88rem;">Impacto no HRV: ' + (netHrv >= 0 ? "+" : "") + netHrv + ' ms · Streak ' + ls.streakDays + ' dias</strong></div></div>' +
        '<div class="cs-swap-chips">' + (active.length ? active.map(function (h) { return '<span class="cs-swap-chip">' + esc(h.label) + ' (' + (h.hrvDelta > 0 ? "+" : "") + h.hrvDelta + ' ms)</span>'; }).join("") : '<span class="section-meta">Nenhum hábito marcado hoje.</span>') + '</div>' +
      '</section>'
    );
  }

  /* ==================== 3. WOMEN'S HEALTH & PERIMENOPAUSE ==================== */
  function renderWomensHealthCard(state) {
    ensureLifestyleState(state);
    var wh = state.patient.lifestyle.womensHealth;
    if (!wh.enabled) {
      return (
        '<section class="cs-section cs-section-compact" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">' +
          '<div><strong style="font-size:0.88rem;">Saúde Feminina (Ciclo &amp; Perimenopausa)</strong><div class="section-meta">Opcional: adapta treino, ferritina/nutrição e leitura de HRV por fase hormonal.</div></div>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-ls-action="toggle-womens">Ativar módulo</button>' +
        '</section>'
      );
    }
    var cur = CYCLE_PHASES[wh.phase] || CYCLE_PHASES.folicular;
    return (
      '<section class="cs-section">' +
        '<div class="cs-section-head">' +
          '<div><div class="cs-kicker">SAÚDE FEMININA · CICLO &amp; PERIMENOPAUSA</div><h2 class="cs-title">Fase ' + esc(cur.label) + ' · ' + esc(cur.days) + '</h2></div>' +
          '<button type="button" class="btn btn-subtle btn-sm" data-ls-action="toggle-womens">Ocultar</button>' +
        '</div>' +
        '<div class="v360-pill-grid" style="margin-bottom:10px;">' +
          Object.keys(CYCLE_PHASES).map(function (k) {
            return '<button type="button" class="v360-choice-pill ' + (wh.phase === k ? "is-active" : "") + '" data-ls-action="set-cycle-phase" data-phase="' + k + '">' + esc(CYCLE_PHASES[k].label) + '</button>';
          }).join("") +
        '</div>' +
        '<div class="cs-grid-3">' +
          '<div class="cs-kpi-pill"><span>Treino sugerido</span><strong style="font-size:0.82rem;font-weight:600;">' + esc(cur.train) + '</strong></div>' +
          '<div class="cs-kpi-pill"><span>Nutrição &amp; Ferritina</span><strong style="font-size:0.82rem;font-weight:600;">' + esc(cur.nutri) + '</strong></div>' +
          '<div class="cs-kpi-pill"><span>Leitura de HRV</span><strong style="font-size:0.82rem;font-weight:600;">' + esc(cur.hrv) + '</strong></div>' +
        '</div>' +
      '</section>'
    );
  }

  /* ==================== 4. MACROFACTOR DYNAMIC TDEE + PLATE QUALITY SCORE (NOVA) ==================== */
  function renderMacroFactorAndPlateScore(state) {
    ensureLifestyleState(state);
    var p = state.patient, Data = window.EncorpeiData;
    var totals = Data.computeNutritionTotals(state);
    var w = p.weightCurrentKg || 80;
    var estTdee = Math.round(w * 30.8);
    var suggestedKcal = Math.round((p.vision360 && (p.vision360.primaryGoal === "ganhar_massa" || p.vision360.primaryGoal === "ganhar_peso")) ? estTdee + 220 : estTdee - 380);
    var deltaKcal = suggestedKcal - p.nutrition.targets.kcal;
    var meals = p.nutrition.mealsToday || [];
    var scoreNova = meals.length ? Math.min(98, Math.max(55, 86 + (totals.fiber >= 15 ? 6 : 0) + (totals.protein >= 90 ? 4 : -4))) : 75;
    return (
      '<section class="cs-section">' +
        '<div class="cs-section-head">' +
          '<div><div class="cs-kicker">MACROFACTOR &amp; LEVELS / YUKA</div><h2 class="cs-title">Gasto Real Dinâmico (TDEE) &amp; Nota de Qualidade do Prato (NOVA)</h2><p class="cs-sub">Abordagem sem culpa ("Adherence-Neutral"): ajusta sua meta matematicamente pela evolução real do peso.</p></div>' +
          '<span class="cs-badge-us tabular">Qualidade do dia: ' + scoreNova + '/100</span>' +
        '</div>' +
        '<div class="cs-grid-3">' +
          '<div class="cs-kpi-pill"><span>TDEE estimado dinâmico</span><strong class="tabular text-gold">' + estTdee.toLocaleString("pt-BR") + ' kcal/dia</strong><div class="section-meta">Peso + composição + atividade</div></div>' +
          '<div class="cs-kpi-pill"><span>Meta sugerida (sem culpa)</span><strong class="tabular">' + suggestedKcal.toLocaleString("pt-BR") + ' kcal/dia</strong><div class="section-meta">' + (deltaKcal === 0 ? "Alinhada com seu alvo atual" : ((deltaKcal > 0 ? "+" : "") + deltaKcal + " kcal vs. atual")) + '</div></div>' +
          '<div class="cs-kpi-pill"><span>Classificação NOVA</span><strong class="delta-up">' + (scoreNova >= 85 ? "In Natura / Ótimo" : "Bom (aumentar fibras)") + '</strong><div class="section-meta">Baixo grau de ultraprocessados</div></div>' +
        '</div>' +
        '<div style="margin-top:10px;"><button type="button" class="btn btn-secondary btn-sm" data-ls-action="apply-tdee-target" data-kcal="' + suggestedKcal + '">Aplicar meta sugerida (' + suggestedKcal + ' kcal)</button></div>' +
      '</section>'
    );
  }

  /* ==================== 5. GUIDED BREATHING PACER + PHQ-2 / GAD-2 ==================== */
  var _breathTimer = null;
  var _breathState = { running: false, mode: "478", phaseLabel: "Pronto para iniciar", secLeft: 4, cycles: 0, stepIdx: 0, scale: 0.88 };
  var BREATH_MODES = {
    "478": { name: "4-7-8 (Sono)", steps: [{ lbl: "Inspire pelo nariz", s: 4, sc: 1.22 }, { lbl: "Segure o ar", s: 7, sc: 1.22 }, { lbl: "Solte devagar", s: 8, sc: 0.86 }] },
    "box": { name: "Box 4-4-4-4 (Foco)", steps: [{ lbl: "Inspire", s: 4, sc: 1.20 }, { lbl: "Segure cheio", s: 4, sc: 1.20 }, { lbl: "Solte", s: 4, sc: 0.86 }, { lbl: "Segure vazio", s: 4, sc: 0.86 }] },
    "sigh": { name: "Suspiro Fisiológico", steps: [{ lbl: "Inspire fundo", s: 3, sc: 1.16 }, { lbl: "Puxe mais ar", s: 1, sc: 1.26 }, { lbl: "Solte longo", s: 6, sc: 0.84 }] }
  };

  function renderBreathDom() {
    var orb = document.getElementById("ls-breath-orb");
    var lbl = document.getElementById("ls-breath-phase");
    var cnt = document.getElementById("ls-breath-count");
    var cyc = document.getElementById("ls-breath-cycles");
    var btn = document.getElementById("ls-breath-toggle");
    if (!orb) { if (_breathTimer) { clearInterval(_breathTimer); _breathTimer = null; _breathState.running = false; } return; }
    orb.style.transform = "scale(" + _breathState.scale + ")";
    if (lbl) lbl.textContent = _breathState.phaseLabel;
    if (cnt) cnt.textContent = _breathState.running ? (_breathState.secLeft + "s") : "·";
    if (cyc) cyc.textContent = _breathState.cycles + " ciclo(s)";
    if (btn) btn.textContent = _breathState.running ? "Pausar" : "Iniciar";
  }

  function renderBreathingAndMentalCheck(state) {
    ensureLifestyleState(state);
    var mc = state.patient.lifestyle.mentalCheck;
    var phq = (mc.phq2a || 0) + (mc.phq2b || 0);
    var gad = (mc.gad2a || 0) + (mc.gad2b || 0);
    var curMode = BREATH_MODES[_breathState.mode] || BREATH_MODES["478"];
    return (
      '<section class="cs-section">' +
        '<div class="cs-section-head"><div><div class="cs-kicker">REGULAÇÃO AUTONÔMICA &amp; SAÚDE MENTAL</div><h2 class="cs-title">Respiração Guiada ao Vivo &amp; Triagem PHQ-2 / GAD-2</h2></div><span class="status-cell ' + (phq >= 3 || gad >= 3 ? "status-warn" : "status-ok") + '">PHQ-2: ' + phq + '/6 · GAD-2: ' + gad + '/6</span></div>' +
        '<div class="cs-grid-2">' +
          '<div class="ls-breath-box">' +
            '<div class="v360-pill-grid" style="margin-bottom:8px;">' +
              Object.keys(BREATH_MODES).map(function (k) { return '<button type="button" class="v360-choice-pill ' + (_breathState.mode === k ? "is-active" : "") + '" data-ls-action="set-breath-mode" data-mode="' + k + '">' + esc(BREATH_MODES[k].name) + '</button>'; }).join("") +
            '</div>' +
            '<div class="ls-breath-stage"><div class="ls-breath-orb" id="ls-breath-orb" style="transform:scale(' + _breathState.scale + ');"><strong id="ls-breath-count">' + (_breathState.running ? _breathState.secLeft + "s" : "·") + '</strong></div></div>' +
            '<div style="text-align:center;margin-top:6px;"><strong id="ls-breath-phase">' + esc(_breathState.phaseLabel) + '</strong><div class="section-meta" id="ls-breath-cycles">' + _breathState.cycles + ' ciclo(s) · ' + esc(curMode.name) + '</div></div>' +
            '<div style="text-align:center;margin-top:8px;"><button type="button" class="btn btn-primary btn-sm" id="ls-breath-toggle" data-ls-action="toggle-breath">' + (_breathState.running ? "Pausar" : "Iniciar") + '</button></div>' +
          '</div>' +
          '<form id="ls-mental-form" style="display:flex;flex-direction:column;gap:8px;">' +
            '<strong style="font-size:0.86rem;">Autoavaliação breve (últimas 2 semanas · 0 a 3)</strong>' +
            '<div class="cs-grid-2"><div class="field-group"><label class="field-label">Pouco interesse/prazer</label><select name="phq2a" class="select">' + [0, 1, 2, 3].map(function (v) { return '<option value="' + v + '" ' + (mc.phq2a === v ? "selected" : "") + '>' + v + '</option>'; }).join("") + '</select></div><div class="field-group"><label class="field-label">Desânimo ou tristeza</label><select name="phq2b" class="select">' + [0, 1, 2, 3].map(function (v) { return '<option value="' + v + '" ' + (mc.phq2b === v ? "selected" : "") + '>' + v + '</option>'; }).join("") + '</select></div></div>' +
            '<div class="cs-grid-2"><div class="field-group"><label class="field-label">Ansiedade / nervosismo</label><select name="gad2a" class="select">' + [0, 1, 2, 3].map(function (v) { return '<option value="' + v + '" ' + (mc.gad2a === v ? "selected" : "") + '>' + v + '</option>'; }).join("") + '</select></div><div class="field-group"><label class="field-label">Preocupação difícil</label><select name="gad2b" class="select">' + [0, 1, 2, 3].map(function (v) { return '<option value="' + v + '" ' + (mc.gad2b === v ? "selected" : "") + '>' + v + '</option>'; }).join("") + '</select></div></div>' +
            '<button type="submit" class="btn btn-secondary btn-sm">Salvar triagem para equipe</button>' +
          '</form>' +
        '</div>' +
      '</section>'
    );
  }

  /* ==================== 6. APPLE MEDICAL ID (ICE) + PREVENTIVE RADAR ==================== */
  function renderMedicalIdAndPreventiveRadar(state) {
    ensureLifestyleState(state);
    var ls = state.patient.lifestyle, id = ls.medicalId;
    return (
      '<div class="cs-grid-2">' +
        '<section class="cs-section ls-ice-card">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">APPLE MEDICAL ID · EMERGÊNCIA (ICE)</div><h2 class="cs-title">Ficha Rápida de Socorrista</h2></div><span class="status-cell status-alert">Sangue ' + esc(id.bloodType) + '</span></div>' +
          '<div class="list-stack" style="margin-bottom:10px;">' +
            '<div class="list-row"><span>Alergias</span><strong>' + esc(id.allergies) + '</strong></div>' +
            '<div class="list-row"><span>Condições</span><strong>' + esc(id.conditions) + '</strong></div>' +
            '<div class="list-row"><span>Contato ICE</span><strong>' + esc(id.emergencyName) + ' · ' + esc(id.emergencyPhone) + '</strong></div>' +
          '</div>' +
          '<div class="cs-action-row"><button type="button" class="btn btn-primary btn-sm" data-ls-action="open-ice-fullscreen">Abrir Tela Cheia (Socorrista)</button><button type="button" class="btn btn-secondary btn-sm" data-ls-action="open-ice-edit">Editar ICE</button></div>' +
        '</section>' +
        '<section class="cs-section">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">RADAR PREVENTIVO</div><h2 class="cs-title">Check-ups &amp; Reexames</h2></div></div>' +
          '<div class="list-stack">' + (ls.preventiveRadar || []).map(function (it) {
            return '<div class="list-row"><label class="check-row"><input type="checkbox" class="check-box" data-ls-toggle="prev-radar" data-id="' + it.id + '" ' + (it.done ? "checked" : "") + '><span class="' + (it.done ? "is-done-text" : "") + '">' + esc(it.title) + '</span></label><span class="section-meta">' + esc(it.done ? "Concluído ✓" : it.due) + '</span></div>';
          }).join("") + '</div>' +
        '</section>' +
      '</div>'
    );
  }

  /* ==================== 7. LONGEVITY "WHAT-IF" SIMULATOR + BEFORE/AFTER COMPARATOR ==================== */
  function renderLongevityWhatIfAndPhotos(state) {
    ensureLifestyleState(state);
    var p = state.patient, ls = p.lifestyle, wi = ls.whatIf, ph = ls.progressPhotos;
    var bioBase = p.age - 1.2;
    var simBio = Number((bioBase - ((100 - wi.ldl) * 0.03) - ((wi.vo2 - 38) * 0.14) - ((wi.sleepH - 6.5) * 0.8)).toFixed(1));
    var deltaAge = Number((simBio - p.age).toFixed(1));
    var riskDrop = Math.max(5, Math.min(48, Math.round((110 - wi.ldl) * 0.45 + (wi.vo2 - 35) * 0.8)));

    var beforeContent = ph.beforeUrl ? '<img src="' + ph.beforeUrl + '" alt="Antes">' : '<div class="ls-photo-ph"><span>' + esc(ph.beforeLabel) + '</span><small>Suba foto frontal para comparar</small></div>';
    var afterContent = ph.afterUrl ? '<img src="' + ph.afterUrl + '" alt="Depois">' : '<div class="ls-photo-ph is-after"><span>' + esc(ph.afterLabel) + '</span><small>Resultado atual DEXA</small></div>';

    return (
      '<div class="cs-grid-2">' +
        '<section class="cs-section">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">SUPERPOWER · SIMULADOR "E SE?"</div><h2 class="cs-title">Projete Sua Idade Biológica</h2></div><span class="cs-badge-us tabular">' + simBio + ' anos (' + (deltaAge > 0 ? "+" : "") + deltaAge + 'a)</span></div>' +
          '<div class="ls-whatif-box">' +
            '<div class="field-group"><label class="field-label">LDL-c alvo: <strong class="text-gold">' + wi.ldl + ' mg/dL</strong></label><input type="range" min="45" max="140" value="' + wi.ldl + '" data-ls-range="ldl" style="width:100%;accent-color:var(--accent);"></div>' +
            '<div class="field-group"><label class="field-label">VO₂ max alvo: <strong class="text-gold">' + wi.vo2 + ' mL/kg/min</strong></label><input type="range" min="32" max="65" value="' + wi.vo2 + '" data-ls-range="vo2" style="width:100%;accent-color:var(--accent);"></div>' +
            '<div class="field-group"><label class="field-label">Sono médio: <strong class="text-gold">' + wi.sleepH + ' h/noite</strong></label><input type="range" min="5.5" max="9" step="0.5" value="' + wi.sleepH + '" data-ls-range="sleepH" style="width:100%;accent-color:var(--accent);"></div>' +
            '<div class="surface-tint"><strong>Impacto estimado em 10 anos:</strong> redução potencial de <strong class="delta-up">-' + riskDrop + '%</strong> no risco cardiometabólico relativo.</div>' +
          '</div>' +
        '</section>' +
        '<section class="cs-section">' +
          '<div class="cs-section-head"><div><div class="cs-kicker">EVOLUÇÃO VISUAL COM PRIVACIDADE</div><h2 class="cs-title">Comparador Antes × Depois</h2></div><button type="button" class="btn btn-subtle btn-sm" data-ls-action="toggle-photo-blur">' + (ph.blurPrivacy ? "👁 Mostrar nítido" : "🔒 Desfocar (privacidade)") + '</button></div>' +
          '<div class="ls-compare-frame ' + (ph.blurPrivacy ? "is-blurred" : "") + '">' +
            '<div class="ls-compare-layer">' + beforeContent + '</div>' +
            '<div class="ls-compare-layer ls-compare-top" style="width:' + ph.sliderPct + '%;">' + afterContent + '</div>' +
          '</div>' +
          '<input type="range" min="5" max="95" value="' + ph.sliderPct + '" data-ls-range="sliderPct" style="width:100%;margin-top:8px;accent-color:var(--accent);" aria-label="Deslizar comparação antes e depois">' +
          '<div class="cs-action-row" style="margin-top:8px;">' +
            '<label class="btn btn-secondary btn-sm" style="cursor:pointer;">↑ Foto Antes<input type="file" id="ls-photo-before" accept="image/*" style="display:none;"></label>' +
            '<label class="btn btn-secondary btn-sm" style="cursor:pointer;">↑ Foto Depois<input type="file" id="ls-photo-after" accept="image/*" style="display:none;"></label>' +
          '</div>' +
        '</section>' +
      '</div>'
    );
  }

  /* ==================== EVENTS ==================== */
  var _bound = false;
  function init(ctx) {
    if (ctx) _ctx = ctx;
    if (_bound) return;
    _bound = true;

    document.addEventListener("click", function (e) {
      var el = e.target.closest ? e.target.closest("[data-ls-action]") : null;
      if (!el) return;
      var s = window.EncorpeiData.state;
      ensureLifestyleState(s);
      var ls = s.patient.lifestyle;
      var act = el.getAttribute("data-ls-action");

      if (act === "toggle-habit") {
        var hid = el.getAttribute("data-id");
        ls.habitsToday[hid] = !ls.habitsToday[hid];
        window.EncorpeiData.save(); _ctx.renderMain();
      } else if (act === "toggle-womens") {
        ls.womensHealth.enabled = !ls.womensHealth.enabled;
        window.EncorpeiData.save(); _ctx.renderMain();
      } else if (act === "set-cycle-phase") {
        ls.womensHealth.phase = el.getAttribute("data-phase");
        window.EncorpeiData.save(); _ctx.renderMain();
      } else if (act === "apply-tdee-target") {
        var kc = Number(el.getAttribute("data-kcal")) || 2050;
        s.patient.nutrition.targets.kcal = kc;
        window.EncorpeiData.save(); _ctx.renderMain();
        _ctx.showToast("Meta diária calibrada para " + kc + " kcal (MacroFactor)!");
      } else if (act === "open-circadian-edit") {
        _ctx.openModal("Configurar Relógio Circadiano",
          '<form id="ls-circ-form" style="display:flex;flex-direction:column;gap:10px;">' +
            '<div class="cs-grid-2"><div class="field-group"><label class="field-label">Horário que acorda</label><input type="time" name="wake" class="input" value="' + esc(ls.wakeTime) + '" required></div><div class="field-group"><label class="field-label">Horário que dorme</label><input type="time" name="bed" class="input" value="' + esc(ls.bedTime) + '" required></div></div>' +
            '<div class="modal-actions"><button type="submit" class="btn btn-primary">Recalcular janelas</button></div>' +
          '</form>'
        );
      } else if (act === "set-breath-mode") {
        _breathState.mode = el.getAttribute("data-mode");
        _breathState.running = false; _breathState.stepIdx = 0; _breathState.scale = 0.88;
        if (_breathTimer) { clearInterval(_breathTimer); _breathTimer = null; }
        _ctx.renderMain();
      } else if (act === "toggle-breath") {
        if (_breathState.running) {
          _breathState.running = false; _breathState.phaseLabel = "Pausado";
          if (_breathTimer) { clearInterval(_breathTimer); _breathTimer = null; }
          renderBreathDom();
        } else {
          var modeObj = BREATH_MODES[_breathState.mode] || BREATH_MODES["478"];
          _breathState.running = true; _breathState.stepIdx = 0;
          _breathState.secLeft = modeObj.steps[0].s; _breathState.phaseLabel = modeObj.steps[0].lbl; _breathState.scale = modeObj.steps[0].sc;
          renderBreathDom();
          if (_breathTimer) clearInterval(_breathTimer);
          _breathTimer = setInterval(function () {
            if (!document.getElementById("ls-breath-orb")) { clearInterval(_breathTimer); _breathTimer = null; _breathState.running = false; return; }
            _breathState.secLeft -= 1;
            if (_breathState.secLeft <= 0) {
              _breathState.stepIdx = (_breathState.stepIdx + 1) % modeObj.steps.length;
              if (_breathState.stepIdx === 0) _breathState.cycles += 1;
              _breathState.secLeft = modeObj.steps[_breathState.stepIdx].s;
              _breathState.phaseLabel = modeObj.steps[_breathState.stepIdx].lbl;
              _breathState.scale = modeObj.steps[_breathState.stepIdx].sc;
            }
            renderBreathDom();
          }, 1000);
        }
      } else if (act === "open-ice-fullscreen") {
        var id = ls.medicalId;
        _ctx.openModal("🆘 FICHA DE EMERGÊNCIA MÉDICA (ICE)",
          '<div class="ls-ice-fullscreen">' +
            '<div style="font-size:1.35rem;font-weight:800;margin-bottom:8px;">' + esc(s.patient.name) + ' · Tipo ' + esc(id.bloodType) + '</div>' +
            '<div class="ls-ice-row"><span>ALERGIAS</span><strong>' + esc(id.allergies) + '</strong></div>' +
            '<div class="ls-ice-row"><span>CONDIÇÕES</span><strong>' + esc(id.conditions) + '</strong></div>' +
            '<div class="ls-ice-row"><span>EMERGÊNCIA</span><strong>' + esc(id.emergencyName) + ' · ' + esc(id.emergencyPhone) + '</strong></div>' +
            '<div class="ls-ice-row"><span>SAMU</span><strong>192</strong></div>' +
          '</div>'
        );
      } else if (act === "open-ice-edit") {
        var id2 = ls.medicalId;
        _ctx.openModal("Editar Cartão ICE (Emergência)",
          '<form id="ls-ice-form" style="display:flex;flex-direction:column;gap:9px;">' +
            '<input type="text" name="bloodType" class="input" value="' + esc(id2.bloodType) + '" placeholder="Tipo sanguíneo">' +
            '<input type="text" name="allergies" class="input" value="' + esc(id2.allergies) + '" placeholder="Alergias">' +
            '<input type="text" name="conditions" class="input" value="' + esc(id2.conditions) + '" placeholder="Condições clínicas">' +
            '<div class="cs-grid-2"><input type="text" name="emergencyName" class="input" value="' + esc(id2.emergencyName) + '" placeholder="Contato"><input type="text" name="emergencyPhone" class="input" value="' + esc(id2.emergencyPhone) + '" placeholder="Telefone"></div>' +
            '<div class="modal-actions"><button type="submit" class="btn btn-primary">Salvar ICE</button></div>' +
          '</form>'
        );
      } else if (act === "toggle-photo-blur") {
        ls.progressPhotos.blurPrivacy = !ls.progressPhotos.blurPrivacy;
        window.EncorpeiData.save(); _ctx.renderMain();
      }
    });

    document.addEventListener("input", function (e) {
      var s = window.EncorpeiData.state, rk = e.target.getAttribute && e.target.getAttribute("data-ls-range");
      if (!rk) return;
      ensureLifestyleState(s);
      if (rk === "sliderPct") s.patient.lifestyle.progressPhotos.sliderPct = Number(e.target.value) || 50;
      else s.patient.lifestyle.whatIf[rk] = Number(e.target.value);
      window.EncorpeiData.save(); _ctx.renderMain();
    });

    document.addEventListener("change", function (e) {
      var s = window.EncorpeiData.state, t = e.target;
      ensureLifestyleState(s);
      var ls = s.patient.lifestyle;
      if (t.getAttribute("data-ls-toggle") === "prev-radar") {
        var it = (ls.preventiveRadar || []).find(function (x) { return x.id === t.getAttribute("data-id"); });
        if (it) { it.done = t.checked; window.EncorpeiData.save(); _ctx.renderMain(); }
      } else if ((t.id === "ls-photo-before" || t.id === "ls-photo-after") && t.files && t.files[0]) {
        var rdr = new FileReader();
        rdr.onload = function (ev) {
          if (t.id === "ls-photo-before") ls.progressPhotos.beforeUrl = ev.target.result;
          else ls.progressPhotos.afterUrl = ev.target.result;
          window.EncorpeiData.save(); _ctx.renderMain();
          _ctx.showToast("Foto adicionada ao comparador!");
        };
        rdr.readAsDataURL(t.files[0]);
      }
    });

    document.addEventListener("submit", function (e) {
      var f = e.target, s = window.EncorpeiData.state;
      if (!f || !f.id || f.id.indexOf("ls-") !== 0) return;
      e.preventDefault();
      ensureLifestyleState(s);
      var ls = s.patient.lifestyle;
      if (f.id === "ls-circ-form") {
        ls.wakeTime = f.wake.value; ls.bedTime = f.bed.value;
        window.EncorpeiData.save(); _ctx.closeModal(); _ctx.renderMain(); _ctx.showToast("Janelas circadianas recalculadas!");
      } else if (f.id === "ls-mental-form") {
        ls.mentalCheck = { phq2a: Number(f.phq2a.value) || 0, phq2b: Number(f.phq2b.value) || 0, gad2a: Number(f.gad2a.value) || 0, gad2b: Number(f.gad2b.value) || 0, lastDate: "Hoje" };
        window.EncorpeiData.save(); _ctx.renderMain(); _ctx.showToast("Triagem PHQ-2/GAD-2 salva!");
      } else if (f.id === "ls-ice-form") {
        ls.medicalId = { bloodType: f.bloodType.value.trim(), allergies: f.allergies.value.trim(), conditions: f.conditions.value.trim(), emergencyName: f.emergencyName.value.trim(), emergencyPhone: f.emergencyPhone.value.trim() };
        window.EncorpeiData.save(); _ctx.closeModal(); _ctx.renderMain(); _ctx.showToast("Cartão de emergência ICE atualizado!");
      }
    });
  }

  window.EncorpeiLifestyle = {
    init: init,
    ensureLifestyleState: ensureLifestyleState,
    renderDailyFocusAndCircadian: renderDailyFocusAndCircadian,
    renderHabitCorrelations: renderHabitCorrelations,
    renderProHabitsSummary: renderProHabitsSummary,
    renderWomensHealthCard: renderWomensHealthCard,
    renderMacroFactorAndPlateScore: renderMacroFactorAndPlateScore,
    renderBreathingAndMentalCheck: renderBreathingAndMentalCheck,
    renderMedicalIdAndPreventiveRadar: renderMedicalIdAndPreventiveRadar,
    renderLongevityWhatIfAndPhotos: renderLongevityWhatIfAndPhotos
  };
})();
