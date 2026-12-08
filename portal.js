(function () {
  var engine = {
    rafId: null,
    running: false,
    startTime: 0,
    mouseX: 0.5,
    mouseY: 0.5,
    particles: [],
    simBpm: 152,
    simHrv: 48,
    simColor: "#E6C478",
    lastBeatTick: 0,
    onMove: null
  };

  var LANDING_WORKOUT_DAYS = {
    seg: {
      short: "Seg A",
      title: "Treino A · Peito e Tríceps",
      meta: "ACWR 1.08 · Teto <= 158 bpm",
      items: [
        { name: "1. Supino inclinado halteres", detail: "4x 8-10 · 30 kg · PR +2kg", status: "3/4 séries" },
        { name: "2. Crucifixo máquina", detail: "3x 12 · 45 kg · RPE 8", status: "Previsto" },
        { name: "3. Tríceps corda polia", detail: "3x 12 · 25 kg · Desc. 60s", status: "Previsto" }
      ]
    },
    ter: {
      short: "Ter B",
      title: "Treino B · Costas e Bíceps",
      meta: "Concluído · 16 séries válidas",
      items: [
        { name: "1. Puxada aberta frontal", detail: "4x 10 · 65 kg · PR +5kg", status: "4/4 OK" },
        { name: "2. Remada articulada", detail: "4x 10 · 58 kg · RPE 8,5", status: "4/4 OK" },
        { name: "3. Rosca direta barra W", detail: "3x 12 · 28 kg · Controle", status: "3/3 OK" }
      ]
    },
    qua: {
      short: "Qua Z2",
      title: "Cardio Zona 2 e Core",
      meta: "FC alvo 122-136 bpm · 45 min",
      items: [
        { name: "1. Bike ergométrica Z2", detail: "35 min · FC média 128 bpm", status: "Concluído" },
        { name: "2. Prancha frontal ativa", detail: "3x 60s · Estabilidade", status: "Concluído" },
        { name: "3. Mobilidade torácica", detail: "10 min · Liberação Fisio", status: "Concluído" }
      ]
    },
    qui: {
      short: "Qui C",
      title: "Treino C · Pernas e Glúteo",
      meta: "ACWR 1.08 · Carga progressiva",
      items: [
        { name: "1. Leg press 45°", detail: "4x 10 · 180 kg · PR +10kg", status: "4/4 OK" },
        { name: "2. Cadeira flexora", detail: "4x 12 · 55 kg · RPE 8,5", status: "4/4 OK" },
        { name: "3. Panturrilha em pé", detail: "4x 15 · 70 kg · Cadência", status: "4/4 OK" }
      ]
    },
    sex: {
      short: "Sex D",
      title: "Treino D · Ombros e Braços",
      meta: "Previsto · 14 séries",
      items: [
        { name: "1. Desenvolvimento halteres", detail: "4x 10 · 22 kg por lado", status: "Previsto" },
        { name: "2. Elevação lateral cabo", detail: "4x 12 · 12 kg · Foco", status: "Previsto" },
        { name: "3. Face pull corda", detail: "3x 15 · 20 kg · Postura", status: "Previsto" }
      ]
    }
  };

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  function themedAsset(path, theme) {
    return theme === "light" ? path.replace(/\.jpg$/, "-light.jpg") : path;
  }

  function brandWordmarkHtml(name) {
    if (!name || name === "Encorpei Saúde") {
      return 'Encorpei <span class="saude-grad">Saúde</span>';
    }
    return esc(name);
  }

  function brandMarkSvg(size) {
    var s = size || 34;
    return (
      '<span class="cv-medallion" style="width:' + s + 'px;height:' + s + 'px;" aria-hidden="true">' +
        '<img src="assets/logos/logo-09.jpg" alt="" />' +
      '</span>'
    );
  }

  function heartIconSvg() {
    return '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
  }

  function themeSwitchHtml(theme) {
    var isLight = theme === "light";
    var nextTheme = isLight ? "dark" : "light";
    var label = isLight ? "Ativar modo escuro" : "Ativar modo claro";
    var iconSvg = isLight
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2 12h2.2M19.8 12H22M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56"/></svg>';
    return '<button type="button" class="theme-icon-btn" data-action="set-theme" data-value="' + nextTheme + '" title="' + label + '" aria-label="' + label + '">' + iconSvg + '</button>';
  }

  /* ==================== LIVE ECG & PARTICLE CANVAS ENGINE ==================== */
  function sampleHeroEcg(sec) {
    if (window.EncorpeiCharts && window.EncorpeiCharts.samplePhysioEcg) {
      return window.EncorpeiCharts.samplePhysioEcg(sec, 62, 64).val;
    }
    return 0;
  }

  function initParticles() {
    engine.particles = [];
    for (var i = 0; i < 22; i++) {
      engine.particles.push({
        x: Math.random(),
        y: Math.random(),
        r: 1.1 + Math.random() * 1.6,
        vx: (Math.random() - 0.5) * 0.00016,
        vy: -0.00011 - Math.random() * 0.00020,
        gold: i % 2 === 0
      });
    }
  }

  function resizeCanvasToDisplay(canvas) {
    if (!canvas) return null;
    var rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return null;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.round(rect.width * dpr);
    var h = Math.round(rect.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    return { ctx: canvas.getContext("2d"), w: rect.width, h: rect.height, dpr: dpr };
  }

  function drawHeroCanvas(nowMs, reduced) {
    var canvas = document.getElementById("hero-bio-canvas");
    var info = resizeCanvasToDisplay(canvas);
    if (!info) return;
    var ctx = info.ctx, w = info.w, h = info.h;
    ctx.save();
    ctx.scale(info.dpr, info.dpr);
    ctx.clearRect(0, 0, w, h);

    var isLight = document.documentElement.getAttribute("data-theme") === "light";
    var goldCol = isLight ? "rgba(173, 130, 45, 0.24)" : "rgba(230, 196, 120, 0.28)";
    var iceCol = isLight ? "rgba(47, 100, 137, 0.24)" : "rgba(167, 199, 220, 0.30)";
    var headCol = isLight ? "rgba(47, 100, 137, 0.58)" : "#A7C7DC";

    for (var i = 0; i < engine.particles.length; i++) {
      var pt = engine.particles[i];
      if (!reduced) {
        pt.x += pt.vx;
        pt.y += pt.vy;
        if (pt.y < -0.02) { pt.y = 1.02; pt.x = Math.random(); }
        if (pt.x < -0.02) pt.x = 1.02;
        if (pt.x > 1.02) pt.x = -0.02;
      }
      var px = pt.x * w + (engine.mouseX - 0.5) * 16;
      var py = pt.y * h + (engine.mouseY - 0.5) * 10;
      ctx.beginPath();
      ctx.arc(px, py, pt.r, 0, Math.PI * 2);
      ctx.fillStyle = pt.gold ? goldCol : iceCol;
      ctx.fill();
    }

    var elapsedSec = (nowMs - engine.startTime) / 1000;
    var sweepPeriod = 7.4;
    var sweepFrac = reduced ? 0.72 : (elapsedSec % sweepPeriod) / sweepPeriod;
    var headX = sweepFrac * w;
    var baseY = Math.min(h * 0.495, 365);
    var amp = 26;
    var totalSecAcross = Math.max(4.6, w / 220);

    var grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, "rgba(230, 196, 120, 0.02)");
    grad.addColorStop(Math.max(0.01, Math.min(0.98, sweepFrac - 0.24)), isLight ? "rgba(173, 130, 45, 0.11)" : "rgba(230, 196, 120, 0.17)");
    grad.addColorStop(Math.max(0.02, Math.min(0.99, sweepFrac)), headCol);
    grad.addColorStop(Math.min(1, sweepFrac + 0.015), "rgba(167, 199, 220, 0)");

    ctx.beginPath();
    for (var x = 0; x <= headX; x += 2) {
      var y = baseY - sampleHeroEcg((x / w) * totalSecAcross) * amp;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.8;
    ctx.lineJoin = "round";
    ctx.stroke();

    var headY = baseY - sampleHeroEcg((headX / w) * totalSecAcross) * amp;
    ctx.beginPath();
    ctx.arc(headX, headY, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = isLight ? "#2F6489" : "#F5DF9E";
    ctx.fill();
    ctx.restore();
  }

  function drawSimEcgCanvas(nowMs, reduced) {
    var canvas = document.getElementById("sim-ecg-canvas");
    if (!canvas || !window.EncorpeiCharts || !window.EncorpeiCharts.drawMonitorEcg) return;
    var isLight = document.documentElement.getAttribute("data-theme") === "light";
    var strokeColor = engine.simColor || (isLight ? "#AD822D" : "#E6C478");
    if (isLight && (strokeColor === "#E8CF96" || strokeColor === "#D9B46B" || strokeColor === "#E6C478")) strokeColor = "#AD822D";
    if (isLight && strokeColor === "#3AD195") strokeColor = "#0D7E5F";

    window.EncorpeiCharts.drawMonitorEcg(canvas, nowMs, {
      bpm: engine.simBpm,
      hrvMs: engine.simHrv || 58,
      strokeColor: strokeColor,
      sweepSec: 4.6,
      showHud: true,
      startTimeMs: engine.startTime,
      reduced: reduced
    });
  }

  function updateLiveHeroBpm(nowMs, reduced) {
    if (reduced) return;
    if (nowMs - engine.lastBeatTick < 2100) return;
    engine.lastBeatTick = nowMs;
    var el = document.getElementById("live-hero-bpm");
    if (!el) return;
    var seq = [58, 59, 58, 57, 58, 60];
    var idx = Math.floor(nowMs / 2100) % seq.length;
    el.textContent = seq[idx] + " bpm";
  }

  function tickEngine(nowMs) {
    if (!engine.running) return;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    drawHeroCanvas(nowMs, reduced);
    drawSimEcgCanvas(nowMs, reduced);
    updateLiveHeroBpm(nowMs, reduced);
    if (!reduced) {
      engine.rafId = window.requestAnimationFrame(tickEngine);
    }
  }

  function startLandingEngine(state) {
    stopLandingEngine();
    var modeKey = (state && state.ui && state.ui.landingPhysioMode) || "treino";
    var mode = window.EncorpeiData && window.EncorpeiData.PHYSIO_SIM_MODES[modeKey];
    engine.simBpm = mode ? mode.bpm : 152;
    engine.simHrv = mode ? mode.hrv : 48;
    engine.simColor = mode ? mode.sensorColor : "#E6C478";
    engine.running = true;
    if (!engine.startTime) engine.startTime = performance.now();
    if (!engine.particles.length) initParticles();

    engine.onMove = function (ev) {
      engine.mouseX = ev.clientX / Math.max(1, window.innerWidth);
      engine.mouseY = ev.clientY / Math.max(1, window.innerHeight);
    };
    window.addEventListener("pointermove", engine.onMove, { passive: true });
    engine.rafId = window.requestAnimationFrame(tickEngine);
  }

  function stopLandingEngine() {
    engine.running = false;
    if (engine.rafId) {
      window.cancelAnimationFrame(engine.rafId);
      engine.rafId = null;
    }
    if (engine.onMove) {
      window.removeEventListener("pointermove", engine.onMove);
      engine.onMove = null;
    }
  }

  /* ==================== 4-SMARTPHONE REAL SCREENS SHOWCASE ==================== */
  function phoneTabBarHtml(activeKey) {
    return (
      '<div class="ph-tabbar">' +
        '<span class="ph-tab-item ' + (activeKey === "hoje" ? "is-act" : "") + '">Hoje</span>' +
        '<span class="ph-tab-item ' + (activeKey === "treinos" ? "is-act" : "") + '">Treinos</span>' +
        '<span class="ph-tab-360 ' + (activeKey === "360" ? "is-act" : "") + '">360°</span>' +
        '<span class="ph-tab-item ' + (activeKey === "nutri" ? "is-act" : "") + '">Nutri</span>' +
        '<span class="ph-tab-item">Mais</span>' +
      '</div>'
    );
  }

  function renderFourPhonesShowcase(state, Data) {
    var p = state.patient;
    var totals = Data.computeNutritionTotals(state);
    var idx = Data.computeClinicalIndices(p);
    var proj = Data.computeWeightGoalProjection(p);
    var readiness = Data.computeReadinessScore(state);
    var waterMl = p.hydration.currentMl;
    var waterGoal = p.hydration.goalMl;
    var waterPct = Math.min(100, Math.round((waterMl / waterGoal) * 100));
    var protPct = Math.min(100, Math.round((totals.protein / p.nutrition.targets.protein) * 100));
    var skin = state.ui.landingPhoneSkin || "mixed";
    var dayKey = state.ui.landingWorkoutDay || "seg";
    var wd = LANDING_WORKOUT_DAYS[dayKey] || LANDING_WORKOUT_DAYS.seg;

    function skinCls(i) {
      if (skin === "dark") return "is-phone-dark";
      if (skin === "light") return "is-phone-light";
      return i === 0 ? "is-phone-dark" : "is-phone-light";
    }

    var ringOffset = (106.8 * (1 - readiness / 100)).toFixed(1);

    var phone1 =
      '<div class="phone-unit">' +
        '<div class="mock-phone"><div class="mock-screen ' + skinCls(0) + '">' +
          '<div class="ph-demo-bar"><span>Demonstração · dados fictícios</span><span>Sair</span></div>' +
          '<div class="ph-body">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;">' +
              '<div><div class="ph-sub">Bom dia,</div><div class="ph-title">' + esc(p.name.split(" ").slice(0, 2).join(" ")) + '</div></div>' +
              '<span class="cv-medallion" style="width:26px;height:26px;"><img src="assets/logos/logo-09.jpg" alt="" /></span>' +
            '</div>' +
            '<div class="ph-card" style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
              '<div>' +
                '<div class="ph-kv-lbl">Prontidão Encorpei</div>' +
                '<div class="ph-kv-val" style="font-size:17px;color:var(--ph-gold);">' + readiness + ' <span style="font-size:10px;color:var(--ph-muted);font-weight:600;">/ 100</span></div>' +
                '<div class="ph-kv-sub">Sono ' + esc(p.wearable.sleepHours) + ' · HRV ' + p.wearable.hrvMs + ' ms</div>' +
              '</div>' +
              '<svg width="42" height="42" viewBox="0 0 44 44" aria-hidden="true">' +
                '<circle cx="22" cy="22" r="17" fill="none" stroke="var(--ph-card2)" stroke-width="4"/>' +
                '<circle cx="22" cy="22" r="17" fill="none" stroke="var(--ph-gold)" stroke-width="4" stroke-linecap="round" stroke-dasharray="106.8" stroke-dashoffset="' + ringOffset + '" transform="rotate(-90 22 22)"/>' +
                '<text x="22" y="25.5" text-anchor="middle" fill="var(--ph-txt)" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="11">' + readiness + '</text>' +
              '</svg>' +
            '</div>' +
            '<div class="ph-grid-2">' +
              '<div class="ph-card"><div class="ph-kv-lbl">FC Repouso</div><div class="ph-kv-val" style="color:var(--ph-ice);">' + p.wearable.restingHr + ' bpm</div><div class="ph-kv-sub">0 FA em 30d</div></div>' +
              '<div class="ph-card"><div class="ph-kv-lbl">HRV Noturna</div><div class="ph-kv-val" style="color:var(--ph-ok);">' + p.wearable.hrvMs + ' ms</div><div class="ph-kv-sub">+6 ms vs 14d</div></div>' +
              '<div class="ph-card">' +
                '<div class="ph-kv-lbl">Hidratação</div>' +
                '<div class="ph-kv-val" id="ph1-water-val">' + waterMl + ' ml</div>' +
                '<div class="ph-kv-sub">' + waterPct + '% da meta</div>' +
                '<button type="button" class="ph-mini-btn" data-action="landing-add-water">+250 ml</button>' +
              '</div>' +
              '<div class="ph-card">' +
                '<div class="ph-kv-lbl">Proteína hoje</div>' +
                '<div class="ph-kv-val" style="color:var(--ph-gold);">' + Math.round(totals.protein) + ' g</div>' +
                '<div class="ph-kv-sub">Meta ' + p.nutrition.targets.protein + ' g · TACO</div>' +
                '<div class="ph-bar-track"><div class="ph-bar-fill" style="width:' + protPct + '%;"></div></div>' +
              '</div>' +
            '</div>' +
            '<div class="ph-card">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">' +
                '<span class="ph-kv-lbl">ECG Derivação I · H9/H59</span><span style="font-size:9px;color:var(--ph-ok);font-weight:700;">Sinusal</span>' +
              '</div>' +
              '<svg width="100%" height="34" viewBox="0 0 220 34" preserveAspectRatio="none" aria-hidden="true">' +
                '<path d="M0 22 H24 Q28 19 32 22 H40 L43 25 L47 5 L51 29 L54 22 H62 Q68 15 74 22 H112 Q116 19 120 22 H128 L131 25 L135 5 L139 29 L142 22 H150 Q156 15 162 22 H220" fill="none" stroke="var(--ph-ice)" stroke-width="1.6" stroke-linejoin="round"/>' +
              '</svg>' +
            '</div>' +
            '<div class="ph-card" style="display:flex;justify-content:space-between;align-items:center;">' +
              '<div><div class="ph-kv-val" style="font-size:11px;margin:0;">Treino A · Peito e Tríceps</div><div class="ph-kv-sub">Teto cardio &lt;= ' + p.trainingHrMax + ' bpm</div></div>' +
              '<span style="font-size:9.5px;color:var(--ph-gold);font-weight:700;">Hoje</span>' +
            '</div>' +
          '</div>' +
          phoneTabBarHtml("hoje") +
        '</div></div>' +
        '<div class="phone-caption"><div class="phone-caption-title">Visão do dia</div><div class="phone-caption-sub">Acompanhe prontidão, ECG e hidratação.</div></div>' +
      '</div>';

    var phone2 =
      '<div class="phone-unit">' +
        '<div class="mock-phone"><div class="mock-screen ' + skinCls(1) + '">' +
          '<div class="ph-demo-bar"><span>Demonstração · dados fictícios</span><span>Sair</span></div>' +
          '<div class="ph-body">' +
            '<div><div class="ph-title">Treinos</div><div class="ph-sub">Programação semanal aberta, cargas e ACWR.</div></div>' +
            '<div class="ph-day-row">' +
              Object.keys(LANDING_WORKOUT_DAYS).map(function (dk) {
                var item = LANDING_WORKOUT_DAYS[dk];
                return '<button type="button" class="ph-day-btn ' + (dayKey === dk ? "is-active" : "") + '" data-action="set-landing-workout-day" data-value="' + dk + '">' + item.short.replace(" ", "<br/>") + '</button>';
              }).join("") +
            '</div>' +
            '<div class="ph-card" style="display:flex;justify-content:space-between;align-items:center;">' +
              '<div><div class="ph-kv-val" style="font-size:11.5px;margin:0;" id="ph2-wk-title">' + esc(wd.title) + '</div><div class="ph-kv-sub">' + esc(wd.meta) + '</div></div>' +
              '<span style="font-size:9.5px;color:var(--ph-ok);font-weight:700;">Ótimo</span>' +
            '</div>' +
            '<div class="ph-card">' +
              wd.items.map(function (ex) {
                return (
                  '<div class="ph-list-row">' +
                    '<div><div style="font-weight:700;color:var(--ph-txt);">' + esc(ex.name) + '</div><div class="ph-kv-sub">' + esc(ex.detail) + '</div></div>' +
                    '<span style="font-size:9px;font-weight:700;color:var(--ph-gold);white-space:nowrap;">' + esc(ex.status) + '</span>' +
                  '</div>'
                );
              }).join("") +
            '</div>' +
            '<div class="ph-card">' +
              '<div style="display:flex;justify-content:space-between;font-size:9.5px;font-weight:700;margin-bottom:5px;"><span>Volume semanal</span><span style="color:var(--ph-ice);">42 séries</span></div>' +
              '<div style="display:flex;flex-direction:column;gap:5px;font-size:9px;color:var(--ph-muted);">' +
                '<div>Peito · 14 séries<div class="ph-bar-track"><div class="ph-bar-fill" style="width:82%;"></div></div></div>' +
                '<div>Costas · 16 séries<div class="ph-bar-track"><div class="ph-bar-fill" style="width:94%;"></div></div></div>' +
                '<div>Pernas · 12 séries<div class="ph-bar-track"><div class="ph-bar-fill" style="width:74%;"></div></div></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          phoneTabBarHtml("treinos") +
        '</div></div>' +
        '<div class="phone-caption"><div class="phone-caption-title">Treinos da semana</div><div class="phone-caption-sub">Registre cargas, séries e volume ACWR.</div></div>' +
      '</div>';

    var phone3 =
      '<div class="phone-unit">' +
        '<div class="mock-phone"><div class="mock-screen ' + skinCls(2) + '">' +
          '<div class="ph-demo-bar"><span>Demonstração · dados fictícios</span><span>Sair</span></div>' +
          '<div class="ph-body">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;">' +
              '<div><div class="ph-title">Nutrição</div><div class="ph-sub">Leitura por foto TACO/TBCA.</div></div>' +
              '<span style="font-size:9.5px;font-weight:700;color:var(--ph-gold);">Prato IA</span>' +
            '</div>' +
            '<div class="ph-grid-2">' +
              '<div class="ph-card"><div class="ph-kv-lbl">Calorias</div><div class="ph-kv-val">' + Math.round(totals.kcal) + '</div><div class="ph-kv-sub">Meta ' + p.nutrition.targets.kcal + ' kcal</div></div>' +
              '<div class="ph-card"><div class="ph-kv-lbl">Proteína</div><div class="ph-kv-val" style="color:var(--ph-gold);">' + Math.round(totals.protein) + ' g</div><div class="ph-kv-sub">' + protPct + '% · Alvo ' + p.nutrition.targets.protein + 'g</div></div>' +
              '<div class="ph-card"><div class="ph-kv-lbl">Carboidratos</div><div class="ph-kv-val" style="color:var(--ph-ice);">' + Math.round(totals.carbs) + ' g</div><div class="ph-kv-sub">Alvo ' + p.nutrition.targets.carbs + ' g</div></div>' +
              '<div class="ph-card"><div class="ph-kv-lbl">Gorduras</div><div class="ph-kv-val" style="color:var(--ph-ok);">' + Math.round(totals.fat) + ' g</div><div class="ph-kv-sub">Alvo ' + p.nutrition.targets.fat + ' g</div></div>' +
            '</div>' +
            '<div class="ph-card" style="display:flex;align-items:center;gap:9px;">' +
              '<img src="assets/meal-salmon.jpg" alt="Salmão e quinoa" style="width:42px;height:42px;border-radius:9px;object-fit:cover;flex-shrink:0;" />' +
              '<div style="min-width:0;"><div style="font-size:10.5px;font-weight:700;color:var(--ph-txt);">Salmão + Quinoa IA</div><div class="ph-kv-sub">48g P · 590 kcal · 12:40</div></div>' +
            '</div>' +
            '<div class="ph-card" style="display:flex;align-items:center;gap:9px;">' +
              '<img src="assets/meal-chicken.jpg" alt="Frango e legumes" style="width:42px;height:42px;border-radius:9px;object-fit:cover;flex-shrink:0;" />' +
              '<div style="min-width:0;"><div style="font-size:10.5px;font-weight:700;color:var(--ph-txt);">Frango + Legumes</div><div class="ph-kv-sub">42g P · 460 kcal · 19:20</div></div>' +
            '</div>' +
            '<div class="ph-card">' +
              '<div style="display:flex;justify-content:space-between;font-size:9.5px;font-weight:700;"><span>Hidratação do dia</span><span id="ph3-water-val" style="color:var(--ph-ice);">' + waterMl + ' / ' + waterGoal + ' ml</span></div>' +
              '<div class="ph-bar-track"><div class="ph-bar-fill" style="width:' + waterPct + '%;"></div></div>' +
            '</div>' +
          '</div>' +
          phoneTabBarHtml("nutri") +
        '</div></div>' +
        '<div class="phone-caption"><div class="phone-caption-title">Nutrição e Prato IA</div><div class="phone-caption-sub">Escaneie refeições pela base TACO/TBCA.</div></div>' +
      '</div>';

    var phone4 =
      '<div class="phone-unit">' +
        '<div class="mock-phone"><div class="mock-screen ' + skinCls(3) + '">' +
          '<div class="ph-demo-bar"><span>Demonstração · dados fictícios</span><span>Sair</span></div>' +
          '<div class="ph-body">' +
            '<div><div class="ph-title">Minha saúde 360°</div><div class="ph-sub">Exames no alvo do médico e longevidade.</div></div>' +
            '<div class="ph-card">' +
              '<div style="font-size:11px;font-weight:800;color:var(--ph-txt);">Pulseira H9/H59 sincronizada</div>' +
              '<div class="ph-kv-sub" style="margin:3px 0 8px;">ECG, HRV, sono e exames integrados com ' + p.careTeam.length + ' especialistas via LGPD.</div>' +
              '<button type="button" class="ph-mini-btn" style="padding:7px 10px;font-size:10px;" data-action="go-login" data-role="patient">Abrir prontuário 360° &rarr;</button>' +
            '</div>' +
            '<div class="ph-grid-2">' +
              '<div class="ph-card"><div class="ph-kv-lbl">Idade biológica</div><div class="ph-kv-val" style="color:var(--ph-gold);">' + idx.bioAge + ' anos</div><div class="ph-kv-sub">' + idx.bioDelta + 'a cronológica</div></div>' +
              '<div class="ph-card"><div class="ph-kv-lbl">Meta DEXA</div><div class="ph-kv-val" style="color:var(--ph-ice);">' + p.weightGoalKg.toFixed(1) + ' kg</div><div class="ph-kv-sub">Hoje ' + p.weightCurrentKg.toFixed(1) + ' · ' + esc(proj.etaDateLabel) + '</div></div>' +
            '</div>' +
            '<div class="ph-card">' +
              '<div class="ph-kv-lbl" style="margin-bottom:3px;">Exames no alvo do médico</div>' +
              '<div class="ph-list-row"><span>ApoB</span><strong style="color:var(--ph-ok);">68 mg/dL · Ótimo</strong></div>' +
              '<div class="ph-list-row"><span>Colesterol LDL</span><strong style="color:var(--ph-gold);">92 · Alvo &lt; 70</strong></div>' +
              '<div class="ph-list-row"><span>HOMA-IR</span><strong style="color:var(--ph-ok);">' + idx.homaIr + ' · Ótimo</strong></div>' +
            '</div>' +
            '<div class="ph-card">' +
              '<div class="ph-kv-lbl">Equipe conectada (RBAC LGPD)</div>' +
              '<div class="ph-kv-sub" style="color:var(--ph-txt);font-weight:600;margin-top:3px;">Dr. Ricardo (Cardio) · Dra. Camila (Nutri) · Prof. Lucas</div>' +
            '</div>' +
          '</div>' +
          phoneTabBarHtml("360") +
        '</div></div>' +
        '<div class="phone-caption"><div class="phone-caption-title">Visão 360° e Exames</div><div class="phone-caption-sub">Conecte biomarcadores e sua equipe médica.</div></div>' +
      '</div>';

    return (
      '<section class="landing-section-wide" id="telas">' +
        '<div class="showcase-head">' +
          '<div><h2 class="landing-h2">Explore o aplicativo.<br/><span class="saude-grad">De verdade.</span></h2></div>' +
          '<div class="showcase-head-right">' +
            '<p>Conheça as telas reais que ajudam você a acompanhar sua saúde, treinos, nutrição e exames todos os dias.</p>' +
            '<div class="segmented" style="flex-wrap:nowrap;" role="tablist" aria-label="Estilo visual das telas dos smartphones">' +
              '<button type="button" class="segmented-btn ' + (skin === "mixed" ? "is-active" : "") + '" data-action="set-landing-phone-skin" data-value="mixed">Misto</button>' +
              '<button type="button" class="segmented-btn ' + (skin === "dark" ? "is-active" : "") + '" data-action="set-landing-phone-skin" data-value="dark">Escuro</button>' +
              '<button type="button" class="segmented-btn ' + (skin === "light" ? "is-active" : "") + '" data-action="set-landing-phone-skin" data-value="light">Claro</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="phones-grid-4">' + phone1 + phone2 + phone3 + phone4 + '</div>' +
        '<div class="showcase-foot">' +
          '<span>Telas reais do aplicativo Encorpei Saúde com dados fictícios.</span>' +
          '<button type="button" class="showcase-demo-link" data-action="go-login" data-role="patient">Explorar demonstração interativa &#8599;</button>' +
        '</div>' +
      '</section>'
    );
  }

  /* ==================== LANDING PAGE V8.0 ==================== */
  function renderLanding(state, Data, Charts) {
    var s = state;
    var p = s.patient;
    var idx = Data.computeClinicalIndices(p);
    var totals = Data.computeNutritionTotals(s);
    var proj = Data.computeWeightGoalProjection(p);
    var physioKey = s.ui.landingPhysioMode || "treino";
    var physio = Data.PHYSIO_SIM_MODES[physioKey] || Data.PHYSIO_SIM_MODES.treino;
    var spec = s.ui.landingSpecialty || "cardiologista";
    var rbac = Data.SPECIALTY_RBAC[spec];
    var spMeta = s.specialties[spec];
    var closingRole = s.ui.landingClosingRole || "patient";

    var navHtml =
      '<header class="landing-nav" id="landing-nav">' +
        '<div class="landing-nav-inner">' +
          '<button type="button" class="landing-brand" data-action="go-landing">' +
            brandMarkSvg(34) +
            '<span class="landing-brand-title">' + brandWordmarkHtml(s.clinic.name) + '</span>' +
          '</button>' +
          '<nav class="landing-links" aria-label="Navegação da página">' +
            '<a class="landing-link" href="#telas">O aplicativo</a>' +
            '<a class="landing-link" href="#pulseira">Pulseira H9/H59</a>' +
            '<a class="landing-link" href="#clinicas">Para médicos</a>' +
            '<a class="landing-link" href="#seguranca">Segurança</a>' +
          '</nav>' +
          '<div class="landing-nav-actions">' +
            themeSwitchHtml(s.ui.theme) +
            '<button type="button" class="btn btn-primary btn-sm" data-action="go-login">Entrar</button>' +
          '</div>' +
        '</div>' +
      '</header>';

    var heroHtml =
      '<section class="landing-hero">' +
        '<canvas id="hero-bio-canvas" class="hero-bio-canvas" aria-hidden="true"></canvas>' +
        '<div class="landing-hero-inner">' +
          '<h1 class="hero-display">Seja o CEO da sua própria <span class="saude-grad">saúde.</span></h1>' +
          '<p class="hero-sub">Pulseira H9/H59, leitura de pratos por foto, exames no alvo do seu médico e acompanhamento clínico contínuo.</p>' +
          '<div class="hero-cta-wrap">' +
            '<button type="button" class="btn btn-primary btn-lg" data-action="go-login" data-role="patient">Entrar na plataforma</button>' +
          '</div>' +
          '<div class="hero-living-stage">' +
            '<div class="hero-card-stack">' +
              '<div class="live-card">' +
                '<div class="live-card-head"><span class="live-card-title">Batimento e ECG</span><span class="delta-up tabular" style="font-size:0.8125rem;">0 FA (30d)</span></div>' +
                '<div class="bpm-heart-beat"><span class="bpm-heart-icon" style="color:var(--ice);">' + heartIconSvg() + '</span><span class="live-card-val" id="live-hero-bpm">' + p.wearable.restingHr + ' bpm</span></div>' +
                '<div class="live-card-sub tabular">HRV ' + p.wearable.hrvMs + ' ms · SpO2 ' + p.wearable.spo2 + '% · Sono ' + p.wearable.sleepHours + '</div>' +
              '</div>' +
              '<div class="live-card">' +
                '<div class="live-card-head"><span class="live-card-title">Prato escaneado por IA</span><span class="text-gold tabular" style="font-size:0.8125rem;">TACO/TBCA</span></div>' +
                '<div style="display:flex;align-items:center;gap:12px;">' +
                  '<div class="scan-photo-wrap"><img src="assets/meal-salmon.jpg" alt="Prato fotografado de salmão e quinoa"><div class="scan-beam"></div></div>' +
                  '<div style="min-width:0;flex:1;"><div class="live-card-val" style="font-size:1.15rem;">' + Math.round(totals.protein) + ' / ' + p.nutrition.targets.protein + 'g</div><div class="live-card-sub tabular">Proteína hoje · ' + Math.round(totals.kcal) + ' kcal</div></div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="hero-band-stage">' +
              '<img class="hero-band-img" src="' + themedAsset("assets/landing-hero-wristband.jpg", s.ui.theme) + '" alt="Pulseira biométrica H9/H59 em titânio preto e ouro champagne">' +
              '<div class="hero-band-aura" aria-hidden="true"></div>' +
              '<div class="hero-band-caption">' +
                '<div><div class="hero-band-name">Pulseira Biométrica H9 / H59</div><div class="hero-band-meta">Coleta contínua 24h · FC, HRV, ECG, SpO2, sono e esforço</div></div>' +
                '<div class="hero-band-bat tabular">' + p.wearable.battery + '% bateria</div>' +
              '</div>' +
            '</div>' +
            '<div class="hero-card-stack">' +
              '<div class="live-card">' +
                '<div class="live-card-head"><span class="live-card-title">Idade biológica e meta</span><span class="delta-up tabular" style="font-size:0.8125rem;">' + idx.bioDelta + ' anos</span></div>' +
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">' +
                  '<div><div class="live-card-val text-gold">' + idx.bioAge + ' anos</div><div class="live-card-sub tabular">Peso ' + p.weightCurrentKg.toFixed(1) + ' -> ' + p.weightGoalKg.toFixed(1) + ' kg · ' + esc(proj.etaDateLabel) + '</div></div>' +
                  Charts.renderReadinessRing(Data.computeReadinessScore(s), 64) +
                '</div>' +
              '</div>' +
              '<div class="live-card">' +
                '<div class="live-card-head"><span class="live-card-title">Equipe sincronizada</span><span class="tabular" style="font-size:0.8125rem;color:var(--ice);font-weight:700;">5 especialistas</span></div>' +
                '<div class="live-card-val" style="font-size:1.05rem;">Dr. Ricardo Mendes</div>' +
                '<div class="live-card-sub tabular">MRPA 122x78 (TIR ' + p.cardiology.tirMrpaPct + '%) · Teto treino &lt;= ' + p.trainingHrMax + ' bpm</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    var tickerItems = [
      "<strong>Pulseira H9/H59</strong> · Telemetria 24h",
      "<strong>ECG Derivação I</strong> · Ritmo Sinusal · 0 FA",
      "<strong>Idade Biológica</strong> · " + idx.bioAge + " anos (" + idx.bioDelta + "a)",
      "<strong>HOMA-IR</strong> · " + idx.homaIr + " (Ótimo)",
      "<strong>Relação TG/HDL</strong> · " + idx.tgHdl,
      "<strong>Scanner de Pratos IA</strong> · Base TACO/TBCA",
      "<strong>70 Aparelhos de Academia</strong> · ACWR " + p.performance.acwr,
      "<strong>Densitometria DEXA IA</strong> · Projeção da Meta",
      "<strong>LGPD Art. 11</strong> · RBAC por Especialidade",
      "<strong>CFM 2.454/2026</strong> · IA Assistiva Zero-PII"
    ];
    var tickerRow = tickerItems.map(function (it) { return '<span class="telemetry-item"><span class="telemetry-sep"></span>' + it + '</span>'; }).join("");
    var marqueeHtml = '<div class="telemetry-marquee" aria-hidden="true"><div class="telemetry-track">' + tickerRow + tickerRow + '</div></div>';

    var phonesShowcaseHtml = renderFourPhonesShowcase(s, Data);

    var physioHtml =
      '<section class="landing-section" id="pulseira">' +
        '<div class="landing-section-head">' +
          '<h2 class="landing-h2">Veja a Pulseira H9/H59 reagir ao seu corpo em tempo real.</h2>' +
          '<p class="landing-lead">Alterne os momentos do dia abaixo e observe o osciloscópio de ECG acelerar ou desacelerar ao vivo, atualizando simultaneamente o aplicativo do paciente e o painel do médico.</p>' +
        '</div>' +
        '<div class="physio-grid">' +
          '<div class="band-showcase-col">' +
            '<div class="band-showcase-frame">' +
              '<img src="' + themedAsset("assets/landing-band-macro.jpg", s.ui.theme) + '" alt="Sensores ópticos PPG e SpO2 da pulseira H9/H59">' +
              '<div class="band-sensor-overlay" style="--sim-color:' + physio.sensorColor + ';"></div>' +
              '<div class="band-showcase-foot">' +
                '<div class="band-foot-title">Sensor Óptico H9 / H59 · ' + esc(physio.label) + ' (' + esc(physio.time) + ')</div>' +
                '<div class="band-foot-sub">' + esc(physio.status) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="segmented" role="group" aria-label="Simular momento fisiológico do dia">' +
              Object.keys(Data.PHYSIO_SIM_MODES).map(function (mk) {
                return '<button type="button" class="segmented-btn ' + (physioKey === mk ? "is-active" : "") + '" data-action="set-landing-physio" data-value="' + mk + '">' + esc(Data.PHYSIO_SIM_MODES[mk].label) + '</button>';
              }).join("") +
            '</div>' +
          '</div>' +
          '<div class="physio-monitor">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">' +
              '<div><strong style="font-family:var(--font-display);font-size:1rem;">Osciloscópio ECG ao vivo · ' + esc(physio.label) + '</strong><div class="section-meta">Frequência cardíaca gerada em tempo real no ritmo fisiológico selecionado</div></div>' +
              '<span class="tabular" style="font-family:var(--font-display);font-weight:800;font-size:1.15rem;color:' + physio.sensorColor + ';">' + physio.bpm + ' bpm</span>' +
            '</div>' +
            '<div class="sim-ecg-wrap"><canvas id="sim-ecg-canvas" class="sim-ecg-canvas" aria-label="Traçado ECG em tempo real"></canvas></div>' +
            '<div class="physio-kpi-row">' +
              '<div><div class="metric-label">Frequência cardíaca</div><div class="metric-value tabular" style="color:' + physio.sensorColor + ';">' + physio.bpm + ' bpm</div></div>' +
              '<div><div class="metric-label">Variabilidade HRV</div><div class="metric-value tabular">' + physio.hrv + ' ms</div></div>' +
              '<div><div class="metric-label">Oxigenação · Calorias</div><div class="metric-value tabular">' + physio.spo2 + '% · ' + physio.kcal + '</div></div>' +
            '</div>' +
            '<div class="physio-sync-pair">' +
              '<div class="physio-sync-box"><div class="physio-sync-title">No App do Paciente</div><p class="physio-sync-text">' + esc(physio.patientCard) + '</p></div>' +
              '<div class="physio-sync-box"><div class="physio-sync-title">No Painel Saúde do Profissional</div><p class="physio-sync-text">' + esc(physio.doctorCard) + '</p></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    var unboxingHtml =
      '<section class="landing-section">' +
        '<div class="unboxing-grid">' +
          '<div class="unboxing-photo">' +
            '<img src="assets/stationery/papelaria-caixa-h9.jpg" alt="Caixa rígida Midnight Navy Encorpei Saúde com emblema Coroa Vital 360° e pulseira biométrica H9/H59">' +
          '</div>' +
          '<div>' +
            '<h2 class="landing-h2">Hardware sem distrações, projetado para uso contínuo.</h2>' +
            '<p class="landing-lead">Sem tela para roubar sua atenção e sem recargas diárias. A pulseira H9/H59 trabalha em silêncio no seu pulso e entrega dados clínicos limpos para você e sua equipe.</p>' +
            '<div class="spec-rows">' +
              '<div class="spec-row"><strong style="font-family:var(--font-display);font-size:0.95rem;">Até 14 dias de autonomia em titânio leve</strong><span class="section-meta">Confortável para dormir, nadar e treinar com carga pesada sem tirar do pulso.</span></div>' +
              '<div class="spec-row"><strong style="font-family:var(--font-display);font-size:0.95rem;">Leitura óptica contínua e ECG sob demanda</strong><span class="section-meta">Frequência cardíaca, HRV noturna, SpO2, estágios do sono e carga cardiovascular.</span></div>' +
              '<div class="spec-row"><strong style="font-family:var(--font-display);font-size:0.95rem;">Ecossistema aberto com seus dispositivos</strong><span class="section-meta">Sincronia nativa com Pulseira H9/H59, Apple Health, Garmin, Oura e Whoop.</span></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    var doctorHtml =
      '<section class="landing-section" id="clinicas">' +
        '<div class="landing-section-head">' +
          '<h2 class="landing-h2">O médico analisa toda a evolução do paciente antes da consulta começar.</h2>' +
          '<p class="landing-lead">Uma plataforma dedicada exclusivamente aos profissionais de saúde: carteira triada por risco, prontuário vivo 360 graus, alvos laboratoriais próprios e privacidade clínica por especialidade.</p>' +
        '</div>' +
        '<div class="doctor-photo-frame">' +
          '<img class="doctor-hero-img" src="' + themedAsset("assets/landing-doctor-panel.jpg", s.ui.theme) + '" alt="Médico sentado na cadeira analisando o Painel Saúde com os pacientes em tempo real no monitor grande">' +
        '</div>' +
        '<div class="doctor-cards-deck">' +
          '<div class="live-card"><div class="live-card-title text-gold">Semáforo de Risco em Tempo Real</div><div class="live-card-sub">Roberto Alves (MRPA 146x92 mmHg) e Mariana Silva (perda magra em GLP-1) sobem ao topo automaticamente.</div></div>' +
          '<div class="live-card"><div class="live-card-title text-gold">Briefing Pré-Consulta IA (CFM)</div><div class="live-card-sub">Síntese de 30 dias de ECG, sono, exames e adesão medicamentosa sem PII, pronta para validação humana.</div></div>' +
          '<div class="live-card"><div class="live-card-title text-gold">Alvos Próprios + Sincronia Total</div><div class="live-card-sub">Cardio fixa teto de 158 bpm e LDL &lt; 70; Nutri ajusta proteína; Personal recebe limites sem ver dados sigilosos.</div></div>' +
        '</div>' +
        '<div class="rbac-showcase" id="especialidades">' +
          '<div>' +
            '<h3 style="font-family:var(--font-display);font-size:1.3rem;font-weight:800;">Cada especialidade vê apenas o que compete ao seu conselho (RBAC LGPD)</h3>' +
            '<p class="landing-lead" style="margin-top:6px;">Clique nas especialidades abaixo para ver a adaptação real do Painel Saúde. Um Personal Trainer não visualiza arritmias ou exames de sangue, mas opera em sintonia com o Cardio e a Fisioterapia.</p>' +
          '</div>' +
          '<div class="segmented" role="group" aria-label="Simular visão por especialidade">' +
            Object.keys(s.specialties).map(function (k) {
              return '<button type="button" class="segmented-btn ' + (spec === k ? "is-active" : "") + '" data-action="set-landing-specialty" data-value="' + k + '">' + esc(s.specialties[k].label) + '</button>';
            }).join("") +
          '</div>' +
          '<div class="rbac-columns">' +
            '<div>' +
              '<div class="rbac-col-heading">' + esc(spMeta.label) + ' · ' + esc(spMeta.doctorName) + ' (' + esc(spMeta.doctorReg) + ')</div>' +
              '<p class="section-meta" style="margin-bottom:12px;">' + esc(rbac.focusSummary) + '</p>' +
              '<ul class="rbac-list">' +
                rbac.allowedTabs.map(function (t) { return '<li><span>' + esc(t.label) + '</span><span class="delta-up">Liberado</span></li>'; }).join("") +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<div class="rbac-col-heading">Ocultado automaticamente pela LGPD</div>' +
              '<p class="section-meta" style="margin-bottom:12px;">Protegido pelo princípio de necessidade clínica:</p>' +
              '<ul class="rbac-list">' +
                rbac.hiddenByLgpd.map(function (item) { return '<li><span>' + esc(item) + '</span><span class="delta-warn">Bloqueado</span></li>'; }).join("") +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    var securityHtml =
      '<section class="landing-section" id="seguranca">' +
        '<div class="landing-section-head">' +
          '<h2 class="landing-h2">Segurança clínica e hardware prontos para escala.</h2>' +
          '<p class="landing-lead">Arquitetura desenhada para clínicas exigentes no Brasil, unindo conformidade regulatória, contas isoladas e integração direta com pulseiras e wearables.</p>' +
        '</div>' +
        '<div class="compliance-grid">' +
          '<div class="compliance-item"><h3 class="compliance-title">LGPD e controle granular</h3><p class="compliance-text">Consentimento explícito por profissional e por categoria de dado, com auditoria completa e revogação imediata.</p></div>' +
          '<div class="compliance-item"><h3 class="compliance-title">Resolução CFM 2.454/2026</h3><p class="compliance-text">IA estritamente assistiva com prompts Zero-PII e validação médica obrigatória registrada no prontuário.</p></div>' +
          '<div class="compliance-item"><h3 class="compliance-title">ANVISA RDC 657 e 751</h3><p class="compliance-text">Separação técnica entre tendência óptica de pulseira e MRPA validado em manguito, com emergência 192 fora de fila.</p></div>' +
          '<div class="compliance-item"><h3 class="compliance-title">Pulseira H9/H59 e Wearables</h3><p class="compliance-text">Conexão nativa com a Pulseira H9/H59, Apple HealthKit, Google Health Connect, Garmin, Oura e Whoop.</p></div>' +
        '</div>' +
      '</section>';

    var closingHtml =
      '<section class="landing-closing">' +
        '<span class="cv-auto-wrap"><img class="cv-blend" src="assets/logos/logo-09.jpg" alt="Coroa Vital 360°" width="82" height="82" style="width:82px;height:82px;"></span>' +
        '<div style="font-family:var(--font-display);font-size:1.35rem;font-weight:800;letter-spacing:-0.025em;">' + brandWordmarkHtml(s.clinic.name) + '</div>' +
        '<h2 class="landing-h2">Entre agora e experimente as duas plataformas integradas.</h2>' +
        '<p class="landing-lead" style="margin-top:0;max-width:54ch;">Escolha seu perfil abaixo para abrir o portal de login e testar tanto a visão do Paciente quanto o Painel Saúde no Desktop e no Celular.</p>' +
        '<div class="segmented" role="group" aria-label="Escolher tipo de acesso">' +
          '<button type="button" class="segmented-btn ' + (closingRole === "patient" ? "is-active" : "") + '" data-action="set-landing-closing-role" data-value="patient">Sou Paciente</button>' +
          '<button type="button" class="segmented-btn ' + (closingRole === "pro" ? "is-active" : "") + '" data-action="set-landing-closing-role" data-value="pro">Sou Profissional de Saúde</button>' +
        '</div>' +
        '<button type="button" class="btn btn-primary btn-lg" data-action="go-login-closing">Continuar para o login</button>' +
      '</section>';

    var footerHtml =
      '<footer class="landing-footer">' +
        '<div style="display:flex;align-items:center;gap:10px;">' + brandMarkSvg(26) + '<span><strong>' + brandWordmarkHtml(s.clinic.name) + '</strong> · Pulseira H9/H59, App do Paciente e Painel Saúde Multidisciplinar.</span></div>' +
        '<button type="button" class="footer-link-btn" data-action="go-plan">Ver Mapa Executivo e Simulador MRR</button>' +
      '</footer>';

    return navHtml + '<main>' + heroHtml + marqueeHtml + phonesShowcaseHtml + physioHtml + unboxingHtml + doctorHtml + securityHtml + closingHtml + '</main>' + footerHtml;
  }

  /* ==================== PREMIUM DUAL LOGIN PORTAL ==================== */
  function renderLogin(state, Data) {
    var s = state;
    var role = s.ui.loginRole || "patient";
    var spec = s.ui.loginSpecialty || "cardiologista";
    var sp = s.specialties[spec];
    var rbac = Data.SPECIALTY_RBAC[spec];
    var demoP = Data.DEMO_ACCOUNTS.patient;
    var demoPro = Data.DEMO_ACCOUNTS.pro[spec];
    var passType = s.ui.loginShowPassword ? "text" : "password";
    var idx = Data.computeClinicalIndices(s.patient);

    var visualTitle = role === "patient"
      ? "Seu centro de comando pessoal de longevidade."
      : "Painel Saúde adaptado ao seu conselho clínico.";
    var visualSub = role === "patient"
      ? "Acompanhe batimentos da pulseira H9/H59, refeições por foto, treinos prescritos, evolução corporal e exames no alvo do seu médico."
      : "Você entrará como " + sp.doctorName + " (" + sp.label + " · " + sp.doctorReg + "). " + rbac.focusSummary;

    var visualMetaHtml = role === "patient"
      ? '<div class="login-visual-meta"><div><div class="login-meta-label">Idade biológica atual</div><div class="login-meta-val">' + idx.bioAge + ' anos (' + idx.bioDelta + 'a)</div></div><div><div class="login-meta-label">Equipe conectada</div><div class="login-meta-val">' + s.patient.careTeam.length + ' especialistas · LGPD</div></div></div>'
      : '<div class="login-visual-meta"><div><div class="login-meta-label">Conselho e segurança</div><div class="login-meta-val">' + esc(sp.doctorReg) + ' · MFA AAL2</div></div><div><div class="login-meta-label">Escopo RBAC ativo</div><div class="login-meta-val">' + rbac.allowedTabs.length + ' abas clínicas liberadas</div></div></div>';

    var formHtml = "";
    if (role === "patient") {
      formHtml =
        '<form class="login-form" id="login-patient-form">' +
          '<div class="field-group"><label class="field-label" for="login-p-email">E-mail ou CPF</label><input id="login-p-email" name="email" type="text" class="login-input" value="' + esc(demoP.email) + '" autocomplete="username" required></div>' +
          '<div class="field-group"><label class="field-label" for="login-p-pass">Senha</label><div class="login-pass-wrap"><input id="login-p-pass" name="password" type="' + passType + '" class="login-input" value="' + esc(demoP.pass) + '" autocomplete="current-password" required><button type="button" class="login-pass-toggle" data-action="toggle-login-pass">' + (s.ui.loginShowPassword ? "Ocultar" : "Mostrar") + '</button></div></div>' +
          '<label class="check-row hide-mobile" style="margin-top:2px;"><input type="checkbox" class="check-box" id="login-mobile-check" ' + (s.ui.loginStartMobile ? "checked" : "") + '><span class="section-meta">Abrir direto na visualização de Celular</span></label>' +
          '<button type="submit" class="btn btn-primary login-submit-btn">Entrar no App do Paciente</button>' +
        '</form>' +
        '<div class="login-aux-links"><button type="button" class="login-text-btn" data-action="open-invite-code">Primeiro acesso com código do médico</button><button type="button" class="login-text-btn" data-action="open-forgot-pass">Recuperar senha</button></div>';
    } else {
      formHtml =
        '<form class="login-form" id="login-pro-form">' +
          '<div class="field-group"><label class="field-label" for="login-specialty-select">Especialidade e conta clínica</label><select id="login-specialty-select" class="login-input">' +
            Object.keys(s.specialties).map(function (k) {
              var spItem = s.specialties[k];
              return '<option value="' + k + '" ' + (k === spec ? "selected" : "") + '>' + esc(spItem.label) + ' · ' + esc(spItem.doctorName) + ' (' + esc(spItem.doctorReg) + ')</option>';
            }).join("") +
          '</select></div>' +
          '<div class="field-group"><label class="field-label" for="login-pro-email">E-mail profissional</label><input id="login-pro-email" name="email" type="email" class="login-input" value="' + esc(demoPro.email) + '" autocomplete="username" required></div>' +
          '<div class="grid-2"><div class="field-group"><label class="field-label" for="login-pro-reg">Registro profissional</label><input id="login-pro-reg" name="reg" type="text" class="login-input tabular" value="' + esc(demoPro.reg) + '" required></div><div class="field-group"><label class="field-label" for="login-pro-mfa">Código MFA AAL2</label><input id="login-pro-mfa" name="mfa" type="text" class="login-input login-mfa-input" value="' + esc(demoPro.mfa) + '" required></div></div>' +
          '<div class="field-group"><label class="field-label" for="login-pro-pass">Senha clínica</label><div class="login-pass-wrap"><input id="login-pro-pass" name="password" type="' + passType + '" class="login-input" value="' + esc(demoPro.pass || "123456") + '" autocomplete="current-password" required><button type="button" class="login-pass-toggle" data-action="toggle-login-pass">' + (s.ui.loginShowPassword ? "Ocultar" : "Mostrar") + '</button></div></div>' +
          '<label class="check-row hide-mobile" style="margin-top:2px;"><input type="checkbox" class="check-box" id="login-mobile-check" ' + (s.ui.loginStartMobile ? "checked" : "") + '><span class="section-meta">Abrir Painel Saúde no modo Celular</span></label>' +
          '<button type="submit" class="btn btn-primary login-submit-btn">Entrar no Painel Saúde</button>' +
        '</form>' +
        '<div class="login-aux-links"><button type="button" class="login-text-btn" data-action="open-clinic-onboarding">Credenciar minha clínica</button><button type="button" class="login-text-btn" data-action="open-forgot-pass">Recuperar senha</button></div>';
    }

    return (
      '<div class="login-shell">' +
        '<aside class="login-visual">' +
          '<img class="login-visual-img" src="' + themedAsset("assets/login-editorial.jpg", s.ui.theme) + '" alt="Atrium arquitetural Encorpei Saúde">' +
          '<div class="login-visual-scrim" aria-hidden="true"></div>' +
          '<div class="login-visual-top"><button type="button" class="login-back-btn" data-action="go-landing">← Voltar ao site</button><span class="login-visual-brand" style="display:inline-flex;align-items:center;gap:8px;">' + brandMarkSvg(26) + '<span>' + brandWordmarkHtml(s.clinic.name) + '</span></span></div>' +
          '<div class="login-visual-bottom"><h2 class="login-visual-title">' + esc(visualTitle) + '</h2><p class="login-visual-sub">' + esc(visualSub) + '</p>' + visualMetaHtml + '</div>' +
        '</aside>' +
        '<main class="login-panel">' +
          '<div class="login-panel-top"><button type="button" class="btn btn-subtle btn-sm login-mobile-back" data-action="go-landing">← Site</button>' + themeSwitchHtml(s.ui.theme) + '</div>' +
          '<div class="login-vault">' +
            '<div class="login-brand-stack">' +
              '<span class="cv-auto-wrap"><img class="cv-blend" src="assets/logos/logo-09.jpg" alt="Coroa Vital 360°" width="70" height="70" style="width:70px;height:70px;"></span>' +
              '<h1 class="login-heading" style="text-align:center;">' + brandWordmarkHtml(s.clinic.name) + '</h1>' +
              '<p class="login-sub" style="text-align:center;">Acesso de teste (Paciente e Profissional): <strong>teste@teste.com.br</strong> · Senha: <strong>123456</strong></p>' +
            '</div>' +
            '<div class="login-role-switch" role="tablist" aria-label="Tipo de acesso">' +
              '<button type="button" role="tab" class="login-role-btn ' + (role === "patient" ? "is-active" : "") + '" aria-selected="' + (role === "patient" ? "true" : "false") + '" data-action="set-login-role" data-value="patient">Acesso do Paciente</button>' +
              '<button type="button" role="tab" class="login-role-btn ' + (role === "pro" ? "is-active" : "") + '" aria-selected="' + (role === "pro" ? "true" : "false") + '" data-action="set-login-role" data-value="pro">Acesso do Profissional</button>' +
            '</div>' +
            formHtml +
          '</div>' +
          '<div class="login-panel-foot">Acesso protegido por criptografia, LGPD Art. 11 e auditoria clínica.</div>' +
        '</main>' +
      '</div>'
    );
  }

  function renderPlanStandalone(state, innerPlanHtml) {
    return (
      '<header class="plan-standalone-bar"><div class="plan-standalone-inner"><div style="display:flex;align-items:center;gap:12px;"><button type="button" class="btn btn-subtle btn-sm" data-action="go-landing">← Voltar ao site</button>' + brandMarkSvg(26) + '<strong style="font-family:var(--font-display);font-size:0.95rem;">' + brandWordmarkHtml(state.clinic.name) + ' · Plano Executivo</strong></div><div style="display:flex;align-items:center;gap:10px;">' + themeSwitchHtml(state.ui.theme) + '<button type="button" class="btn btn-primary btn-sm" data-action="go-login">Entrar na plataforma</button></div></div></header>' +
      '<main class="plan-standalone-body">' + innerPlanHtml + '</main>'
    );
  }

  window.EncorpeiPortal = {
    renderLanding: renderLanding,
    renderLogin: renderLogin,
    renderPlanStandalone: renderPlanStandalone,
    startLandingEngine: startLandingEngine,
    stopLandingEngine: stopLandingEngine
  };
})();
