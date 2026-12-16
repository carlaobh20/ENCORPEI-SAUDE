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
    onMove: null,
    revealObserver: null,
    liveTimer: null,
    heroSlideTimer: null,
    heroLeaveTimer: null,
    heroSlideIdx: 0,
    heroDotsHandler: null
  };

  var HERO_SLIDES = [
    {
      id: "corrida",
      base: "assets/hero-runner-diagonal.jpg",
      label: "Corrida na orla",
      short: "Corrida",
      bpm: 146,
      alt: "Corredor em movimento diagonal na orla representando saúde ativa e performance"
    },
    {
      id: "tenis",
      base: "assets/hero-tennis.jpg",
      label: "Tênis em quadra",
      short: "Tênis",
      bpm: 138,
      alt: "Atleta jogando tênis em quadra ensolarada com pulseira biométrica no pulso"
    },
    {
      id: "praia",
      base: "assets/hero-beach.jpg",
      label: "Caminhada na praia",
      short: "Praia",
      bpm: 108,
      alt: "Casal saudável fazendo caminhada ativa na beira da praia"
    },
    {
      id: "basquete",
      base: "assets/hero-basketball.jpg",
      label: "Basquete",
      short: "Basquete",
      bpm: 154,
      alt: "Jovem jogando basquete em quadra aberta acompanhando sua performance"
    },
    {
      id: "academia",
      base: "assets/hero-gym.jpg",
      label: "Treino na academia",
      short: "Academia",
      bpm: 132,
      alt: "Atleta realizando treino de força em academia moderna e iluminada"
    }
  ];
  var HERO_SLIDE_INTERVAL_MS = 5200;

  var REAL_APP_SCREENS = [
    { id: "hoje", short: "Hoje", icon: "home", title: "Hoje · Visão CEO 360°", desc: "Prontidão, ECG ao vivo, suporte médico em 1 toque e ações do dia." },
    { id: "treinos", short: "Treinar", icon: "dumbbell", title: "Treinos na academia", desc: "Semana completa, aparelhos, séries, cargas e PRs." },
    { id: "nutricao", short: "Comer", icon: "meal", title: "Nutrição e Prato IA", desc: "Foto do prato, base TACO/TBCA e somatória do dia." },
    { id: "exames", short: "Exames", icon: "lab", title: "Exames no alvo médico", desc: "Biomarcadores, HOMA-IR e metas do especialista." },
    { id: "bemestar", short: "Médico", icon: "heart", title: "Suporte Médico e LGPD", desc: "Equipe conectada, triagem 192, cuidador e privacidade." }
  ];

  var REAL_APP_EXTRA_LABELS = {
    corpo: "Corpo e DEXA",
    remedios: "Rotina e Remédios",
    pulseira: "Pulseira e ECG"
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
    for (var i = 0; i < 20; i++) {
      engine.particles.push({
        x: Math.random(),
        y: Math.random(),
        r: 1.1 + Math.random() * 1.5,
        vx: (Math.random() - 0.5) * 0.00014,
        vy: -0.00010 - Math.random() * 0.00018,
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
    var goldCol = isLight ? "rgba(173, 130, 45, 0.20)" : "rgba(230, 196, 120, 0.24)";
    var iceCol = isLight ? "rgba(47, 100, 137, 0.20)" : "rgba(167, 199, 220, 0.26)";
    var headCol = isLight ? "rgba(47, 100, 137, 0.45)" : "rgba(167, 199, 220, 0.78)";

    for (var i = 0; i < engine.particles.length; i++) {
      var pt = engine.particles[i];
      if (!reduced) {
        pt.x += pt.vx;
        pt.y += pt.vy;
        if (pt.y < -0.02) { pt.y = 1.02; pt.x = Math.random(); }
        if (pt.x < -0.02) pt.x = 1.02;
        if (pt.x > 1.02) pt.x = -0.02;
      }
      var px = pt.x * w + (engine.mouseX - 0.5) * 14;
      var py = pt.y * h + (engine.mouseY - 0.5) * 10;
      ctx.beginPath();
      ctx.arc(px, py, pt.r, 0, Math.PI * 2);
      ctx.fillStyle = pt.gold ? goldCol : iceCol;
      ctx.fill();
    }

    var elapsedSec = (nowMs - engine.startTime) / 1000;
    var sweepPeriod = 7.2;
    var sweepFrac = reduced ? 0.72 : (elapsedSec % sweepPeriod) / sweepPeriod;
    var headX = sweepFrac * w;
    var baseY = Math.round(h * 0.865);
    var amp = 20;
    var totalSecAcross = Math.max(4.8, w / 210);

    var grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, "rgba(230, 196, 120, 0.02)");
    grad.addColorStop(Math.max(0.01, Math.min(0.98, sweepFrac - 0.24)), isLight ? "rgba(173, 130, 45, 0.16)" : "rgba(230, 196, 120, 0.20)");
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

  function tickEngine(nowMs) {
    if (!engine.running) return;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    drawHeroCanvas(nowMs, reduced);
    drawSimEcgCanvas(nowMs, reduced);
    if (!reduced) {
      engine.rafId = window.requestAnimationFrame(tickEngine);
    }
  }

  function activateHeroSlide(nextIdx, animateTransition, reduced) {
    var container = document.getElementById("hero-cinema-slides");
    if (!container) return;
    var slides = container.querySelectorAll(".hero-cinema-slide");
    var dots = document.querySelectorAll(".hero-slide-bar");
    var stateEl = document.getElementById("hero-live-status");
    var bpmEl = document.getElementById("hero-live-bpm");
    var sheen = document.getElementById("hero-motion-sheen");
    if (!slides.length) return;

    var prevIdx = engine.heroSlideIdx;
    var targetIdx = ((nextIdx % slides.length) + slides.length) % slides.length;
    engine.heroSlideIdx = targetIdx;

    if (engine.heroLeaveTimer) {
      window.clearTimeout(engine.heroLeaveTimer);
      engine.heroLeaveTimer = null;
    }

    for (var i = 0; i < slides.length; i++) {
      slides[i].classList.remove("is-leaving");
      if (i !== targetIdx && !(animateTransition && i === prevIdx && prevIdx !== targetIdx)) {
        slides[i].classList.remove("is-active");
      }
    }

    if (animateTransition && prevIdx !== targetIdx && slides[prevIdx]) {
      slides[prevIdx].classList.remove("is-active");
      slides[prevIdx].classList.add("is-leaving");
      var leavingEl = slides[prevIdx];
      engine.heroLeaveTimer = window.setTimeout(function () {
        leavingEl.classList.remove("is-leaving");
      }, 1500);
    }

    var incoming = slides[targetIdx];
    if (animateTransition && !reduced) {
      incoming.classList.remove("is-active");
      void incoming.offsetWidth;
    }
    incoming.classList.add("is-active");

    if (sheen && !reduced && animateTransition) {
      sheen.classList.remove("is-sweeping");
      void sheen.offsetWidth;
      sheen.classList.add("is-sweeping");
    }

    var meta = HERO_SLIDES[targetIdx] || HERO_SLIDES[0];
    if (stateEl) stateEl.textContent = meta.label;
    if (bpmEl) bpmEl.textContent = meta.bpm + " bpm";

    for (var d = 0; d < dots.length; d++) {
      var fill = dots[d].querySelector(".hero-slide-bar-fill");
      dots[d].classList.remove("is-active", "is-done");
      dots[d].setAttribute("aria-selected", d === targetIdx ? "true" : "false");
      if (d < targetIdx) dots[d].classList.add("is-done");
      if (fill) {
        fill.style.animation = "none";
        void fill.offsetWidth;
        fill.style.animation = "";
      }
      if (d === targetIdx) dots[d].classList.add("is-active");
    }
  }

  function startHeroSlideshow(reduced) {
    if (engine.heroSlideTimer) {
      window.clearInterval(engine.heroSlideTimer);
      engine.heroSlideTimer = null;
    }
    activateHeroSlide(engine.heroSlideIdx || 0, false, reduced);
    if (!reduced) {
      engine.heroSlideTimer = window.setInterval(function () {
        if (!engine.running || document.hidden) return;
        activateHeroSlide(engine.heroSlideIdx + 1, true, false);
      }, HERO_SLIDE_INTERVAL_MS);
    }
  }

  function setupScrollReveals(reduced) {
    var nodes = document.querySelectorAll(".reveal-on-scroll");
    if (!nodes.length) return;
    if (reduced || typeof window.IntersectionObserver !== "function") {
      for (var i = 0; i < nodes.length; i++) nodes[i].classList.add("is-visible");
      return;
    }
    engine.revealObserver = new window.IntersectionObserver(function (entries) {
      for (var j = 0; j < entries.length; j++) {
        if (entries[j].isIntersecting) {
          entries[j].target.classList.add("is-visible");
          engine.revealObserver.unobserve(entries[j].target);
        }
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    for (var k = 0; k < nodes.length; k++) {
      var rect = nodes[k].getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94) {
        nodes[k].classList.add("is-visible");
      } else {
        engine.revealObserver.observe(nodes[k]);
      }
    }
  }

  function startLandingEngine(state) {
    stopLandingEngine();
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var modeKey = (state && state.ui && state.ui.landingPhysioMode) || "treino";
    var mode = window.EncorpeiData && window.EncorpeiData.PHYSIO_SIM_MODES[modeKey];
    engine.simBpm = mode ? mode.bpm : 152;
    engine.simHrv = mode ? mode.hrv : 48;
    engine.simColor = mode ? mode.sensorColor : "#E6C478";
    engine.running = true;
    if (!engine.startTime) engine.startTime = performance.now();
    if (!engine.particles.length) initParticles();

    startHeroSlideshow(reduced);
    setupScrollReveals(reduced);

    engine.onMove = function (ev) {
      engine.mouseX = ev.clientX / Math.max(1, window.innerWidth);
      engine.mouseY = ev.clientY / Math.max(1, window.innerHeight);
    };
    window.addEventListener("pointermove", engine.onMove, { passive: true });

    var dotsWrap = document.getElementById("hero-slide-dots");
    if (dotsWrap) {
      engine.heroDotsHandler = function (ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest("[data-hero-slide]") : null;
        if (!btn) return;
        var idx = parseInt(btn.getAttribute("data-hero-slide"), 10);
        if (isNaN(idx)) return;
        activateHeroSlide(idx, true, reduced);
        if (!reduced) {
          if (engine.heroSlideTimer) window.clearInterval(engine.heroSlideTimer);
          engine.heroSlideTimer = window.setInterval(function () {
            if (!engine.running || document.hidden) return;
            activateHeroSlide(engine.heroSlideIdx + 1, true, false);
          }, HERO_SLIDE_INTERVAL_MS);
        }
      };
      dotsWrap.addEventListener("click", engine.heroDotsHandler);
    }

    if (!reduced) {
      var bpmSamples = [62, 63, 61, 62, 64, 62];
      var syncLabels = ["Sincronizado agora", "Atualizado há 2s", "Stream ativo · 24h", "Sincronizado agora"];
      var tickIdx = 0;
      engine.liveTimer = window.setInterval(function () {
        tickIdx++;
        var docBpm = document.getElementById("doc-live-bpm");
        var docSync = document.getElementById("doc-live-sync");
        var val = bpmSamples[tickIdx % bpmSamples.length];
        if (docBpm) docBpm.textContent = val + " bpm";
        if (docSync) docSync.textContent = syncLabels[tickIdx % syncLabels.length];
      }, 2600);
    }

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
    if (engine.revealObserver) {
      engine.revealObserver.disconnect();
      engine.revealObserver = null;
    }
    if (engine.liveTimer) {
      window.clearInterval(engine.liveTimer);
      engine.liveTimer = null;
    }
    if (engine.heroSlideTimer) {
      window.clearInterval(engine.heroSlideTimer);
      engine.heroSlideTimer = null;
    }
    if (engine.heroLeaveTimer) {
      window.clearTimeout(engine.heroLeaveTimer);
      engine.heroLeaveTimer = null;
    }
    var dotsWrap = document.getElementById("hero-slide-dots");
    if (dotsWrap && engine.heroDotsHandler) {
      dotsWrap.removeEventListener("click", engine.heroDotsHandler);
      engine.heroDotsHandler = null;
    }
  }

  /* ==================== REAL IPHONE 16 PRO LIVE APP SHOWCASE ==================== */
  function iosStatusIconsHtml() {
    return (
      '<span class="ios-status-icons" aria-hidden="true">' +
        '<svg width="15" height="10" viewBox="0 0 15 10" fill="currentColor"><rect x="0" y="6" width="2.5" height="4" rx="0.8"/><rect x="4" y="4.2" width="2.5" height="5.8" rx="0.8"/><rect x="8" y="2.2" width="2.5" height="7.8" rx="0.8"/><rect x="12" y="0" width="2.5" height="10" rx="0.8"/></svg>' +
        '<svg width="13" height="10" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M1.5 4.2a9.2 9.2 0 0 1 13 0"/><path d="M4.2 7a5.4 5.4 0 0 1 7.6 0"/><circle cx="8" cy="10.2" r="1.2" fill="currentColor" stroke="none"/></svg>' +
        '<svg width="23" height="11" viewBox="0 0 25 12" fill="none"><rect x="0.8" y="1" width="20.4" height="10" rx="2.8" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/><rect x="2.6" y="2.8" width="15.2" height="6.4" rx="1.5" fill="currentColor"/><path d="M22.8 4.2v3.6a1.4 1.4 0 0 0 0-3.6Z" fill="currentColor" fill-opacity="0.5"/></svg>' +
      '</span>'
    );
  }

  function renderRealPhoneShowcase(state, Data, ICONS, renderRealPatientScreen) {
    var s = state;
    var p = s.patient;
    var icons = ICONS || {};
    var validMainIds = REAL_APP_SCREENS.map(function (it) { return it.id; });
    var rawTab = s.ui.landingPhoneTab || "hoje";
    var isExtra = !!REAL_APP_EXTRA_LABELS[rawTab];
    var activeTab = (validMainIds.indexOf(rawTab) !== -1 || isExtra) ? rawTab : "hoje";
    var curScreen = REAL_APP_SCREENS.find(function (it) { return it.id === activeTab; });
    var headerLabel = curScreen ? curScreen.short : (REAL_APP_EXTRA_LABELS[activeTab] || "Hoje");

    var rawSkin = s.ui.landingPhoneSkin || "auto";
    var skinPref = (rawSkin === "dark" || rawSkin === "light") ? rawSkin : "auto";
    var resolvedPhoneTheme = skinPref === "auto" ? (s.ui.theme === "light" ? "light" : "dark") : skinPref;
    var isLightStage = s.ui.theme === "light";
    var handImgSrc = isLightStage ? "assets/hand-phone-light.jpg" : "assets/hand-phone-dark.jpg";
    var handStageCls = isLightStage ? "is-hand-light" : "is-hand-dark";

    var liveAppHtml = renderRealPatientScreen ? renderRealPatientScreen(activeTab) : "";

    var navListHtml = REAL_APP_SCREENS.map(function (scr, idx) {
      var isAct = activeTab === scr.id;
      return (
        '<button type="button" class="app-screen-btn ' + (isAct ? "is-active" : "") + '" data-action="set-landing-phone-tab" data-value="' + scr.id + '" aria-pressed="' + (isAct ? "true" : "false") + '">' +
          '<span class="app-screen-icon" aria-hidden="true">' + (icons[scr.icon] || "") + '</span>' +
          '<span class="app-screen-text">' +
            '<span class="app-screen-title">' + esc(scr.title) + '</span>' +
            '<span class="app-screen-desc">' + esc(scr.desc) + '</span>' +
          '</span>' +
          '<span class="app-screen-idx tabular">0' + (idx + 1) + '</span>' +
        '</button>'
      );
    }).join("");

    var phoneTabsHtml = REAL_APP_SCREENS.map(function (scr) {
      var isAct = activeTab === scr.id;
      return (
        '<button type="button" class="real-tab-btn ' + (isAct ? "is-active" : "") + '" data-action="set-landing-phone-tab" data-value="' + scr.id + '">' +
          (icons[scr.icon] || "") +
          '<span>' + esc(scr.short) + '</span>' +
        '</button>'
      );
    }).join("");

    return (
      '<section class="full-band-surface" id="telas">' +
        '<div class="real-app-inner">' +
          '<div class="real-app-stage">' +
            '<div class="real-app-controls">' +
              '<h2 class="landing-h2">Explore o aplicativo.<br/><span class="saude-grad">De verdade.</span></h2>' +
              '<p class="real-app-lead">Navegue pelas telas reais do Encorpei Saúde direto neste celular interativo.</p>' +
              '<div class="app-screen-nav" role="tablist" aria-label="Escolher tela real do aplicativo">' + navListHtml + '</div>' +
              '<div class="real-app-foot-bar">' +
                '<div class="segmented" style="flex-wrap:nowrap;" role="group" aria-label="Tema do celular">' +
                  '<button type="button" class="segmented-btn ' + (skinPref === "auto" ? "is-active" : "") + '" data-action="set-landing-phone-skin" data-value="auto">Automático</button>' +
                  '<button type="button" class="segmented-btn ' + (skinPref === "dark" ? "is-active" : "") + '" data-action="set-landing-phone-skin" data-value="dark">Escuro</button>' +
                  '<button type="button" class="segmented-btn ' + (skinPref === "light" ? "is-active" : "") + '" data-action="set-landing-phone-skin" data-value="light">Claro</button>' +
                '</div>' +
                '<button type="button" class="showcase-demo-link" data-action="go-login" data-role="patient">Abrir plataforma completa &#8599;</button>' +
              '</div>' +
            '</div>' +
            '<div class="real-iphone-wrap">' +
              '<div class="hand-phone-stage ' + handStageCls + '" aria-label="Mão segurando um smartphone real com o aplicativo Encorpei Saúde ao vivo">' +
                '<img class="hand-phone-photo" src="' + handImgSrc + '" alt="Mão segurando smartphone real exibindo o aplicativo Encorpei Saúde">' +
                '<div class="hand-screen-mount real-iphone-screen" data-phone-theme="' + resolvedPhoneTheme + '">' +
                  '<div class="real-ios-status">' +
                    '<span class="ios-time tabular">9:41</span>' +
                    '<div class="ios-dynamic-island" aria-hidden="true"><span class="ios-camera-lens"></span></div>' +
                    iosStatusIconsHtml() +
                  '</div>' +
                  '<div class="real-app-topbar">' +
                    '<div class="real-app-brand">' +
                      brandMarkSvg(20) +
                      '<span>' + brandWordmarkHtml(s.clinic.name) + '</span>' +
                    '</div>' +
                    '<div class="real-app-topbar-right">' +
                      '<span class="real-app-page-lbl">' + esc(headerLabel) + '</span>' +
                      '<span class="avatar-circle" style="width:22px;height:22px;font-size:9.5px;">' + esc(p.initials) + '</span>' +
                    '</div>' +
                  '</div>' +
                  '<div class="real-phone-viewport phone-chassis-scope" id="landing-phone-scroll" data-tab="' + esc(activeTab) + '">' +
                    liveAppHtml +
                  '</div>' +
                  '<nav class="real-phone-tabbar" aria-label="Abas do aplicativo">' + phoneTabsHtml + '</nav>' +
                  '<div class="ios-home-indicator-wrap" aria-hidden="true"><span class="ios-home-indicator"></span></div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  /* ==================== LANDING PAGE V10.0 (HARMONIOUS DUAL THEME + REAL IPHONE) ==================== */
  function renderLanding(state, Data, Charts, ICONS, renderRealPatientScreen) {
    var s = state;
    var isLight = s.ui.theme === "light";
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
            '<a class="landing-link" href="#vida">Vida ativa</a>' +
            '<a class="landing-link" href="#telas">O aplicativo</a>' +
            '<a class="landing-link" href="#nutricao">Nutrição</a>' +
            '<a class="landing-link" href="#profissionais">Médicos</a>' +
          '</nav>' +
          '<div class="landing-nav-actions">' +
            themeSwitchHtml(s.ui.theme) +
            '<button type="button" class="btn btn-primary btn-sm" data-action="go-login">Entrar</button>' +
          '</div>' +
        '</div>' +
      '</header>';

    /* ACT 1: FULL-BLEED 100DVH LIVING KINETIC RUNNER HERO + 3-PATH JOURNEY CHOOSER */
    var rawJourney = s.ui.landingJourney || "medico";
    var journey = (rawJourney === "medico" || rawJourney === "profissional" || rawJourney === "sozinho") ? rawJourney : "medico";
    var journeyConfig = {
      medico: {
        label: "Quero acompanhamento médico",
        desc: "Conectamos você a um médico da rede Encorpei (mensal, semestral ou anual) ou integramos o seu médico atual.",
        cta: "Solicitar acompanhamento médico",
        actionAttr: 'data-action="open-connect-pro" data-mode="medico"',
        auxHtml: '<button type="button" class="hero-aux-link" data-action="open-invite-code">Já tenho código do meu médico</button>'
      },
      profissional: {
        label: "Quero ajuda de um profissional",
        desc: "Nutricionista, personal trainer ou fisioterapeuta acompanhando seu cardápio, cargas e evolução mês a mês.",
        cta: "Escolher profissional de saúde",
        actionAttr: 'data-action="open-connect-pro" data-mode="profissional"',
        auxHtml: '<button type="button" class="hero-aux-link" data-action="go-login" data-role="pro">Sou profissional de saúde</button>'
      },
      sozinho: {
        label: "Quero tocar minha vida sozinho",
        desc: "Use o aplicativo completo para você (B2C): academia, pratos por foto, peso, exames e pulseira opcional no seu ritmo.",
        cta: "Começar sozinho no app",
        actionAttr: 'data-action="go-login" data-role="patient"',
        auxHtml: '<a class="hero-aux-link" href="#telas">Ver telas reais do app</a>'
      }
    };
    var activeJourney = journeyConfig[journey];

    var initSlideIdx = engine.heroSlideIdx || 0;
    var initSlideMeta = HERO_SLIDES[initSlideIdx] || HERO_SLIDES[0];
    var heroSlidesHtml = HERO_SLIDES.map(function (sl, idx) {
      return '<img class="hero-cinema-slide ' + (idx === initSlideIdx ? "is-active" : "") + '" src="' + themedAsset(sl.base, s.ui.theme) + '" alt="' + esc(sl.alt) + '" loading="' + (idx === 0 ? "eager" : "eager") + '">';
    }).join("");
    var heroSlideBarsHtml = HERO_SLIDES.map(function (sl, idx) {
      return (
        '<button type="button" role="tab" aria-selected="' + (idx === initSlideIdx ? "true" : "false") + '" class="hero-slide-bar ' + (idx === initSlideIdx ? "is-active" : (idx < initSlideIdx ? "is-done" : "")) + '" data-hero-slide="' + idx + '" title="' + esc(sl.label) + '" aria-label="Ver cena: ' + esc(sl.label) + '">' +
          '<span class="hero-slide-bar-label">' + esc(sl.short) + '</span>' +
          '<span class="hero-slide-bar-track"><span class="hero-slide-bar-fill"></span></span>' +
        '</button>'
      );
    }).join("");

    var heroHtml =
      '<section class="landing-hero-cinema">' +
        '<div id="hero-cinema-slides" class="hero-cinema-slides" aria-live="off">' + heroSlidesHtml + '</div>' +
        '<div id="hero-motion-sheen" class="hero-motion-sheen" aria-hidden="true"></div>' +
        '<canvas id="hero-bio-canvas" class="hero-cinema-canvas" aria-hidden="true"></canvas>' +
        '<div class="hero-cinema-scrim" aria-hidden="true"></div>' +
        '<div class="hero-cinema-inner">' +
          '<div class="hero-cinema-copy">' +
            '<h1 class="hero-cinema-h1">Seja o CEO da sua própria <span class="saude-grad">saúde.</span></h1>' +
            '<p class="hero-cinema-sub">Escolha como você quer começar hoje:</p>' +
            '<div class="hero-path-chooser" role="tablist" aria-label="Como você quer usar a Encorpei Saúde">' +
              '<button type="button" role="tab" aria-selected="' + (journey === "medico" ? "true" : "false") + '" class="hero-path-btn ' + (journey === "medico" ? "is-active" : "") + '" data-action="set-landing-journey" data-value="medico">Quero acompanhamento médico</button>' +
              '<button type="button" role="tab" aria-selected="' + (journey === "profissional" ? "true" : "false") + '" class="hero-path-btn ' + (journey === "profissional" ? "is-active" : "") + '" data-action="set-landing-journey" data-value="profissional">Quero ajuda de um profissional</button>' +
              '<button type="button" role="tab" aria-selected="' + (journey === "sozinho" ? "true" : "false") + '" class="hero-path-btn ' + (journey === "sozinho" ? "is-active" : "") + '" data-action="set-landing-journey" data-value="sozinho">Quero tocar minha vida sozinho</button>' +
            '</div>' +
            '<p class="hero-path-desc">' + esc(activeJourney.desc) + '</p>' +
            '<div class="hero-cinema-cta">' +
              '<button type="button" class="btn btn-primary btn-lg" ' + activeJourney.actionAttr + '>' + esc(activeJourney.cta) + '</button>' +
              activeJourney.auxHtml +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="hero-live-rail">' +
          '<div class="hero-live-rail-inner">' +
            '<div class="hero-live-pulse">' +
              '<span class="live-dot-ring" aria-hidden="true"></span>' +
              '<span id="hero-live-status">' + esc(initSlideMeta.label) + '</span>' +
              '<span class="hero-rail-sep" aria-hidden="true">·</span>' +
              '<strong id="hero-live-bpm" class="tabular">' + initSlideMeta.bpm + ' bpm</strong>' +
            '</div>' +
            '<div id="hero-slide-dots" class="hero-slide-dots" role="tablist" aria-label="Escolher cena esportiva de fundo">' +
              heroSlideBarsHtml +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    /* LIVING KINETIC TELEMETRY RIBBON */
    var marqueeItems = [
      '<strong>Acompanhamento médico</strong> · Mensal, semestral ou anual',
      '<strong>Jovens na academia</strong> · Treinos, cargas e recuperação',
      '<strong>Longevidade 60+</strong> · Força, mobilidade e autonomia',
      '<strong>Nutricionista integrada</strong> · Pratos reais lidos por foto',
      '<strong>Uso livre no app (B2C)</strong> · Toque sua rotina no seu ritmo',
      '<strong>Privacidade LGPD</strong> · Seu médico vê só você'
    ];
    var marqueeTrackHtml = marqueeItems.concat(marqueeItems).map(function (txt) {
      return '<span class="telemetry-item">' + txt + '</span><span class="telemetry-sep" aria-hidden="true"></span>';
    }).join("");
    var marqueeHtml =
      '<div class="telemetry-marquee" aria-label="Destaques vivos do ecossistema Encorpei Saúde">' +
        '<div class="telemetry-track">' + marqueeTrackHtml + '</div>' +
      '</div>';

    /* ACT 2: FULL-BLEED EDGE-TO-EDGE 2x2 ARCHITECTURAL PHOTO MOSAIC (#vida) */
    var lifeScenesHtml =
      '<section class="life-mosaic-band" id="vida" aria-label="Cuidado em cada fase da vida">' +
        '<div class="life-mosaic-head">' +
          '<div class="life-mosaic-head-inner reveal-on-scroll">' +
            '<h2 class="landing-h2">Para cada fase da sua saúde.</h2>' +
            '<p class="strip-header-sub">Dos jovens na academia à longevidade 60+, da comida de verdade aos cuidados médicos especiais.</p>' +
          '</div>' +
        '</div>' +
        '<div class="life-mosaic-grid">' +
          '<article class="life-mosaic-tile reveal-on-scroll">' +
            '<img src="assets/scene-wide-young-gym.jpg" alt="Jovens brasileiros treinando com energia em academia clara e moderna com pulseira inteligente">' +
            '<div class="life-mosaic-scrim" aria-hidden="true"></div>' +
            '<div class="life-mosaic-copy">' +
              '<h3 class="life-mosaic-title">Força e ritmo desde cedo.</h3>' +
              '<p class="life-mosaic-sub">Jovens na academia com treinos estruturados, evolução de cargas e recuperação no pulso.</p>' +
            '</div>' +
          '</article>' +
          '<article class="life-mosaic-tile reveal-on-scroll">' +
            '<img src="assets/scene-wide-seniors-gym.jpg" alt="Casal sênior ativo e sorridente em academia iluminada olhando a pulseira e o celular juntos">' +
            '<div class="life-mosaic-scrim" aria-hidden="true"></div>' +
            '<div class="life-mosaic-copy">' +
              '<h3 class="life-mosaic-title">Envelhecer com força.</h3>' +
              '<p class="life-mosaic-sub">Longevidade 60+ com mobilidade, autonomia e acompanhamento ativo em qualquer idade.</p>' +
            '</div>' +
          '</article>' +
          '<article class="life-mosaic-tile reveal-on-scroll">' +
            '<img src="assets/scene-wide-nutrition.jpg" alt="Mulher em sala clara fotografando seu prato saudável de salmão e abacate à mesa">' +
            '<div class="life-mosaic-scrim" aria-hidden="true"></div>' +
            '<div class="life-mosaic-copy">' +
              '<h3 class="life-mosaic-title">Alimentação real, sem planilhas.</h3>' +
              '<p class="life-mosaic-sub">Sua nutricionista monta o cardápio com pratos de verdade. Você só fotografa.</p>' +
            '</div>' +
          '</article>' +
          '<article class="life-mosaic-tile reveal-on-scroll">' +
            '<img src="assets/scene-wide-doctor.jpg" alt="Médico e paciente sorrindo em consultório claro analisando a evolução de saúde em um tablet">' +
            '<div class="life-mosaic-scrim" aria-hidden="true"></div>' +
            '<div class="life-mosaic-copy">' +
              '<h3 class="life-mosaic-title">Cuidados especiais no seu ritmo.</h3>' +
              '<p class="life-mosaic-sub">Prevenção, exames no alvo e acompanhamento contínuo para condições especiais.</p>' +
            '</div>' +
          '</article>' +
        '</div>' +
      '</section>';

    /* ACT 3: REAL IPHONE 16 PRO RUNNING THE LIVE APP */
    var realPhoneHtml = renderRealPhoneShowcase(s, Data, ICONS, renderRealPatientScreen);

    /* ACT 4: COHESIVE THEME-MATCHED 4-DISH CULINARY GALLERY WITH HOVER OPTICAL SCAN */
    var dishes = [
      {
        img: isLight ? "assets/meal-breakfast-light.jpg" : "assets/meal-breakfast.jpg",
        alt: "Café da manhã com ovos cremosos, abacate, frutas vermelhas e pão artesanal",
        title: "Café da manhã",
        macros: "28g P · 420 kcal"
      },
      {
        img: isLight ? "assets/meal-salmon.jpg" : "assets/meal-salmon-dark.jpg",
        alt: "Almoço executivo com salmão grelhado, batata-doce, aspargos e salada",
        title: "Almoço executivo",
        macros: "48g P · 590 kcal"
      },
      {
        img: isLight ? "assets/meal-bowl-light.jpg" : "assets/meal-bowl.jpg",
        alt: "Lanche pós-treino de iogurte grego com mirtilos, banana, castanhas e chia",
        title: "Lanche pós-treino",
        macros: "26g P · 310 kcal"
      },
      {
        img: isLight ? "assets/meal-chicken.jpg" : "assets/meal-chicken-dark.jpg",
        alt: "Jantar equilibrado com frango grelhado, arroz integral, feijão e brócolis",
        title: "Jantar leve",
        macros: "42g P · 460 kcal"
      }
    ];

    var nutritionHtml =
      '<section class="culinary-editorial-band" id="nutricao">' +
        '<div class="culinary-editorial-inner">' +
          '<div class="culinary-head reveal-on-scroll">' +
            '<h2 class="landing-h2">Pratos reais no cardápio da sua nutricionista.</h2>' +
            '<p class="strip-header-sub">Sugestões práticas para o seu dia, com macros lidos por foto.</p>' +
          '</div>' +
          '<div class="culinary-grid-4">' +
            dishes.map(function (d) {
              return (
                '<article class="culinary-card reveal-on-scroll">' +
                  '<div class="culinary-photo">' +
                    '<img src="' + d.img + '" alt="' + esc(d.alt) + '">' +
                    '<span class="culinary-scan-line" aria-hidden="true"></span>' +
                  '</div>' +
                  '<div class="culinary-meta">' +
                    '<span class="culinary-title">' + esc(d.title) + '</span>' +
                    '<span class="culinary-macros tabular">' + esc(d.macros) + '</span>' +
                  '</div>' +
                '</article>'
              );
            }).join("") +
          '</div>' +
        '</div>' +
      '</section>';

    /* ACT 5: FULL-BLEED EDGE-TO-EDGE CINEMATIC DOCTOR-AT-DESKTOP BAND (IDENTICAL TO RUNNER HERO) + RBAC BAR */
    var doctorDesktopImg = isLight
      ? "assets/doctor-fullbleed-light.jpg"
      : "assets/doctor-fullbleed-dark.jpg";

    var doctorHtml =
      '<section class="doctor-cinema-section" id="profissionais">' +
        '<div class="cinema-full-band doctor-cinema-band">' +
          '<img class="cinema-full-img doctor-cinema-img" src="' + doctorDesktopImg + '" alt="Médico no consultório acompanhando em tempo real a evolução do paciente no computador pela plataforma Encorpei Saúde">' +
          '<div class="cinema-full-scrim" aria-hidden="true"></div>' +
          '<div class="cinema-full-inner">' +
            '<div class="cinema-full-copy reveal-on-scroll">' +
              '<div class="doctor-live-indicator">' +
                '<span class="live-dot-ring" aria-hidden="true"></span>' +
                '<span id="doc-live-sync">Sincronizado agora</span>' +
                '<span class="doctor-wave-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
              '</div>' +
              '<h2 class="cinema-full-h2">Seu médico acompanha você em tempo real.</h2>' +
              '<p class="cinema-full-sub">Conecte seu médico atual ou peça acompanhamento com um especialista da rede Encorpei (mensal, semestral ou anual). No computador do consultório, cada profissional vê só a sua carteira.</p>' +
              '<div class="doctor-inline-telemetry">' +
                '<span>Batimentos ao vivo: <strong id="doc-live-bpm" class="tabular">62 bpm</strong></span>' +
                '<span class="hero-rail-sep" aria-hidden="true">·</span>' +
                '<span>Prato IA: <strong>48g P</strong></span>' +
                '<span class="hero-rail-sep" aria-hidden="true">·</span>' +
                '<span>Privacidade LGPD</span>' +
              '</div>' +
              '<div class="doctor-realtime-actions">' +
                '<button type="button" class="btn btn-primary btn-lg" data-action="open-connect-pro" data-mode="medico">Quero acompanhamento médico</button>' +
                '<button type="button" class="btn btn-secondary btn-lg" data-action="go-login" data-role="pro">Entrar no Painel Médico</button>' +
              '</div>' +
              '<button type="button" class="split-text-link" data-action="open-invite-code">Já tenho código do meu médico</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="rbac-full-band" id="especialidades">' +
          '<div class="rbac-full-inner">' +
            '<div class="rbac-full-head">' +
              '<div>' +
                '<h3 class="rbac-full-title">Privacidade por especialidade (LGPD)</h3>' +
                '<p class="rbac-full-sub">' + esc(spMeta.label) + ' · ' + esc(spMeta.doctorName) + ' (' + esc(spMeta.doctorReg) + ')</p>' +
              '</div>' +
              '<div class="segmented" role="group" aria-label="Simular visão por especialidade">' +
                Object.keys(s.specialties).map(function (k) {
                  return '<button type="button" class="segmented-btn ' + (spec === k ? "is-active" : "") + '" data-action="set-landing-specialty" data-value="' + k + '">' + esc(s.specialties[k].label) + '</button>';
                }).join("") +
              '</div>' +
            '</div>' +
            '<div class="rbac-clean-grid">' +
              '<div>' +
                '<div class="rbac-col-heading">Liberado para ' + esc(spMeta.label) + '</div>' +
                '<ul class="rbac-list">' +
                  rbac.allowedTabs.map(function (t) { return '<li><span>' + esc(t.label) + '</span><span class="delta-up">Liberado</span></li>'; }).join("") +
                '</ul>' +
              '</div>' +
              '<div>' +
                '<div class="rbac-col-heading">Ocultado automaticamente pela LGPD</div>' +
                '<ul class="rbac-list">' +
                  rbac.hiddenByLgpd.map(function (item) { return '<li><span>' + esc(item) + '</span><span class="delta-warn">Bloqueado</span></li>'; }).join("") +
                '</ul>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    /* ACT 6: FULL-BLEED EDGE-TO-EDGE PULSEIRA SHOWCASE (IDENTICAL TO RUNNER HERO) + LIVE 60FPS ECG STRIP */
    var physioBpmColor = physio.sensorColor;
    if (isLight) {
      if (physioBpmColor === "#E8CF96" || physioBpmColor === "#D9B46B" || physioBpmColor === "#E6C478") physioBpmColor = "#9E7322";
      else if (physioBpmColor === "#3AD195") physioBpmColor = "#0D7E5F";
      else if (physioBpmColor === "#F06C6C") physioBpmColor = "#B83232";
    }
    var pulseiraFullImg = isLight
      ? "assets/pulseira-fullbleed-light.jpg"
      : "assets/pulseira-fullbleed-dark.jpg";

    var hardwareHtml =
      '<section class="full-bleed-band" id="pulseira">' +
        '<div class="cinema-full-band pulseira-cinema-band">' +
          '<img class="cinema-full-img pulseira-cinema-img" src="' + pulseiraFullImg + '" alt="Pulseira biométrica sem tela Encorpei Saúde ao lado da sua caixa minimalista">' +
          '<div class="cinema-full-scrim" aria-hidden="true"></div>' +
          '<div class="cinema-full-inner">' +
            '<div class="cinema-full-copy reveal-on-scroll">' +
              '<h2 class="cinema-full-h2">Pulseira opcional. Entregue na sua casa.</h2>' +
              '<p class="cinema-full-sub">Use completo só no celular ou peça a pulseira pelo site para sono, batimentos e ECG 24h. Também integra com Apple Health e Garmin.</p>' +
              '<div class="hero-cinema-cta">' +
                '<button type="button" class="btn btn-primary btn-lg" data-action="open-order-band">Pedir minha pulseira</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="ecg-full-strip">' +
          '<div class="ecg-full-inner">' +
            '<div class="ecg-strip-head">' +
              '<div class="ecg-strip-readout">' +
                '<span class="ecg-strip-label">Telemetria ao vivo · ' + esc(physio.label) + '</span>' +
                '<span class="ecg-strip-vals tabular">' +
                  '<strong style="color:' + physioBpmColor + ';">' + physio.bpm + ' bpm</strong> · HRV ' + physio.hrv + ' ms · SpO₂ ' + physio.spo2 + '%' +
                '</span>' +
              '</div>' +
              '<div class="segmented" role="group" aria-label="Simular momento fisiológico do dia">' +
                Object.keys(Data.PHYSIO_SIM_MODES).map(function (mk) {
                  return '<button type="button" class="segmented-btn ' + (physioKey === mk ? "is-active" : "") + '" data-action="set-landing-physio" data-value="' + mk + '">' + esc(Data.PHYSIO_SIM_MODES[mk].label) + '</button>';
                }).join("") +
              '</div>' +
            '</div>' +
            '<div class="sim-ecg-wrap"><canvas id="sim-ecg-canvas" class="sim-ecg-canvas" aria-label="Traçado ECG em tempo real"></canvas></div>' +
          '</div>' +
        '</div>' +
      '</section>';

    /* ACT 7: FULL-WIDTH MONUMENTAL CLOSING & CLEAN FOOTER */
    var closingHtml =
      '<section class="closing-full-band">' +
        '<div class="closing-full-inner reveal-on-scroll">' +
          '<span class="cv-auto-wrap"><img class="cv-blend" src="assets/logos/logo-09.jpg" alt="Coroa Vital 360°" width="76" height="76" style="width:76px;height:76px;"></span>' +
          '<h2 class="closing-full-h2">Comece hoje.</h2>' +
          '<div class="segmented" role="group" aria-label="Escolher tipo de acesso">' +
            '<button type="button" class="segmented-btn ' + (closingRole === "patient" ? "is-active" : "") + '" data-action="set-landing-closing-role" data-value="patient">Para você</button>' +
            '<button type="button" class="segmented-btn ' + (closingRole === "pro" ? "is-active" : "") + '" data-action="set-landing-closing-role" data-value="pro">Para médicos e profissionais</button>' +
          '</div>' +
          '<button type="button" class="btn btn-primary btn-lg" data-action="go-login-closing">Continuar para o portal</button>' +
        '</div>' +
      '</section>';

    var footerHtml =
      '<footer class="landing-footer">' +
        '<div style="display:flex;align-items:center;gap:10px;">' + brandMarkSvg(26) + '<span><strong>' + brandWordmarkHtml(s.clinic.name) + '</strong> · LGPD Art. 11 · CFM 2.454/26</span></div>' +
        '<button type="button" class="footer-link-btn" data-action="go-plan">Ver Mapa Executivo e Simulador MRR</button>' +
      '</footer>';

    return navHtml + '<main>' + heroHtml + marqueeHtml + lifeScenesHtml + realPhoneHtml + nutritionHtml + doctorHtml + hardwareHtml + closingHtml + '</main>' + footerHtml;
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
      : "Painel Saúde exclusivo para a sua carteira clínica.";
    var visualSub = role === "patient"
      ? "Organize seus treinos, cardápio da nutricionista, leitura de pratos por foto, evolução corporal e exames no alvo do seu médico."
      : "Você entrará como " + sp.doctorName + " (" + sp.label + " · " + sp.doctorReg + "). " + rbac.focusSummary;

    var visualMetaHtml = role === "patient"
      ? '<div class="login-visual-meta"><div><div class="login-meta-label">Idade biológica atual</div><div class="login-meta-val">' + idx.bioAge + ' anos (' + idx.bioDelta + 'a)</div></div><div><div class="login-meta-label">Privacidade ativa</div><div class="login-meta-val">' + s.patient.careTeam.length + ' especialistas autorizados · LGPD</div></div></div>'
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
