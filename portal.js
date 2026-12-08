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
    simColor: "#E8CF96",
    lastBeatTick: 0,
    onMove: null
  };

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  function themedAsset(path, theme) {
    return theme === "light" ? path.replace(/\.jpg$/, "-light.jpg") : path;
  }

  function brandMarkSvg() {
    return (
      '<span class="brand-mark" aria-hidden="true">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none">' +
          '<rect x="2" y="2" width="20" height="20" rx="6" fill="currentColor" opacity="0.14"/>' +
          '<path d="M5.5 12.5H9L11 8L13.5 16L15.5 12.5H18.5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg>' +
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
    for (var i = 0; i < 24; i++) {
      engine.particles.push({
        x: Math.random(),
        y: Math.random(),
        r: 1.1 + Math.random() * 1.8,
        vx: (Math.random() - 0.5) * 0.00018,
        vy: -0.00012 - Math.random() * 0.00022,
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
    var goldCol = isLight ? "rgba(196, 154, 71, 0.36)" : "rgba(232, 207, 150, 0.32)";
    var okCol = isLight ? "rgba(13, 122, 95, 0.34)" : "rgba(58, 209, 149, 0.38)";
    var headCol = isLight ? "#0D7A5F" : "#3AD195";

    // Subtle floating telemetry particles
    for (var i = 0; i < engine.particles.length; i++) {
      var pt = engine.particles[i];
      if (!reduced) {
        pt.x += pt.vx;
        pt.y += pt.vy;
        if (pt.y < -0.02) { pt.y = 1.02; pt.x = Math.random(); }
        if (pt.x < -0.02) pt.x = 1.02;
        if (pt.x > 1.02) pt.x = -0.02;
      }
      var px = pt.x * w + (engine.mouseX - 0.5) * 18;
      var py = pt.y * h + (engine.mouseY - 0.5) * 12;
      ctx.beginPath();
      ctx.arc(px, py, pt.r, 0, Math.PI * 2);
      ctx.fillStyle = pt.gold ? goldCol : okCol;
      ctx.fill();
    }

    // Sweeping live physiological ECG Lead I beam across hero background
    var elapsedSec = (nowMs - engine.startTime) / 1000;
    var sweepPeriod = 7.2;
    var sweepFrac = reduced ? 0.72 : (elapsedSec % sweepPeriod) / sweepPeriod;
    var headX = sweepFrac * w;
    var baseY = Math.min(h * 0.48, 305);
    var amp = 30;
    var totalSecAcross = Math.max(4.5, w / 220);

    var grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, "rgba(232, 207, 150, 0.05)");
    grad.addColorStop(Math.max(0.01, Math.min(0.99, sweepFrac - 0.28)), isLight ? "rgba(196, 154, 71, 0.16)" : "rgba(232, 207, 150, 0.18)");
    grad.addColorStop(Math.max(0.01, Math.min(0.99, sweepFrac)), headCol);
    grad.addColorStop(Math.min(1, sweepFrac + 0.015), "rgba(58, 209, 149, 0.0)");

    ctx.beginPath();
    var step = 2;
    for (var x = 0; x <= headX; x += step) {
      var secAtX = (x / w) * totalSecAcross;
      var y = baseY - sampleHeroEcg(secAtX) * amp;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.9;
    ctx.lineJoin = "round";
    ctx.stroke();

    // Glowing phosphor comet head
    var headY = baseY - sampleHeroEcg((headX / w) * totalSecAcross) * amp;
    ctx.beginPath();
    ctx.arc(headX, headY, 3.6, 0, Math.PI * 2);
    ctx.fillStyle = headCol;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(headX, headY, 10, 0, Math.PI * 2);
    ctx.fillStyle = isLight ? "rgba(13, 122, 95, 0.16)" : "rgba(58, 209, 149, 0.24)";
    ctx.fill();

    ctx.restore();
  }

  function drawSimEcgCanvas(nowMs, reduced) {
    var canvas = document.getElementById("sim-ecg-canvas");
    if (!canvas || !window.EncorpeiCharts || !window.EncorpeiCharts.drawMonitorEcg) return;
    var isLight = document.documentElement.getAttribute("data-theme") === "light";
    var strokeColor = engine.simColor || (isLight ? "#C49A47" : "#E8CF96");
    if (isLight && (strokeColor === "#E8CF96" || strokeColor === "#D9B46B")) strokeColor = "#C49A47";
    if (isLight && strokeColor === "#3AD195") strokeColor = "#0D7A5F";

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
    engine.simColor = mode ? mode.sensorColor : "#E8CF96";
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

  /* ==================== FLOATING INTERACTIVE PHONE SCREEN ==================== */
  function renderFloatingPhoneBody(state, Data) {
    var p = state.patient;
    var tab = state.ui.landingPhoneTab || "hoje";
    var waterMl = state.ui.landingWaterMl || p.hydration.currentMl;
    var waterPct = Math.min(100, Math.round((waterMl / p.hydration.goalMl) * 100));
    var totals = Data.computeNutritionTotals(state);
    var idx = Data.computeClinicalIndices(p);

    if (tab === "prato") {
      return (
        '<div style="display:flex;align-items:center;gap:10px;">' +
          '<div class="scan-photo-wrap"><img src="assets/meal-salmon.jpg" alt="Salmão escaneado"><div class="scan-beam"></div></div>' +
          '<div style="min-width:0;flex:1;"><strong style="font-size:0.84375rem;">Salmão + Quinoa IA</strong><div class="section-meta tabular">48g P · 590 kcal</div></div>' +
        '</div>' +
        '<div style="display:flex;justify-content:space-between;font-size:0.8125rem;padding-top:6px;border-top:1px solid var(--border);"><span>Consolidado hoje</span><strong class="text-gold tabular">' + Math.round(totals.protein) + '/' + p.nutrition.targets.protein + 'g P</strong></div>'
      );
    }

    if (tab === "treino") {
      return (
        '<div style="display:flex;flex-direction:column;gap:6px;">' +
          '<div style="display:flex;justify-content:space-between;font-size:0.84375rem;"><strong>Treino A · Peito e Tríceps</strong><span class="delta-up tabular">PR +25%</span></div>' +
          '<div class="section-meta">Supino Inclinado Halteres · 4x10 · 34 kg</div>' +
          '<div style="display:flex;justify-content:space-between;font-size:0.8125rem;padding-top:6px;border-top:1px solid var(--border);"><span>Teto Cardio</span><strong class="text-gold tabular"><= ' + p.trainingHrMax + ' bpm · ACWR ' + p.performance.acwr + '</strong></div>' +
        '</div>'
      );
    }

    if (tab === "exames") {
      return (
        '<div style="display:flex;flex-direction:column;gap:6px;">' +
          '<div style="display:flex;justify-content:space-between;font-size:0.84375rem;"><strong>Colesterol LDL</strong><span class="delta-warn tabular">92 mg/dL</span></div>' +
          '<div class="section-meta">Alvo do seu médico: &lt; 70 mg/dL (-28%)</div>' +
          '<div style="display:flex;justify-content:space-between;font-size:0.8125rem;padding-top:6px;border-top:1px solid var(--border);"><span>HOMA-IR · TG/HDL</span><strong class="delta-up tabular">' + idx.homaIr + ' · ' + idx.tgHdl + '</strong></div>' +
        '</div>'
      );
    }

    return (
      '<div style="display:flex;flex-direction:column;gap:8px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline;">' +
          '<div><div class="section-meta">Idade biológica</div><strong class="text-gold tabular" style="font-size:1.15rem;">' + idx.bioAge + ' anos</strong></div>' +
          '<div style="text-align:right;"><div class="section-meta">Hidratação</div><strong class="tabular" style="font-size:0.95rem;">' + waterMl + ' ml</strong></div>' +
        '</div>' +
        '<div class="progress-track"><div class="progress-fill is-ok" style="width:' + waterPct + '%;"></div></div>' +
        '<button type="button" class="btn btn-primary btn-sm" style="width:100%;" data-action="landing-add-water">+250 ml água agora</button>' +
      '</div>'
    );
  }

  /* ==================== LANDING PAGE V6.0 ==================== */
  function renderLanding(state, Data, Charts) {
    var s = state;
    var p = s.patient;
    var idx = Data.computeClinicalIndices(p);
    var totals = Data.computeNutritionTotals(s);
    var proj = Data.computeWeightGoalProjection(p);
    var physioKey = s.ui.landingPhysioMode || "treino";
    var physio = Data.PHYSIO_SIM_MODES[physioKey] || Data.PHYSIO_SIM_MODES.treino;
    var phoneTab = s.ui.landingPhoneTab || "hoje";
    var spec = s.ui.landingSpecialty || "cardiologista";
    var rbac = Data.SPECIALTY_RBAC[spec];
    var spMeta = s.specialties[spec];
    var closingRole = s.ui.landingClosingRole || "patient";

    var navHtml =
      '<header class="landing-nav" id="landing-nav">' +
        '<div class="landing-nav-inner">' +
          '<button type="button" class="landing-brand" data-action="go-landing">' +
            brandMarkSvg() +
            '<span class="landing-brand-title">' + esc(s.clinic.name) + '</span>' +
          '</button>' +
          '<nav class="landing-links" aria-label="Navegação da página">' +
            '<a class="landing-link" href="#pulseira">Pulseira H9/H59</a>' +
            '<a class="landing-link" href="#voce">Para Você</a>' +
            '<a class="landing-link" href="#clinicas">Para Médicos</a>' +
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
          '<h1 class="hero-display">Seja o <span class="gold-text-grad">CEO da sua própria saúde.</span></h1>' +
          '<p class="hero-sub">Pulseira H9/H59, leitura de pratos por foto, exames no alvo do seu médico e acompanhamento clínico em tempo real.</p>' +
          '<div class="hero-cta-wrap">' +
            '<button type="button" class="btn btn-primary btn-lg" data-action="go-login" data-role="patient">Entrar na plataforma</button>' +
          '</div>' +
          '<div class="hero-living-stage">' +
            '<div class="hero-card-stack">' +
              '<div class="live-card">' +
                '<div class="live-card-head"><span class="live-card-title">Batimento e ECG Derivação I</span><span class="delta-up tabular" style="font-size:0.8125rem;">0 FA (30d)</span></div>' +
                '<div class="bpm-heart-beat"><span class="bpm-heart-icon">' + heartIconSvg() + '</span><span class="live-card-val" id="live-hero-bpm">' + p.wearable.restingHr + ' bpm</span></div>' +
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
                '<div class="live-card-head"><span class="live-card-title">Equipe médica sincronizada</span><span class="text-gold tabular" style="font-size:0.8125rem;">5 especialistas</span></div>' +
                '<div class="live-card-val" style="font-size:1.05rem;">Dr. Ricardo Mendes</div>' +
                '<div class="live-card-sub tabular">MRPA 122x78 (TIR ' + p.cardiology.tirMrpaPct + '%) · Teto treino <= ' + p.trainingHrMax + ' bpm</div>' +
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

    var physioHtml =
      '<section class="landing-section no-top-border" id="pulseira">' +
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

    var humanAppHtml =
      '<section class="landing-section" id="voce">' +
        '<div class="landing-section-head">' +
          '<h2 class="landing-h2">O aplicativo completo na palma da sua mão.</h2>' +
          '<p class="landing-lead">Do treino na academia à foto do prato no almoço, cada registro alimenta seus gráficos de evolução corporal e chega organizado ao seu time de especialistas.</p>' +
        '</div>' +
        '<div class="human-app-grid">' +
          '<div class="person-visual-stage">' +
            '<div class="person-photo-frame">' +
              '<img src="' + themedAsset("assets/landing-person-phone.jpg", s.ui.theme) + '" alt="Pessoa usando a pulseira H9/H59 e segurando o celular com a tela real do aplicativo Encorpei Saúde">' +
            '</div>' +
            '<div class="interactive-phone-dock">' +
              '<div class="floating-phone-top"><span>Testar o App ao vivo aqui</span><span>H9 · ' + p.wearable.battery + '%</span></div>' +
              '<div class="segmented" role="group" aria-label="Testar telas no celular">' +
                '<button type="button" class="segmented-btn ' + (phoneTab === "hoje" ? "is-active" : "") + '" data-action="set-landing-phone-tab" data-value="hoje">Hoje</button>' +
                '<button type="button" class="segmented-btn ' + (phoneTab === "prato" ? "is-active" : "") + '" data-action="set-landing-phone-tab" data-value="prato">Prato</button>' +
                '<button type="button" class="segmented-btn ' + (phoneTab === "treino" ? "is-active" : "") + '" data-action="set-landing-phone-tab" data-value="treino">Treino</button>' +
                '<button type="button" class="segmented-btn ' + (phoneTab === "exames" ? "is-active" : "") + '" data-action="set-landing-phone-tab" data-value="exames">Exames</button>' +
              '</div>' +
              renderFloatingPhoneBody(s, Data) +
            '</div>' +
          '</div>' +
          '<div class="real-cards-col">' +
            '<div class="live-card">' +
              '<div class="live-card-head"><span class="live-card-title">Scanner de Prato IA e somatória diária</span><span class="text-gold tabular">' + Math.round(totals.kcal) + ' / ' + p.nutrition.targets.kcal + ' kcal</span></div>' +
              '<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">' +
                Charts.renderMacroDonut(totals.protein, totals.carbs, totals.fat, totals.kcal) +
                '<div style="flex:1;min-width:170px;display:flex;flex-direction:column;gap:8px;">' +
                  '<div class="scan-photo-wrap is-lg"><img src="assets/meal-chicken.jpg" alt="Prato fotografado com leitura nutricional IA"><div class="scan-beam"></div></div>' +
                  '<div class="live-card-sub">Foto do prato lida pela base TACO/TBCA com ajuste de gramas e meta sincronizada com a Nutricionista.</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="live-card">' +
              '<div class="live-card-head"><span class="live-card-title">Treinos com 70 aparelhos, cargas e ACWR</span><span class="delta-up tabular">ACWR ' + p.performance.acwr + ' · Ótimo</span></div>' +
              Charts.renderMuscleVolumeBars(Data.computeWeeklyMuscleVolume(p.workouts)) +
            '</div>' +
            '<div class="live-card">' +
              '<div class="live-card-head"><span class="live-card-title">Jornada da meta corporal e DEXA IA</span><span class="text-gold tabular">Chegada prevista: ' + esc(proj.etaDateLabel) + '</span></div>' +
              Charts.renderWeightGoalChart(p.weightHistory, p.weightGoalKg, proj) +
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
          '<img class="doctor-hero-img" src="' + themedAsset("assets/landing-doctor-panel.jpg", s.ui.theme) + '" alt="Médico sentado na cadeira analisando o Painel Saúde com todas as pacientes em tempo real no monitor grande">' +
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
        '<div><strong>' + esc(s.clinic.name) + '</strong> · Pulseira H9/H59, App do Paciente e Painel Saúde Multidisciplinar.</div>' +
        '<button type="button" class="footer-link-btn" data-action="go-plan">Ver Mapa Executivo e Simulador MRR</button>' +
      '</footer>';

    return navHtml + '<main>' + heroHtml + marqueeHtml + physioHtml + humanAppHtml + doctorHtml + securityHtml + closingHtml + '</main>' + footerHtml;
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
          '<div class="login-visual-top"><button type="button" class="login-back-btn" data-action="go-landing">← Voltar ao site</button><span class="login-visual-brand">' + esc(s.clinic.name) + '</span></div>' +
          '<div class="login-visual-bottom"><h2 class="login-visual-title">' + esc(visualTitle) + '</h2><p class="login-visual-sub">' + esc(visualSub) + '</p>' + visualMetaHtml + '</div>' +
        '</aside>' +
        '<main class="login-panel">' +
          '<div class="login-panel-top"><button type="button" class="btn btn-subtle btn-sm login-mobile-back" data-action="go-landing">← Site</button>' + themeSwitchHtml(s.ui.theme) + '</div>' +
          '<div class="login-vault">' +
            '<div><h1 class="login-heading">Entrar na ' + esc(s.clinic.name) + '</h1><p class="login-sub">Acesso de teste (Paciente e Profissional): <strong>teste@teste.com.br</strong> · Senha: <strong>123456</strong></p></div>' +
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
      '<header class="plan-standalone-bar"><div class="plan-standalone-inner"><div style="display:flex;align-items:center;gap:12px;"><button type="button" class="btn btn-subtle btn-sm" data-action="go-landing">← Voltar ao site</button><strong style="font-family:var(--font-display);font-size:0.95rem;">' + esc(state.clinic.name) + ' · Plano Executivo</strong></div><div style="display:flex;align-items:center;gap:10px;">' + themeSwitchHtml(state.ui.theme) + '<button type="button" class="btn btn-primary btn-sm" data-action="go-login">Entrar na plataforma</button></div></div></header>' +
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
