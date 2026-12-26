(function () {
  var uid = 0;
  function nextId(prefix) { uid += 1; return prefix + "-" + uid; }

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  function themePalette() {
    var isLight = document.documentElement.getAttribute("data-theme") === "light";
    if (isLight) {
      return {
        isLight: true,
        grid: "rgba(184,142,62,0.11)",
        axisText: "#6A665C",
        valueText: "#151412",
        nodeFill: "#FFFFFF",
        gold: "#C49A47",
        goldLight: "#EAD095",
        goldDeep: "#9F782E",
        ok: "#0D7A5F",
        warn: "#AE5E0A",
        alert: "#BF3131",
        info: "#1A6294",
        track: "rgba(184,142,62,0.14)",
        fatBar: "#8D95A5",
        labLine: "rgba(17,19,24,0.32)",
        ecgGrid: "rgba(204,171,102,0.14)",
        ecgBg: "#FDFBF6"
      };
    }
    return {
      isLight: false,
      grid: "rgba(232,207,150,0.07)",
      axisText: "#8E95A4",
      valueText: "#F6F4EE",
      nodeFill: "#12141B",
      gold: "#E8CF96",
      goldLight: "#FAF0D7",
      goldDeep: "#C4A158",
      ok: "#3AD195",
      warn: "#E8A644",
      alert: "#F06565",
      info: "#5BA8DF",
      track: "rgba(255,255,255,0.09)",
      fatBar: "#6D7688",
      labLine: "rgba(255,255,255,0.28)",
      ecgGrid: "rgba(232,207,150,0.09)",
      ecgBg: "#0D0F15"
    };
  }

  function buildSmoothPath(pts) {
    if (!pts.length) return "";
    if (pts.length === 1) return "M" + pts[0].x.toFixed(1) + " " + pts[0].y.toFixed(1);
    var d = "M" + pts[0].x.toFixed(1) + " " + pts[0].y.toFixed(1);
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i > 0 ? i - 1 : i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2 < pts.length ? i + 2 : i + 1];
      var cp1x = p1.x + (p2.x - p0.x) / 6, cp1y = p1.y + (p2.y - p0.y) / 6;
      var cp2x = p2.x - (p3.x - p1.x) / 6, cp2y = p2.y - (p3.y - p1.y) / 6;
      var minY = Math.min(p1.y, p2.y), maxY = Math.max(p1.y, p2.y);
      cp1y = Math.max(minY - 6, Math.min(maxY + 6, cp1y));
      cp2y = Math.max(minY - 6, Math.min(maxY + 6, cp2y));
      d += " C" + cp1x.toFixed(1) + " " + cp1y.toFixed(1) + ", " + cp2x.toFixed(1) + " " + cp2y.toFixed(1) + ", " + p2.x.toFixed(1) + " " + p2.y.toFixed(1);
    }
    return d;
  }

  function renderReadinessRing(score, opts) {
    opts = opts || {};
    var p = themePalette();
    var size = opts.size || 90, r = 44, c = 2 * Math.PI * r;
    var clamped = Math.max(0, Math.min(100, score));
    var offset = c * (1 - clamped / 100);
    var gid = nextId("ring");
    return (
      '<svg width="' + size + '" height="' + size + '" viewBox="0 0 112 112" aria-label="Prontidão ' + clamped + ' de 100" style="flex-shrink:0;">' +
        '<defs><linearGradient id="' + gid + '" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="' + p.goldLight + '"/><stop offset="100%" stop-color="' + p.goldDeep + '"/></linearGradient></defs>' +
        '<circle cx="56" cy="56" r="' + r + '" fill="none" stroke="' + p.track + '" stroke-width="8.5"></circle>' +
        '<circle cx="56" cy="56" r="' + r + '" fill="none" stroke="url(#' + gid + ')" stroke-width="8.5" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + offset.toFixed(1) + '" stroke-linecap="round" transform="rotate(-90 56 56)"></circle>' +
        '<text x="56" y="54" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="27" font-weight="800" fill="' + p.valueText + '">' + clamped + '</text>' +
        '<text x="56" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="500" fill="' + p.axisText + '">de 100</text>' +
      '</svg>'
    );
  }

  var liveEcgLoop = { rafId: null, startTime: 0 };

  function samplePhysioEcg(timeSec, bpm, hrvMs) {
    var safeBpm = Math.max(40, Math.min(190, bpm || 60));
    var rrBase = 60 / safeBpm;
    var hrvSec = Math.min(rrBase * 0.085, ((hrvMs || 55) / 1000) * 0.42);
    var k0 = Math.round(timeSec / rrBase);
    var qtScale = Math.sqrt(Math.max(0.42, Math.min(1.15, rrBase)));
    var prScale = 0.74 + 0.26 * qtScale;
    var tCenter = 0.255 * qtScale;
    var sum = 0;
    var minAbsDt = 99;

    for (var k = k0 - 1; k <= k0 + 1; k++) {
      var rPeak = k * rrBase + hrvSec * Math.sin(k * 1.18) + (hrvSec * 0.35) * Math.cos(k * 0.53);
      var dt = timeSec - rPeak;
      var absDt = Math.abs(dt);
      if (absDt < minAbsDt) minAbsDt = absDt;
      if (absDt > 0.65) continue;

      // P wave (atrial depolarization)
      var pArg = (dt + 0.165 * prScale) / 0.022;
      sum += 0.13 * Math.exp(-0.5 * pArg * pArg);
      // Q wave (septal dip, constant anatomical width)
      var qArg = (dt + 0.025) / 0.0062;
      sum -= 0.11 * Math.exp(-0.5 * qArg * qArg);
      // R wave (sharp ventricular depolarization, constant narrow width)
      var rArg = dt / 0.0092;
      sum += 1.18 * Math.exp(-0.5 * rArg * rArg);
      // S wave (crisp nadir returning to J-point)
      var sArg = (dt - 0.024) / 0.0082;
      sum -= 0.27 * Math.exp(-0.5 * sArg * sArg);
      // T wave (asymmetric ventricular repolarization)
      var tSigma = (dt < tCenter ? 0.044 : 0.029) * qtScale;
      var tArg = (dt - tCenter) / tSigma;
      sum += 0.30 * Math.exp(-0.5 * tArg * tArg);
      // Subtle U wave at resting heart rates
      if (safeBpm < 85) {
        var uArg = (dt - 0.40 * qtScale) / 0.025;
        sum += 0.028 * Math.exp(-0.5 * uArg * uArg);
      }
    }

    // Gentle respiratory baseline wander + deterministic analog micro-texture
    sum += 0.022 * Math.sin(timeSec * 1.42) + 0.005 * Math.sin(timeSec * 89) * Math.cos(timeSec * 41);
    return {
      val: sum,
      rPulse: Math.exp(-Math.pow(minAbsDt / 0.042, 2))
    };
  }

  function drawMonitorEcg(canvas, nowMs, opts) {
    if (!canvas) return;
    opts = opts || {};
    var rect = canvas.getBoundingClientRect();
    if (rect.width < 20 || rect.height < 20) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cw = Math.round(rect.width * dpr);
    var ch = Math.round(rect.height * dpr);
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }

    var ctx = canvas.getContext("2d");
    var w = rect.width, h = rect.height;
    var p = themePalette();
    var bpm = opts.bpm || 58;
    var hrvMs = opts.hrvMs || 64;
    var sweepSec = opts.sweepSec || 4.6;
    var startTimeMs = opts.startTimeMs || 0;
    var reduced = !!opts.reduced;
    var strokeColor = opts.strokeColor || p.ok;

    ctx.save();
    ctx.scale(dpr, dpr);

    // Calibrated ECG paper background
    ctx.fillStyle = p.ecgBg;
    ctx.fillRect(0, 0, w, h);

    // Dual ECG millimeter grid (5px minor 1mm + 25px major 5mm)
    ctx.strokeStyle = p.isLight ? "rgba(204, 171, 102, 0.08)" : "rgba(232, 207, 150, 0.045)";
    ctx.lineWidth = 0.75;
    for (var mx = 0; mx <= w; mx += 5) {
      if (mx % 25 === 0) continue;
      ctx.beginPath(); ctx.moveTo(mx, 0); ctx.lineTo(mx, h); ctx.stroke();
    }
    for (var my = 0; my <= h; my += 5) {
      if (my % 25 === 0) continue;
      ctx.beginPath(); ctx.moveTo(0, my); ctx.lineTo(w, my); ctx.stroke();
    }
    ctx.strokeStyle = p.ecgGrid;
    ctx.lineWidth = 1;
    for (var gx = 0; gx <= w; gx += 25) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
    }
    for (var gy = 0; gy <= h; gy += 25) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
    }

    var baseY = h * 0.68;
    var amp = h * 0.46;
    var step = 1.25;

    function drawPassSegment(xStart, xEnd, passNum, alpha, withGlow) {
      if (xEnd <= xStart + 1) return;
      ctx.beginPath();
      var first = true;
      for (var x = xStart; x <= xEnd; x += step) {
        var t = passNum * sweepSec + (x / w) * sweepSec;
        var y = baseY - samplePhysioEcg(t, bpm, hrvMs).val * amp;
        if (first) { ctx.moveTo(x, y); first = false; }
        else ctx.lineTo(x, y);
      }
      var endT = passNum * sweepSec + (xEnd / w) * sweepSec;
      ctx.lineTo(xEnd, baseY - samplePhysioEcg(endT, bpm, hrvMs).val * amp);

      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.strokeStyle = strokeColor;
      if (withGlow) {
        ctx.globalAlpha = alpha * 0.22;
        ctx.lineWidth = 5.0;
        ctx.stroke();
      }
      ctx.globalAlpha = alpha;
      ctx.lineWidth = withGlow ? 2.0 : 1.55;
      ctx.stroke();
    }

    if (reduced) {
      drawPassSegment(0, w, 1, 0.96, true);
    } else {
      var elapsedSec = Math.max(0, (nowMs - startTimeMs) / 1000);
      var passIndex = Math.floor(elapsedSec / sweepSec) + 1;
      var sweepX = ((elapsedSec % sweepSec) / sweepSec) * w;
      var gapW = 28;
      var oldStart = sweepX + gapW;
      var freshStart = Math.max(0, sweepX + gapW - w);

      if (oldStart < w) {
        drawPassSegment(oldStart, w, passIndex - 1, 0.36, false);
      }
      drawPassSegment(freshStart, sweepX, passIndex, 0.98, true);

      // Luminous cardiac monitor cursor dot pulsing on R-peaks
      var headT = passIndex * sweepSec + (sweepX / w) * sweepSec;
      var headSample = samplePhysioEcg(headT, bpm, hrvMs);
      var headY = baseY - headSample.val * amp;

      ctx.globalAlpha = 0.22 + headSample.rPulse * 0.20;
      ctx.fillStyle = strokeColor;
      ctx.beginPath();
      ctx.arc(sweepX, headY, 8.0 + headSample.rPulse * 5.0, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(sweepX, headY, 3.0 + headSample.rPulse * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }

    if (opts.showHud !== false) {
      ctx.globalAlpha = 0.92;
      ctx.font = "600 10.5px Inter, -apple-system, sans-serif";
      ctx.fillStyle = p.axisText;
      var hudLabel = w < 410
        ? "DI · 25 mm/s · " + Math.round(bpm) + " bpm · Sinusal"
        : "Derivação I · 25 mm/s · 10 mm/mV · " + Math.round(bpm) + " bpm · Ritmo Sinusal";
      ctx.fillText(hudLabel, 10, 15);
    }

    ctx.restore();
  }

  function stopLiveEcgCanvases() {
    if (liveEcgLoop.rafId) {
      window.cancelAnimationFrame(liveEcgLoop.rafId);
      liveEcgLoop.rafId = null;
    }
  }

  function mountLiveEcgCanvases() {
    stopLiveEcgCanvases();
    var nodes = document.querySelectorAll(".live-ecg-canvas");
    if (!nodes.length) return;
    if (!liveEcgLoop.startTime) liveEcgLoop.startTime = performance.now();
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function tick(nowMs) {
      var list = document.querySelectorAll(".live-ecg-canvas");
      if (!list.length) {
        liveEcgLoop.rafId = null;
        return;
      }
      var pal = themePalette();
      for (var i = 0; i < list.length; i++) {
        var cv = list[i];
        var bpm = Number(cv.getAttribute("data-ecg-bpm")) || 58;
        var hrv = Number(cv.getAttribute("data-ecg-hrv")) || 64;
        drawMonitorEcg(cv, nowMs, {
          bpm: bpm,
          hrvMs: hrv,
          strokeColor: pal.ok,
          sweepSec: 4.6,
          showHud: true,
          startTimeMs: liveEcgLoop.startTime,
          reduced: reduced
        });
      }
      if (!reduced) {
        liveEcgLoop.rafId = window.requestAnimationFrame(tick);
      } else {
        liveEcgLoop.rafId = null;
      }
    }

    liveEcgLoop.rafId = window.requestAnimationFrame(tick);
  }

  function renderEcgStrip(bpm, opts) {
    opts = opts || {};
    var safeBpm = bpm || 58;
    var safeHrv = opts.hrv || 64;
    return (
      '<div class="app-ecg-wrap">' +
        '<canvas class="live-ecg-canvas" data-ecg-bpm="' + safeBpm + '" data-ecg-hrv="' + safeHrv + '" role="img" aria-label="Traçado ECG Derivação I ao vivo (' + safeBpm + ' bpm)"></canvas>' +
      '</div>'
    );
  }

  function renderPremiumLineChart(points, opts) {
    opts = opts || {};
    var p = themePalette();
    var width = opts.width || 560, height = opts.height || 162;
    var padL = 42, padR = 16, padT = 24, padB = 28;
    var innerW = width - padL - padR, innerH = height - padT - padB;
    var color = opts.color === "info" ? p.info : (opts.color === "warn" ? p.warn : (opts.color || p.gold));
    var unit = opts.unit ? " " + opts.unit : "";
    var gid = nextId("area");

    var vals = points.map(function (pt) { return pt.value; });
    if (typeof opts.targetMin === "number") vals.push(opts.targetMin);
    if (typeof opts.targetMax === "number") vals.push(opts.targetMax);
    var minV = Math.min.apply(null, vals), maxV = Math.max.apply(null, vals), span = maxV - minV || 1;
    minV = Math.max(0, minV - span * 0.16); maxV = maxV + span * 0.18;

    function xFor(i) { return points.length <= 1 ? padL + innerW / 2 : padL + (i / (points.length - 1)) * innerW; }
    function yFor(v) { return padT + (1 - (v - minV) / (maxV - minV)) * innerH; }

    var coords = points.map(function (pt, i) { return { x: xFor(i), y: yFor(pt.value), label: pt.label, value: pt.value, sub: pt.sub || "" }; });
    var gridSvg = "";
    for (var g = 0; g <= 3; g++) {
      var gv = minV + ((maxV - minV) * g) / 3, gy = yFor(gv);
      gridSvg += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (width - padR) + '" y2="' + gy.toFixed(1) + '" stroke="' + p.grid + '" stroke-dasharray="3 4"></line>' +
        '<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-family="Inter, sans-serif" font-size="11" fill="' + p.axisText + '">' + (Math.abs(gv) >= 10 ? Math.round(gv) : gv.toFixed(1)) + '</text>';
    }

    var bandSvg = "";
    if (typeof opts.targetMin === "number" || typeof opts.targetMax === "number") {
      var yTop = yFor(typeof opts.targetMax === "number" ? Math.min(opts.targetMax, maxV) : maxV);
      var yBot = yFor(typeof opts.targetMin === "number" ? Math.max(opts.targetMin, minV) : minV);
      if (yBot > yTop) {
        bandSvg = '<rect x="' + padL + '" y="' + yTop.toFixed(1) + '" width="' + innerW + '" height="' + (yBot - yTop).toFixed(1) + '" fill="' + p.ok + '" opacity="0.11" rx="4"></rect>' +
          '<text x="' + (padL + innerW) + '" y="14" text-anchor="end" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="' + p.ok + '">' + esc(opts.targetLabel || "Faixa alvo") + '</text>';
      }
    }

    var pathD = buildSmoothPath(coords);
    var areaD = pathD + " L" + coords[coords.length - 1].x.toFixed(1) + " " + (padT + innerH) + " L" + coords[0].x.toFixed(1) + " " + (padT + innerH) + " Z";
    var dotsSvg = coords.map(function (c, i) {
      var showLabel = coords.length <= 7 || i === 0 || i === coords.length - 1 || i % Math.ceil(coords.length / 5) === 0;
      return (showLabel ? '<text x="' + c.x.toFixed(1) + '" y="' + (height - 8) + '" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="' + p.axisText + '">' + esc(c.label) + '</text>' : "") +
        (coords.length <= 6 ? '<text x="' + (i === 0 ? c.x + 8 : c.x).toFixed(1) + '" y="' + (c.y - 10).toFixed(1) + '" text-anchor="' + (i === 0 ? 'start' : 'middle') + '" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="' + p.valueText + '">' + c.value + '</text>' : "") +
        '<circle cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="' + (coords.length <= 8 ? 4.2 : 3.2) + '" fill="' + p.nodeFill + '" stroke="' + color + '" stroke-width="2.4"></circle>' +
        '<circle class="svg-hit" cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="13" fill="transparent" data-tip-title="' + esc(c.label) + '" data-tip-value="' + esc(c.value + unit) + '" data-tip-sub="' + esc(c.sub || opts.ariaLabel || "") + '"></circle>';
    }).join("");

    return '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" style="display:block;height:auto;" role="img"><defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + color + '" stop-opacity="0.26"/><stop offset="100%" stop-color="' + color + '" stop-opacity="0.01"/></linearGradient></defs>' + gridSvg + bandSvg + '<path d="' + areaD + '" fill="url(#' + gid + ')"></path><path d="' + pathD + '" fill="none" stroke="' + color + '" stroke-width="2.5" stroke-linecap="round"></path>' + dotsSvg + '</svg>';
  }

  function renderWeightGoalChart(weightHistory, goalKg, projection) {
    var p = themePalette();
    var width = 580, height = 200, padL = 44, padR = 22, padT = 28, padB = 30;
    var innerW = width - padL - padR, innerH = height - padT - padB, gid = nextId("wgoal");
    var actualPts = weightHistory.map(function (h) { return { label: h.date, value: Number(h.value) }; });
    var projPts = projection.points || [], allPts = actualPts.concat(projPts);
    var vals = allPts.map(function (x) { return x.value; }).concat([goalKg]);
    var minV = Math.min.apply(null, vals) - 1.3, maxV = Math.max.apply(null, vals) + 1.3;

    function xFor(i) { return allPts.length <= 1 ? padL + innerW / 2 : padL + (i / (allPts.length - 1)) * innerW; }
    function yFor(v) { return padT + (1 - (v - minV) / (maxV - minV)) * innerH; }

    var actualCoords = actualPts.map(function (x, i) { return { x: xFor(i), y: yFor(x.value), label: x.label, value: x.value }; });
    var projCoords = [actualCoords[actualCoords.length - 1]].concat(projPts.map(function (x, j) { return { x: xFor(actualPts.length + j), y: yFor(x.value), label: x.label, value: x.value }; }));

    var gridSvg = "";
    for (var g = 0; g <= 3; g++) {
      var gv = minV + ((maxV - minV) * g) / 3, gy = yFor(gv);
      gridSvg += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (width - padR) + '" y2="' + gy.toFixed(1) + '" stroke="' + p.grid + '" stroke-dasharray="3 4"></line>' +
        '<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-family="Inter, sans-serif" font-size="11" fill="' + p.axisText + '">' + gv.toFixed(1) + '</text>';
    }

    var yGoal = yFor(goalKg);
    var goalLineSvg =
      '<line x1="' + padL + '" y1="' + yGoal.toFixed(1) + '" x2="' + (width - padR) + '" y2="' + yGoal.toFixed(1) + '" stroke="' + p.ok + '" stroke-width="1.6" stroke-dasharray="5 4"></line>' +
      '<rect x="' + (padL + 6) + '" y="' + (yGoal - 21).toFixed(1) + '" width="112" height="18" rx="9" fill="' + (p.isLight ? "#E4F5EE" : "rgba(58,209,149,0.16)") + '" stroke="' + p.ok + '" stroke-width="1"></rect>' +
      '<text x="' + (padL + 62) + '" y="' + (yGoal - 8.5).toFixed(1) + '" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="' + p.ok + '">Meta: ' + goalKg.toFixed(1) + ' kg</text>';

    var actualPath = buildSmoothPath(actualCoords);
    var actualArea = actualPath + " L" + actualCoords[actualCoords.length - 1].x.toFixed(1) + " " + (padT + innerH) + " L" + actualCoords[0].x.toFixed(1) + " " + (padT + innerH) + " Z";
    var projPath = projCoords.length > 1 ? buildSmoothPath(projCoords) : "";

    var legendSvg = '<g font-family="Inter, sans-serif" font-size="11" font-weight="600"><circle cx="' + (padL + 5) + '" cy="12" r="3.5" fill="' + p.gold + '"></circle><text x="' + (padL + 13) + '" y="16" fill="' + p.valueText + '">Peso real</text><line x1="' + (padL + 84) + '" y1="12" x2="' + (padL + 102) + '" y2="12" stroke="' + p.info + '" stroke-width="2.2" stroke-dasharray="4 3"></line><text x="' + (padL + 108) + '" y="16" fill="' + p.info + '">Projeção (' + esc(projection.monthlyRateLabel) + ')</text></g>';

    var nodesSvg = actualCoords.map(function (c, i) {
      var isLast = i === actualCoords.length - 1, showVal = i === 0 || isLast || i % 2 === 0;
      return '<text x="' + c.x.toFixed(1) + '" y="' + (height - 8) + '" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="' + p.axisText + '">' + esc(c.label) + '</text>' +
        (showVal ? '<text x="' + (i === 0 ? c.x + 16 : c.x).toFixed(1) + '" y="' + (c.y - 8).toFixed(1) + '" text-anchor="' + (i === 0 ? 'start' : 'middle') + '" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="' + p.gold + '">' + c.value.toFixed(1) + '</text>' : '') +
        (isLast ? '<circle cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="8" fill="' + p.gold + '" opacity="0.22"></circle>' : '') +
        '<circle cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="' + (isLast ? 4.8 : 3.6) + '" fill="' + p.nodeFill + '" stroke="' + p.gold + '" stroke-width="2.4"></circle>' +
        '<circle class="svg-hit" cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="13" fill="transparent" data-tip-title="' + esc(c.label) + '" data-tip-value="' + c.value.toFixed(1) + ' kg" data-tip-sub="Distância da meta: ' + Math.max(0, c.value - goalKg).toFixed(1) + ' kg"></circle>';
    }).join("");

    var projNodesSvg = projCoords.slice(1).map(function (c, idx) {
      var isTarget = idx === projCoords.length - 2;
      return '<text x="' + c.x.toFixed(1) + '" y="' + (height - 8) + '" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="600" fill="' + p.info + '">' + esc(c.label) + '</text>' +
        '<text x="' + c.x.toFixed(1) + '" y="' + (c.y - 10).toFixed(1) + '" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="' + p.info + '">' + c.value.toFixed(1) + (isTarget ? ' ★' : '') + '</text>' +
        '<circle cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="4.5" fill="' + p.nodeFill + '" stroke="' + p.info + '" stroke-width="2.2"></circle>' +
        '<circle class="svg-hit" cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="13" fill="transparent" data-tip-title="Projeção ' + esc(c.label) + '" data-tip-value="' + c.value.toFixed(1) + ' kg" data-tip-sub="' + (isTarget ? 'Chegada na meta' : 'Ritmo ' + projection.monthlyRateLabel) + '"></circle>';
    }).join("");

    return '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" style="display:block;height:auto;" role="img"><defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + p.gold + '" stop-opacity="0.26"/><stop offset="100%" stop-color="' + p.gold + '" stop-opacity="0.01"/></linearGradient></defs>' + legendSvg + gridSvg + goalLineSvg + '<path d="' + actualArea + '" fill="url(#' + gid + ')"></path><path d="' + actualPath + '" fill="none" stroke="' + p.gold + '" stroke-width="2.8" stroke-linecap="round"></path>' + (projPath ? '<path d="' + projPath + '" fill="none" stroke="' + p.info + '" stroke-width="2.3" stroke-dasharray="5 4" stroke-linecap="round"></path>' : '') + nodesSvg + projNodesSvg + '</svg>';
  }

  function renderBodyGroupedBars(assessments) {
    var p = themePalette();
    var width = 580, height = 200, padL = 40, padR = 16, padT = 32, padB = 30;
    var innerW = width - padL - padR, innerH = height - padT - padB, maxV = 0;
    assessments.forEach(function (a) { maxV = Math.max(maxV, a.skeletalMuscleKg, a.fatMassKg); });
    maxV = Math.ceil((maxV + 4) / 5) * 5;
    function yFor(v) { return padT + (1 - v / maxV) * innerH; }

    var gridSvg = "";
    for (var g = 0; g <= 3; g++) {
      var gv = (maxV * g) / 3, gy = yFor(gv);
      gridSvg += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (width - padR) + '" y2="' + gy.toFixed(1) + '" stroke="' + p.grid + '" stroke-dasharray="3 4"></line>' +
        '<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-family="Inter, sans-serif" font-size="11" fill="' + p.axisText + '">' + Math.round(gv) + '</text>';
    }
    var legendSvg = '<g font-family="Inter, sans-serif" font-size="11.5" font-weight="600"><rect x="' + padL + '" y="6" width="11" height="11" rx="3" fill="' + p.gold + '"></rect><text x="' + (padL + 16) + '" y="15.5" fill="' + p.valueText + '">Massa muscular (kg)</text><rect x="' + (padL + 165) + '" y="6" width="11" height="11" rx="3" fill="' + p.fatBar + '"></rect><text x="' + (padL + 181) + '" y="15.5" fill="' + p.axisText + '">Massa gorda (kg)</text></g>';

    var slotW = innerW / assessments.length, barW = Math.min(38, slotW * 0.28), gap = 7;
    var barsSvg = assessments.map(function (a, i) {
      var cx = padL + slotW * i + slotW / 2, xMus = cx - barW - gap / 2, xFat = cx + gap / 2;
      var yMus = yFor(a.skeletalMuscleKg), yFat = yFor(a.fatMassKg);
      var shortDate = a.date.slice(0, 5) + "/" + a.date.slice(-2);
      return '<rect x="' + xMus.toFixed(1) + '" y="' + yMus.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + ((padT + innerH) - yMus).toFixed(1) + '" rx="5" fill="' + p.gold + '" class="svg-hit" data-tip-title="' + esc(a.date) + ' · Músculo" data-tip-value="' + a.skeletalMuscleKg.toFixed(1) + ' kg" data-tip-sub="' + esc(a.method) + '"></rect>' +
        '<text x="' + (xMus + barW / 2).toFixed(1) + '" y="' + (yMus - 6).toFixed(1) + '" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="' + p.gold + '">' + a.skeletalMuscleKg.toFixed(1) + '</text>' +
        '<rect x="' + xFat.toFixed(1) + '" y="' + yFat.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + ((padT + innerH) - yFat).toFixed(1) + '" rx="5" fill="' + p.fatBar + '" class="svg-hit" data-tip-title="' + esc(a.date) + ' · Gordura" data-tip-value="' + a.fatMassKg.toFixed(1) + ' kg" data-tip-sub="' + a.bodyFatPct.toFixed(1) + '% gordura"></rect>' +
        '<text x="' + (xFat + barW / 2).toFixed(1) + '" y="' + (yFat - 6).toFixed(1) + '" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="' + p.axisText + '">' + a.fatMassKg.toFixed(1) + '</text>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (height - 8) + '" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="' + p.axisText + '">' + esc(shortDate) + '</text>';
    }).join("");
    return '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" style="display:block;height:auto;" role="img">' + legendSvg + gridSvg + barsSvg + '</svg>';
  }

  function renderRangeGauge(marker) {
    var p = themePalette();
    var curr = marker.history[marker.history.length - 1].value;
    var minScale = Math.min(marker.labMin, marker.doctorMin, curr), maxScale = Math.max(marker.labMax, marker.doctorMax, curr);
    var pad = (maxScale - minScale) * 0.18 || 5, lo = Math.max(0, minScale - pad), hi = maxScale + pad, span = hi - lo || 1;
    function pct(v) { return Math.max(2, Math.min(98, ((v - lo) / span) * 100)); }
    var docLeft = pct(marker.doctorMin), docRight = pct(marker.doctorMax), labLeft = pct(marker.labMin), labRight = pct(marker.labMax), pos = pct(curr);
    var inDoc = curr >= marker.doctorMin && curr <= marker.doctorMax, inLab = curr >= marker.labMin && curr <= marker.labMax;
    var dotColor = inDoc ? p.ok : (inLab ? p.warn : p.alert);
    return '<div class="range-gauge-wrap"><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px;flex-wrap:wrap;gap:6px;"><span style="color:var(--text-secondary);">Atual: <strong class="tabular" style="color:' + dotColor + ';">' + curr + ' ' + esc(marker.unit) + '</strong></span><span style="color:var(--accent);font-weight:600;">Alvo médico: ' + esc(window.EncorpeiData.formatRange(marker.doctorMin, marker.doctorMax, marker.unit)) + '</span></div><div class="range-gauge-track"><div class="range-zone-lab" style="left:' + labLeft.toFixed(1) + '%;width:' + Math.max(2, labRight - labLeft).toFixed(1) + '%;"></div><div class="range-zone-doc" style="left:' + docLeft.toFixed(1) + '%;width:' + Math.max(2, docRight - docLeft).toFixed(1) + '%;"></div><div class="range-marker" style="left:' + pos.toFixed(1) + '%;background:' + dotColor + ';"></div></div><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px 12px;font-size:12px;color:var(--text-muted);margin-top:6px;"><span>Verde: alvo do médico</span><span>Cinza: padrão lab (' + esc(window.EncorpeiData.formatRange(marker.labMin, marker.labMax, marker.unit)) + ')</span></div></div>';
  }

  function renderLabPremiumChart(marker) {
    var p = themePalette();
    var width = 560, height = 200, padL = 44, padR = 20, padT = 28, padB = 30;
    var innerW = width - padL - padR, innerH = height - padT - padB, gid = nextId("lab");
    var hist = marker.history, vals = hist.map(function (h) { return h.value; }).concat([marker.doctorMin, marker.doctorMax, marker.labMax]);
    var minV = Math.min.apply(null, vals), maxV = Math.max.apply(null, vals), span = maxV - minV || 1;
    minV = Math.max(0, minV - span * 0.14); maxV = maxV + span * 0.18;
    function xFor(i) { return hist.length <= 1 ? padL + innerW / 2 : padL + (i / (hist.length - 1)) * innerW; }
    function yFor(v) { return padT + (1 - (v - minV) / (maxV - minV)) * innerH; }

    var coords = hist.map(function (h, i) {
      var inDoc = h.value >= marker.doctorMin && h.value <= marker.doctorMax, inLab = h.value >= marker.labMin && h.value <= marker.labMax;
      return { x: xFor(i), y: yFor(h.value), label: h.date, value: h.value, color: inDoc ? p.ok : (inLab ? p.warn : p.alert) };
    });
    var gridSvg = "";
    for (var g = 0; g <= 3; g++) {
      var gv = minV + ((maxV - minV) * g) / 3, gy = yFor(gv);
      gridSvg += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (width - padR) + '" y2="' + gy.toFixed(1) + '" stroke="' + p.grid + '" stroke-dasharray="3 4"></line>' +
        '<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-family="Inter, sans-serif" font-size="11" fill="' + p.axisText + '">' + (Math.abs(gv) >= 10 ? Math.round(gv) : gv.toFixed(1)) + '</text>';
    }
    var yDocTop = yFor(Math.min(marker.doctorMax, maxV)), yDocBot = yFor(Math.max(marker.doctorMin, minV));
    var docBand = '<rect x="' + padL + '" y="' + yDocTop.toFixed(1) + '" width="' + innerW + '" height="' + Math.max(4, yDocBot - yDocTop).toFixed(1) + '" fill="' + p.ok + '" opacity="0.12" rx="4"></rect><line x1="' + padL + '" y1="' + yDocTop.toFixed(1) + '" x2="' + (width - padR) + '" y2="' + yDocTop.toFixed(1) + '" stroke="' + p.ok + '" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.7"></line>';
    var labLine = (marker.labMax !== marker.doctorMax && marker.labMax < maxV)
      ? '<line x1="' + padL + '" y1="' + yFor(marker.labMax).toFixed(1) + '" x2="' + (width - padR) + '" y2="' + yFor(marker.labMax).toFixed(1) + '" stroke="' + p.labLine + '" stroke-width="1.1" stroke-dasharray="3 4"></line><text x="' + (width - padR) + '" y="' + (yFor(marker.labMax) - 4).toFixed(1) + '" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" fill="' + p.axisText + '">Teto Lab: ' + marker.labMax + '</text>'
      : "";
    var legendSvg = '<text x="' + padL + '" y="14" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="' + p.ok + '">Alvo ' + esc(marker.doctorOwner) + ': ' + esc(window.EncorpeiData.formatRange(marker.doctorMin, marker.doctorMax, marker.unit)) + '</text>';
    var pathD = buildSmoothPath(coords);
    var areaD = pathD + " L" + coords[coords.length - 1].x.toFixed(1) + " " + (padT + innerH) + " L" + coords[0].x.toFixed(1) + " " + (padT + innerH) + " Z";
    var nodesSvg = coords.map(function (c, i) {
      var prev = i > 0 ? coords[i - 1].value : null;
      var subTip = prev != null ? "Variação: " + (c.value - prev >= 0 ? "+" : "") + (c.value - prev).toFixed(1) + " " + marker.unit : "Referência inicial";
      return '<text x="' + c.x.toFixed(1) + '" y="' + (height - 8) + '" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="' + p.axisText + '">' + esc(c.label) + '</text>' +
        '<text x="' + c.x.toFixed(1) + '" y="' + (c.y - 11).toFixed(1) + '" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="' + c.color + '">' + c.value + '</text>' +
        '<circle cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="8" fill="' + c.color + '" opacity="0.18"></circle>' +
        '<circle cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="4.6" fill="' + p.nodeFill + '" stroke="' + c.color + '" stroke-width="2.6"></circle>' +
        '<circle class="svg-hit" cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="14" fill="transparent" data-tip-title="' + esc(marker.name + " · " + c.label) + '" data-tip-value="' + c.value + ' ' + esc(marker.unit) + '" data-tip-sub="' + esc(subTip) + '"></circle>';
    }).join("");
    return '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" style="display:block;height:auto;" role="img"><defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + p.gold + '" stop-opacity="0.24"/><stop offset="100%" stop-color="' + p.gold + '" stop-opacity="0.01"/></linearGradient></defs>' + legendSvg + gridSvg + docBand + labLine + '<path d="' + areaD + '" fill="url(#' + gid + ')"></path><path d="' + pathD + '" fill="none" stroke="' + p.gold + '" stroke-width="2.4" stroke-linecap="round"></path>' + nodesSvg + '</svg>';
  }

  function renderMacroDonut(protein, carbs, fat, totalKcal) {
    var p = themePalette(), pKcal = protein * 4, cKcal = carbs * 4, fKcal = fat * 9, sum = pKcal + cKcal + fKcal || 1;
    var r = 38, circ = 2 * Math.PI * r;
    var pLen = (pKcal / sum) * circ, cLen = (cKcal / sum) * circ, fLen = (fKcal / sum) * circ;
    return '<svg width="96" height="96" viewBox="0 0 106 106" aria-label="Distribuição de macros" style="flex-shrink:0;"><circle cx="53" cy="53" r="' + r + '" fill="none" stroke="' + p.track + '" stroke-width="11"></circle><circle cx="53" cy="53" r="' + r + '" fill="none" stroke="' + p.gold + '" stroke-width="11" stroke-dasharray="' + pLen.toFixed(1) + ' ' + circ.toFixed(1) + '" transform="rotate(-90 53 53)"></circle><circle cx="53" cy="53" r="' + r + '" fill="none" stroke="' + p.info + '" stroke-width="11" stroke-dasharray="' + cLen.toFixed(1) + ' ' + circ.toFixed(1) + '" stroke-dashoffset="-' + pLen.toFixed(1) + '" transform="rotate(-90 53 53)"></circle><circle cx="53" cy="53" r="' + r + '" fill="none" stroke="' + p.warn + '" stroke-width="11" stroke-dasharray="' + fLen.toFixed(1) + ' ' + circ.toFixed(1) + '" stroke-dashoffset="-' + (pLen + cLen).toFixed(1) + '" transform="rotate(-90 53 53)"></circle><text x="53" y="51" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800" fill="' + p.valueText + '">' + Math.round(totalKcal) + '</text><text x="53" y="66" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="' + p.axisText + '">kcal</text></svg>';
  }

  function renderHrZonesBar(zones) {
    var p = themePalette(), total = zones.reduce(function (s, z) { return s + z.min; }, 0) || 1;
    return '<div><div style="display:flex;height:10px;border-radius:999px;overflow:hidden;gap:2px;background:' + p.track + ';">' +
      zones.map(function (z) { return z.min ? '<div style="width:' + ((z.min / total) * 100).toFixed(1) + '%;background:' + z.color + ';"></div>' : ""; }).join("") +
      '</div><div style="display:flex;flex-wrap:wrap;gap:6px 10px;margin-top:7px;font-size:12.5px;color:var(--text-secondary);">' +
      zones.map(function (z) { return '<span><span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:' + z.color + ';margin-right:4px;"></span><strong>' + esc(z.zone.split(" ")[0]) + '</strong> ' + z.min + 'm</span>'; }).join("") +
      '</div></div>';
  }

  function renderSleepBar(stages) {
    var p = themePalette(), total = stages.deep + stages.rem + stages.light + stages.awake;
    return '<div><div style="display:flex;height:10px;border-radius:999px;overflow:hidden;gap:2px;background:' + p.track + ';"><div style="width:' + ((stages.deep / total) * 100).toFixed(1) + '%;background:' + p.gold + ';"></div><div style="width:' + ((stages.rem / total) * 100).toFixed(1) + '%;background:' + p.info + ';"></div><div style="width:' + ((stages.light / total) * 100).toFixed(1) + '%;background:' + p.fatBar + ';"></div><div style="width:' + ((stages.awake / total) * 100).toFixed(1) + '%;background:' + p.warn + ';"></div></div><div style="display:flex;flex-wrap:wrap;gap:5px 10px;margin-top:7px;font-size:12.5px;color:var(--text-secondary);"><span><strong style="color:' + p.gold + ';">Prof.:</strong> ' + stages.deepLabel + '</span><span><strong style="color:' + p.info + ';">REM:</strong> ' + stages.remLabel + '</span><span><strong>Leve:</strong> ' + stages.lightLabel + '</span><span><strong style="color:' + p.warn + ';">Acord.:</strong> ' + stages.awakeLabel + '</span></div></div>';
  }

  function renderMuscleVolumeBars(volumeMap) {
    var entries = Object.keys(volumeMap).map(function (k) { return { muscle: k, sets: volumeMap[k] }; }).sort(function (a, b) { return b.sets - a.sets; });
    var maxSets = Math.max(18, entries.length ? entries[0].sets : 18);
    return '<div style="display:flex;flex-direction:column;gap:8px;">' + entries.map(function (e) {
      return '<div><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:3px;"><span style="font-weight:600;">' + esc(e.muscle) + '</span><span class="tabular" style="color:var(--text-secondary);"><strong>' + e.sets + '</strong> séries/sem</span></div><div class="progress-track"><div class="progress-fill" style="width:' + Math.min(100, Math.round((e.sets / maxSets) * 100)) + '%;"></div></div></div>';
    }).join("") + '</div>';
  }

  function renderFallbackMealSvg(type) {
    var p = themePalette();
    return '<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" role="img"><rect width="400" height="250" fill="' + (p.isLight ? "#EFEDE7" : "#181C25") + '"/><circle cx="200" cy="125" r="96" fill="' + (p.isLight ? "#FFFFFF" : "#232836") + '" stroke="' + p.gold + '" stroke-opacity="0.4" stroke-width="3"/>' + (type === "chicken" ? '<ellipse cx="165" cy="108" rx="38" ry="22" fill="#D4AF6A"/><circle cx="235" cy="105" r="28" fill="#C9B996"/><circle cx="232" cy="155" r="22" fill="#7D5239"/><circle cx="164" cy="154" r="19" fill="#3AD195"/>' : '<ellipse cx="180" cy="125" rx="46" ry="34" fill="#E6B84C"/><circle cx="240" cy="112" r="24" fill="#BFA882"/><circle cx="236" cy="154" r="13" fill="#F0D89E"/>') + '</svg>';
  }

  function renderHumanBody360(opts) {
    opts = opts || {};
    var p = themePalette();
    var isLight = typeof opts.isLight === "boolean" ? opts.isLight : p.isLight;
    var pct = Math.max(0, Math.min(100, Number(opts.pct || 0)));
    var startPct = typeof opts.startPct === "number" ? Math.max(0, Math.min(100, opts.startPct)) : pct;
    var bodyModel = opts.bodyModel === "feminino" ? "feminino" : "masculino";
    var primaryGoal = opts.primaryGoal || "secar";
    var painZones = opts.painZones || [];
    var uidBase = nextId("body360");

    // Anatomically proportional 8.2-head Vitruvian silhouettes centered at x=120, y=20..420
    var malePath =
      "M120 20 " +
      "C133 20 139 30 139 44 C139 56 134 65 129 69 " +
      "L130 82 C137 86 154 91 166 98 C174 103 179 112 181 124 " +
      "C184 146 187 172 191 198 C194 216 197 232 195 244 C193 252 186 252 183 244 " +
      "C179 228 175 204 170 178 C166 158 162 142 157 134 " +
      "C156 152 153 174 148 196 C152 210 156 222 156 236 " +
      "C156 264 152 292 149 320 C152 346 151 372 144 402 " +
      "C149 409 154 414 152 418 C148 421 134 421 131 417 C129 412 130 404 131 396 " +
      "C132 372 133 346 131 320 C129 294 127 268 124 249 " +
      "C122 246 118 246 116 249 " +
      "C113 268 111 294 109 320 C107 346 108 372 109 396 " +
      "C110 404 111 412 109 417 C106 421 92 421 88 418 C86 414 91 409 96 402 " +
      "C89 372 88 346 91 320 C88 292 84 264 84 236 " +
      "C84 222 88 210 92 196 C87 174 84 152 83 134 " +
      "C78 142 74 158 70 178 C65 204 61 228 57 244 " +
      "C54 252 47 252 45 244 C43 232 46 216 49 198 " +
      "C53 172 56 146 59 124 C61 112 66 103 74 98 " +
      "C86 91 103 86 110 82 L111 69 " +
      "C106 65 101 56 101 44 C101 30 107 20 120 20 Z";

    var femalePath =
      "M120 22 " +
      "C132 22 138 32 138 45 C138 57 133 65 128 69 " +
      "L129 83 C136 87 150 92 160 99 C168 104 172 113 174 126 " +
      "C177 148 180 174 184 199 C187 216 189 231 187 242 C185 250 179 250 176 242 " +
      "C172 226 168 202 164 178 C160 158 156 142 151 135 " +
      "C151 154 147 173 142 192 C148 206 158 220 158 238 " +
      "C158 266 151 294 147 320 C150 346 149 374 142 403 " +
      "C147 410 151 415 149 418 C145 421 133 421 130 417 C128 412 129 404 130 396 " +
      "C131 372 132 346 130 320 C128 294 126 268 123 249 " +
      "C122 246 118 246 117 249 " +
      "C114 268 112 294 110 320 C108 346 109 372 110 396 " +
      "C111 404 112 412 110 417 C107 421 95 421 91 418 C89 415 93 410 98 403 " +
      "C91 374 90 346 93 320 C89 294 82 266 82 238 " +
      "C82 220 92 206 98 192 C93 173 89 154 89 135 " +
      "C84 142 80 158 76 178 C72 202 68 226 64 242 " +
      "C61 250 55 250 53 242 C51 231 53 216 56 199 " +
      "C60 174 63 148 66 126 C68 113 72 104 80 99 " +
      "C90 92 104 87 111 83 L112 69 " +
      "C107 65 102 57 102 45 C102 32 108 22 120 22 Z";

    var bodyPath = bodyModel === "feminino" ? femalePath : malePath;
    var bodyTop = 20, bodyBottom = 421, bodyH = bodyBottom - bodyTop;
    var targetFillH = (pct / 100) * bodyH;
    var targetTopY = bodyBottom - targetFillH;
    var initFillH = (startPct / 100) * bodyH;
    var initTopY = bodyBottom - initFillH;

    // Theme-tuned glass & liquid palette
    var glassFill = isLight ? "rgba(18, 42, 68, 0.055)" : "rgba(167, 199, 220, 0.075)";
    var glassStroke = isLight ? "rgba(18, 42, 68, 0.24)" : "rgba(230, 196, 120, 0.34)";
    var guideStroke = isLight ? "rgba(18, 42, 68, 0.11)" : "rgba(167, 199, 220, 0.14)";
    var fillStroke = isLight ? "#9E7322" : "#F3D998";
    var waveStroke = isLight ? "#C89B3C" : "#FFF1C7";
    var tagBg = isLight ? "#FFFFFF" : "#111B27";
    var tagBorder = isLight ? "rgba(158, 115, 34, 0.45)" : "rgba(230, 196, 120, 0.55)";
    var tagText = isLight ? "#0E1824" : "#F7E6B6";

    // Goal-specific subtle anatomical aura highlight
    var goalAuraSvg = "";
    if (primaryGoal === "perder_peso" || primaryGoal === "secar") {
      goalAuraSvg = '<ellipse cx="120" cy="196" rx="34" ry="18" fill="none" stroke="' + (isLight ? "#AD822D" : "#E6C478") + '" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.55"/>';
    } else if (primaryGoal === "ganhar_massa" || primaryGoal === "ganhar_peso") {
      goalAuraSvg = '<path d="M84 118 Q120 104 156 118" fill="none" stroke="' + (isLight ? "#0D7E5F" : "#3AD195") + '" stroke-width="1.6" opacity="0.6"/><ellipse cx="101" cy="276" rx="13" ry="26" fill="none" stroke="' + (isLight ? "#0D7E5F" : "#3AD195") + '" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.45"/><ellipse cx="139" cy="276" rx="13" ry="26" fill="none" stroke="' + (isLight ? "#0D7E5F" : "#3AD195") + '" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.45"/>';
    } else if (primaryGoal === "fisioterapia") {
      goalAuraSvg = '<line x1="120" y1="86" x2="120" y2="236" stroke="' + (isLight ? "#245C82" : "#7EC4E8") + '" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.65"/>';
    }

    // Interactive clickable joint hotspots directly on the human body
    var joints = [
      { id: "ombro", label: "Ombro", x: bodyModel === "feminino" ? 160 : 165, y: 112, tagX: 204, tagY: 112 },
      { id: "quadril", label: "Quadril", x: 150, y: 224, tagX: 204, tagY: 224 },
      { id: "joelho", label: "Joelho", x: 141, y: 320, tagX: 204, tagY: 320 }
    ];
    var hotspotsSvg = joints.map(function (j) {
      var active = painZones.indexOf(j.id) !== -1;
      var col = active ? (isLight ? "#C73E3E" : "#F57E73") : (isLight ? "rgba(18,42,68,0.34)" : "rgba(230,196,120,0.42)");
      return (
        '<g class="v360-joint-hit ' + (active ? "is-active" : "") + '" data-action="toggle-v360-pain" data-zone="' + j.id + '" role="button" tabindex="0" aria-label="Alternar foco de dor no ' + j.label + '">' +
          (active
            ? '<circle cx="' + j.x + '" cy="' + j.y + '" r="15" fill="' + col + '" opacity="0.18" class="v360-pulse-ring"/>' +
              '<circle cx="' + j.x + '" cy="' + j.y + '" r="9" fill="' + col + '" opacity="0.28"/>' +
              '<line x1="' + (j.x + 7) + '" y1="' + j.y + '" x2="' + (j.tagX - 4) + '" y2="' + j.tagY + '" stroke="' + col + '" stroke-width="1.1" stroke-dasharray="2 2"/>' +
              '<rect x="' + (j.tagX - 4) + '" y="' + (j.tagY - 10) + '" width="56" height="20" rx="10" fill="' + (isLight ? "#FFF1F0" : "rgba(240,101,101,0.18)") + '" stroke="' + col + '" stroke-width="1"/>' +
              '<text x="' + (j.tagX + 24) + '" y="' + (j.tagY + 3.5) + '" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="' + col + '">' + j.label + '</text>'
            : '<circle cx="' + j.x + '" cy="' + j.y + '" r="7" fill="transparent" stroke="' + col + '" stroke-width="1" stroke-dasharray="2 2" opacity="0.7"/>') +
          '<circle cx="' + j.x + '" cy="' + j.y + '" r="' + (active ? 4.2 : 2.6) + '" fill="' + (active ? col : "transparent") + '" stroke="' + col + '" stroke-width="1.6"/>' +
          '<circle cx="' + j.x + '" cy="' + j.y + '" r="16" fill="transparent"/>' +
        '</g>'
      );
    }).join("");

    // Left-side composition stratum markers (auto-faded if within ±22px of active altimeter pill to guarantee zero overlap)
    var strata = [
      { y: 368, label: "Base & Água" },
      { y: 278, label: "Força & Pernas" },
      { y: 186, label: "Metabolismo" },
      { y: 112, label: "Cardio & Sono" },
      { y: 44, label: "Mente 360°" }
    ];
    var clampedInitTagY = Math.max(30, Math.min(406, initTopY));
    var clampedTargetTagY = Math.max(30, Math.min(406, targetTopY));

    var strataSvg = strata.map(function (st) {
      var nearAltimeter = Math.abs(st.y - clampedTargetTagY) < 24;
      var reached = targetTopY <= st.y + 8;
      var stCol = reached ? (isLight ? "#9E7322" : "#F1D38A") : (isLight ? "rgba(18,42,68,0.52)" : "rgba(214,228,242,0.52)");
      return '<text x="-28" y="' + (st.y + 3) + '" font-family="Inter, sans-serif" font-size="8.8" font-weight="' + (reached ? "700" : "500") + '" fill="' + stCol + '" opacity="' + (nearAltimeter ? "0" : "1") + '">' + st.label + '</text>';
    }).join("");

    return (
      '<svg class="v360-body-svg" viewBox="-34 0 302 440" role="img" aria-label="Silhueta do corpo humano preenchida em ' + pct + '%" data-target-pct="' + pct + '" data-body-top="' + bodyTop + '" data-body-bottom="' + bodyBottom + '">' +
        '<defs>' +
          '<linearGradient id="' + uidBase + '-fill" x1="0%" y1="100%" x2="10%" y2="0%">' +
            '<stop offset="0%" stop-color="' + (isLight ? "#2B6287" : "#2D648A") + '" stop-opacity="' + (isLight ? "0.86" : "0.90") + '"/>' +
            '<stop offset="48%" stop-color="' + (isLight ? "#6EA3C2" : "#78AFCE") + '" stop-opacity="' + (isLight ? "0.82" : "0.86") + '"/>' +
            '<stop offset="82%" stop-color="' + (isLight ? "#D2A64F" : "#E6C478") + '" stop-opacity="' + (isLight ? "0.90" : "0.92") + '"/>' +
            '<stop offset="100%" stop-color="' + (isLight ? "#F0D38C" : "#FAF0CF") + '" stop-opacity="0.96"/>' +
          '</linearGradient>' +
          '<linearGradient id="' + uidBase + '-sheen" x1="0%" y1="0%" x2="100%" y2="0%">' +
            '<stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>' +
            '<stop offset="45%" stop-color="#FFFFFF" stop-opacity="0.02"/>' +
            '<stop offset="100%" stop-color="#0B121B" stop-opacity="0.22"/>' +
          '</linearGradient>' +
          '<clipPath id="' + uidBase + '-body-clip"><path d="' + bodyPath + '"/></clipPath>' +
          '<clipPath id="' + uidBase + '-level-clip">' +
            '<rect class="v360-level-rect" x="30" y="' + initTopY.toFixed(1) + '" width="185" height="' + initFillH.toFixed(1) + '" data-target-y="' + targetTopY.toFixed(1) + '" data-target-h="' + targetFillH.toFixed(1) + '"/>' +
          '</clipPath>' +
        '</defs>' +

        /* Subtle floor halo under feet */
        '<ellipse cx="120" cy="424" rx="54" ry="8" fill="' + (isLight ? "rgba(173,130,45,0.14)" : "rgba(230,196,120,0.16)") + '"/>' +
        '<ellipse cx="120" cy="424" rx="32" ry="4" fill="' + (isLight ? "rgba(47,100,137,0.14)" : "rgba(167,199,220,0.18)") + '"/>' +

        /* Left anatomical stratum labels */
        strataSvg +

        /* 1. TRANSLUCENT UNFILLED HUMAN BODY SILHOUETTE */
        '<path d="' + bodyPath + '" fill="' + glassFill + '" stroke="' + glassStroke + '" stroke-width="1.45" stroke-linejoin="round"/>' +

        /* Subtle internal biometric scan lines inside translucent silhouette */
        '<g clip-path="url(#' + uidBase + '-body-clip)" opacity="0.85">' +
          '<line x1="120" y1="26" x2="120" y2="246" stroke="' + guideStroke + '" stroke-width="1" stroke-dasharray="3 4"/>' +
          '<line x1="60" y1="114" x2="180" y2="114" stroke="' + guideStroke + '" stroke-width="0.9"/>' +
          '<line x1="76" y1="168" x2="164" y2="168" stroke="' + guideStroke + '" stroke-width="0.8" stroke-dasharray="2 3"/>' +
          '<line x1="78" y1="224" x2="162" y2="224" stroke="' + guideStroke + '" stroke-width="0.9"/>' +
          '<line x1="80" y1="320" x2="160" y2="320" stroke="' + guideStroke + '" stroke-width="0.8" stroke-dasharray="2 3"/>' +
        '</g>' +

        /* 2. RISING LIQUID COMPOSITION FILL (CLIPPED BY FILL LEVEL + BODY PATH) */
        '<g clip-path="url(#' + uidBase + '-level-clip)">' +
          '<path d="' + bodyPath + '" fill="url(#' + uidBase + '-fill)"/>' +
          '<path d="' + bodyPath + '" fill="url(#' + uidBase + '-sheen)"/>' +
          /* Delicate glowing stratum bands inside filled region */
          '<g clip-path="url(#' + uidBase + '-body-clip)" opacity="0.32">' +
            '<line x1="40" y1="365" x2="200" y2="365" stroke="#FFFFFF" stroke-width="0.8"/>' +
            '<line x1="40" y1="295" x2="200" y2="295" stroke="#FFFFFF" stroke-width="0.8"/>' +
            '<line x1="40" y1="224" x2="200" y2="224" stroke="#FFFFFF" stroke-width="0.9"/>' +
            '<line x1="40" y1="152" x2="200" y2="152" stroke="#FFFFFF" stroke-width="0.8"/>' +
          '</g>' +
          '<path d="' + bodyPath + '" fill="none" stroke="' + fillStroke + '" stroke-width="1.8" stroke-linejoin="round"/>' +
        '</g>' +

        /* 3. LUMINOUS LIQUID MENISCUS WAVE AT CURRENT FILL HEIGHT */
        (pct > 0 && pct < 100
          ? '<g clip-path="url(#' + uidBase + '-body-clip)">' +
              '<g class="v360-wave-anchor" transform="translate(0 ' + initTopY.toFixed(1) + ')" data-target-ty="' + targetTopY.toFixed(1) + '">' +
                '<path class="v360-wave-path" d="M20 0 Q45 -4 70 0 T120 0 T170 0 T220 0" fill="none" stroke="' + waveStroke + '" stroke-width="2.4" opacity="0.92"/>' +
                '<path class="v360-wave-path-soft" d="M20 2 Q50 5 80 2 T140 2 T220 2" fill="none" stroke="' + waveStroke + '" stroke-width="4.5" opacity="0.22"/>' +
              '</g>' +
            '</g>'
          : '') +

        /* Live level indicator pill on left margin (altimeter style — zero collision with right joint callouts or strata) */
        '<g class="v360-level-tag" transform="translate(0 ' + clampedInitTagY.toFixed(1) + ')" data-target-ty="' + clampedTargetTagY.toFixed(1) + '">' +
          '<rect x="-28" y="-12" width="54" height="24" rx="12" fill="' + tagBg + '" stroke="' + tagBorder + '" stroke-width="1.3"/>' +
          '<text x="-1" y="4" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="800" fill="' + tagText + '">' + pct + '%</text>' +
          '<line x1="26" y1="0" x2="72" y2="0" stroke="' + tagBorder + '" stroke-width="1.2" stroke-dasharray="2 2"/>' +
        '</g>' +

        /* 4. GOAL AURA + CLICKABLE JOINT PAIN HOTSPOTS */
        goalAuraSvg +
        hotspotsSvg +
      '</svg>'
    );
  }

  function renderDailyCaloriesChart(dailyHistory, todayTotals, targetKcal) {
    var p = themePalette();
    var hist = (dailyHistory || []).slice(-6);
    var todayKcal = Math.round((todayTotals && todayTotals.kcal) || 0);
    var todayProt = Math.round((todayTotals && todayTotals.protein) || 0);
    var target = Math.max(1200, Number(targetKcal) || 2150);
    var days = hist.map(function (d) {
      return { label: d.day, subDate: d.date, kcal: Math.round(d.kcal), protein: Math.round(d.protein || 150), isToday: false };
    }).concat([{ label: "Hoje", subDate: "Ao vivo", kcal: todayKcal, protein: todayProt, isToday: true }]);

    var width = 620, height = 216, padL = 48, padR = 20, padT = 30, padB = 34;
    var innerW = width - padL - padR, innerH = height - padT - padB;
    var maxVal = Math.max(target * 1.18, Math.max.apply(null, days.map(function (d) { return d.kcal; })) * 1.12);
    maxVal = Math.ceil(maxVal / 250) * 250;
    function yFor(v) { return padT + (1 - v / maxVal) * innerH; }

    var gid = nextId("calbar");
    var gridSvg = "";
    for (var g = 0; g <= 3; g++) {
      var gv = Math.round((maxVal * g) / 3), gy = yFor(gv);
      gridSvg += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (width - padR) + '" y2="' + gy.toFixed(1) + '" stroke="' + p.grid + '" stroke-dasharray="3 4"/>' +
        '<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" fill="' + p.axisText + '">' + gv + '</text>';
    }

    var yTarget = yFor(target);
    var targetLine =
      '<line x1="' + padL + '" y1="' + yTarget.toFixed(1) + '" x2="' + (width - padR) + '" y2="' + yTarget.toFixed(1) + '" stroke="' + p.gold + '" stroke-width="1.6" stroke-dasharray="6 4"/>' +
      '<rect x="' + (width - padR - 122) + '" y="4" width="122" height="18" rx="9" fill="' + (p.isLight ? "#FAF3E0" : "rgba(230,196,120,0.18)") + '" stroke="' + p.gold + '" stroke-width="1"/>' +
      '<text x="' + (width - padR - 61) + '" y="16" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="' + p.gold + '">Meta: ' + target.toLocaleString("pt-BR") + ' kcal</text>';

    var slotW = innerW / days.length;
    var barW = Math.min(44, slotW * 0.52);
    var barsSvg = days.map(function (d, i) {
      var cx = padL + slotW * i + slotW / 2;
      var x = cx - barW / 2;
      var y = yFor(d.kcal);
      var h = Math.max(4, (padT + innerH) - y);
      var ratio = d.kcal / target;
      var fill = d.isToday
        ? "url(#" + gid + ")"
        : (ratio > 1.06 ? p.warn : (ratio >= 0.85 ? p.ok : p.info));
      var diff = d.kcal - target;
      var diffTxt = (diff > 0 ? "+" : "") + diff + " kcal vs. meta";
      return (
        '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="7" fill="' + fill + '" ' + (d.isToday ? 'stroke="' + p.goldLight + '" stroke-width="1.4"' : 'opacity="0.88"') + ' class="svg-hit" data-tip-title="' + esc(d.label + " · " + d.subDate) + '" data-tip-value="' + d.kcal.toLocaleString("pt-BR") + ' kcal" data-tip-sub="' + esc(diffTxt + " · " + d.protein + "g proteína") + '"/>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (y - 7).toFixed(1) + '" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="' + (d.isToday ? "800" : "700") + '" fill="' + (d.isToday ? p.gold : p.valueText) + '">' + d.kcal + '</text>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (height - 10) + '" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="' + (d.isToday ? "800" : "600") + '" fill="' + (d.isToday ? p.gold : p.axisText) + '">' + esc(d.label) + '</text>'
      );
    }).join("");

    return (
      '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" style="display:block;height:auto;" role="img" aria-label="Gráfico de consumo diário de calorias nos últimos 7 dias">' +
        '<defs><linearGradient id="' + gid + '" x1="0%" y1="100%" x2="0%" y2="0%"><stop offset="0%" stop-color="#3F7EA6"/><stop offset="58%" stop-color="#D7AF5A"/><stop offset="100%" stop-color="#FAF0CF"/></linearGradient></defs>' +
        gridSvg + barsSvg + targetLine +
      '</svg>'
    );
  }

  function renderFastingMetabolicPulse(phase, elapsedH, isLight) {
    var ph = phase || { insulinPct: 45, fatBurnPct: 35, autophagyPct: 15, ketosisPct: 10, badge: "0h – 12h" };
    var bars = [
      { label: "Insulina basal", val: ph.insulinPct, cls: ph.insulinPct > 50 ? "is-warn" : "is-info" },
      { label: "Queima de gordura", val: ph.fatBurnPct, cls: "is-ok" },
      { label: "Autofagia celular", val: ph.autophagyPct, cls: "" },
      { label: "Corpos cetônicos", val: ph.ketosisPct, cls: "is-info" }
    ];
    return (
      '<div class="fasting-metabolic-bars">' +
        bars.map(function (b) {
          return (
            '<div class="fasting-meta-row">' +
              '<div class="fasting-meta-head"><span>' + esc(b.label) + '</span><strong class="tabular">' + b.val + '%</strong></div>' +
              '<div class="progress-track" style="height:6px;"><div class="progress-fill ' + b.cls + '" style="width:' + b.val + '%;"></div></div>' +
            '</div>'
          );
        }).join("") +
      '</div>'
    );
  }

  function renderPhysioExerciseDemoSvg(demoType, isLight) {
    var accent = isLight ? "#9E7322" : "#E6C478";
    var ok = isLight ? "#0D7E5F" : "#3AD195";
    var stroke = isLight ? "#1B2E42" : "#DCE6F2";
    var labelMap = {
      shoulder_rot: "Rotação Externa · Arco 0° → 75°",
      wall_slide: "Wall Slide Escapular · Subida Controlada",
      glute_bridge: "Ponte Unilateral · Estabilidade Pélvica",
      wall_sit: "Isometria 45° · Proteção Patelar"
    };
    var caption = labelMap[demoType] || "Execução Guiada · Cadência 2-2-3";
    return (
      '<div class="physio-demo-svg-wrap">' +
        '<svg viewBox="0 0 320 176" width="100%" style="display:block;max-width:340px;margin:0 auto;" role="img" aria-label="Demonstração animada de fisioterapia">' +
          '<defs><linearGradient id="pDemoGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="' + accent + '" stop-opacity="0.18"/><stop offset="100%" stop-color="' + ok + '" stop-opacity="0.24"/></linearGradient></defs>' +
          '<rect x="12" y="12" width="296" height="152" rx="16" fill="url(#pDemoGrad)" stroke="' + accent + '" stroke-opacity="0.34"/>' +
          '<line x1="36" y1="138" x2="284" y2="138" stroke="' + stroke + '" stroke-opacity="0.25" stroke-width="1.5"/>' +
          '<path d="M126 92 A46 46 0 0 1 198 62" fill="none" stroke="' + ok + '" stroke-width="2" stroke-dasharray="4 4"/>' +
          '<circle cx="132" cy="54" r="11" fill="none" stroke="' + stroke + '" stroke-width="2.4"/>' +
          '<line x1="132" y1="66" x2="132" y2="112" stroke="' + stroke + '" stroke-width="3" stroke-linecap="round"/>' +
          '<line x1="132" y1="112" x2="116" y2="138" stroke="' + stroke + '" stroke-width="2.6" stroke-linecap="round"/>' +
          '<line x1="132" y1="112" x2="148" y2="138" stroke="' + stroke + '" stroke-width="2.6" stroke-linecap="round"/>' +
          '<g class="physio-demo-arm">' +
            '<line x1="132" y1="76" x2="178" y2="76" stroke="' + accent + '" stroke-width="3.2" stroke-linecap="round"/>' +
            '<line x1="178" y1="76" x2="212" y2="54" stroke="' + ok + '" stroke-width="3.2" stroke-linecap="round"/>' +
            '<circle cx="178" cy="76" r="4.5" fill="' + accent + '"/>' +
            '<circle cx="212" cy="54" r="5" fill="' + ok + '"/>' +
          '</g>' +
          '<text x="160" y="155" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="' + stroke + '">' + esc(caption) + '</text>' +
        '</svg>' +
        '<div class="physio-cadence-bar"><span>Inspira 2s</span><span>·</span><strong>Segura 2s</strong><span>·</span><span>Retorna 3s</span></div>' +
      '</div>'
    );
  }

  function renderMrpaDualChart(mrpa7d) {
    var p = themePalette();
    var rows = Array.isArray(mrpa7d) && mrpa7d.length ? mrpa7d : [
      { day: "Seg", amSys: 124, amDia: 79, pmSys: 122, pmDia: 78 },
      { day: "Ter", amSys: 122, amDia: 78, pmSys: 120, pmDia: 77 },
      { day: "Qua", amSys: 125, amDia: 80, pmSys: 121, pmDia: 77 },
      { day: "Qui", amSys: 121, amDia: 77, pmSys: 119, pmDia: 76 },
      { day: "Sex", amSys: 123, amDia: 79, pmSys: 121, pmDia: 78 },
      { day: "Sab", amSys: 120, amDia: 76, pmSys: 118, pmDia: 75 },
      { day: "Dom", amSys: 122, amDia: 78, pmSys: 120, pmDia: 77 }
    ];
    var width = 560, height = 198, padL = 42, padR = 16, padT = 30, padB = 30;
    var innerW = width - padL - padR, innerH = height - padT - padB;
    var vals = [70, 130];
    rows.forEach(function (r) { vals.push(r.amSys, r.pmSys, r.amDia, r.pmDia); });
    var minV = Math.max(55, Math.min.apply(null, vals) - 8);
    var maxV = Math.max.apply(null, vals) + 10;
    function xFor(i) { return rows.length <= 1 ? padL + innerW / 2 : padL + (i / (rows.length - 1)) * innerW; }
    function yFor(v) { return padT + (1 - (v - minV) / (maxV - minV)) * innerH; }

    var gridSvg = "";
    for (var g = 0; g <= 3; g++) {
      var gv = minV + ((maxV - minV) * g) / 3, gy = yFor(gv);
      gridSvg += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (width - padR) + '" y2="' + gy.toFixed(1) + '" stroke="' + p.grid + '" stroke-dasharray="3 4"></line>' +
        '<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" fill="' + p.axisText + '">' + Math.round(gv) + '</text>';
    }
    var yTargetTop = yFor(Math.min(130, maxV)), yTargetBot = yFor(Math.max(80, minV));
    var targetBand = yTargetBot > yTargetTop
      ? '<rect x="' + padL + '" y="' + yTargetTop.toFixed(1) + '" width="' + innerW + '" height="' + (yTargetBot - yTargetTop).toFixed(1) + '" fill="' + p.ok + '" opacity="0.10" rx="4"></rect>' +
        '<line x1="' + padL + '" y1="' + yTargetTop.toFixed(1) + '" x2="' + (width - padR) + '" y2="' + yTargetTop.toFixed(1) + '" stroke="' + p.ok + '" stroke-width="1.2" stroke-dasharray="4 4"></line>'
      : "";
    var amSysPts = rows.map(function (r, i) { return { x: xFor(i), y: yFor(r.amSys), label: r.day, v: r.amSys + "x" + r.amDia }; });
    var pmSysPts = rows.map(function (r, i) { return { x: xFor(i), y: yFor(r.pmSys), label: r.day, v: r.pmSys + "x" + r.pmDia }; });
    var amDiaPts = rows.map(function (r, i) { return { x: xFor(i), y: yFor(r.amDia) }; });
    var pmDiaPts = rows.map(function (r, i) { return { x: xFor(i), y: yFor(r.pmDia) }; });
    var legend = '<g font-family="Inter, sans-serif" font-size="10.5" font-weight="600">' +
      '<circle cx="' + (padL + 6) + '" cy="12" r="3.5" fill="' + p.gold + '"></circle><text x="' + (padL + 14) + '" y="15.5" fill="' + p.valueText + '">Manhã (PAS/PAD)</text>' +
      '<circle cx="' + (padL + 132) + '" cy="12" r="3.5" fill="' + p.info + '"></circle><text x="' + (padL + 140) + '" y="15.5" fill="' + p.info + '">Noite (PAS/PAD)</text>' +
      '<rect x="' + (width - 150) + '" y="7" width="10" height="10" rx="2" fill="' + p.ok + '" opacity="0.28"></rect><text x="' + (width - 135) + '" y="15.5" fill="' + p.ok + '">Alvo &lt; 130/80</text>' +
      '</g>';
    var nodes = rows.map(function (r, i) {
      var x = xFor(i);
      return '<text x="' + x.toFixed(1) + '" y="' + (height - 8) + '" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="' + p.axisText + '">' + esc(r.day) + '</text>' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + amSysPts[i].y.toFixed(1) + '" r="3.8" fill="' + p.nodeFill + '" stroke="' + p.gold + '" stroke-width="2.2"></circle>' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + pmSysPts[i].y.toFixed(1) + '" r="3.8" fill="' + p.nodeFill + '" stroke="' + p.info + '" stroke-width="2.2"></circle>' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + amDiaPts[i].y.toFixed(1) + '" r="2.8" fill="' + p.gold + '" opacity="0.72"></circle>' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + pmDiaPts[i].y.toFixed(1) + '" r="2.8" fill="' + p.info + '" opacity="0.72"></circle>' +
        '<rect class="svg-hit" x="' + (x - 20).toFixed(1) + '" y="' + padT + '" width="40" height="' + innerH + '" fill="transparent" data-tip-title="' + esc(r.day + " · MRPA 7 dias") + '" data-tip-value="' + r.amSys + "x" + r.amDia + " / " + r.pmSys + "x" + r.pmDia + '" data-tip-sub="Manhã: ' + r.amSys + "x" + r.amDia + " · Noite: " + r.pmSys + "x" + r.pmDia + ' mmHg"></rect>';
    }).join("");
    return '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" style="display:block;height:auto;" role="img" aria-label="Curva MRPA 7 dias manhã versus noite">' +
      legend + gridSvg + targetBand +
      '<path d="' + buildSmoothPath(amSysPts) + '" fill="none" stroke="' + p.gold + '" stroke-width="2.4" stroke-linecap="round"></path>' +
      '<path d="' + buildSmoothPath(pmSysPts) + '" fill="none" stroke="' + p.info + '" stroke-width="2.4" stroke-linecap="round"></path>' +
      '<path d="' + buildSmoothPath(amDiaPts) + '" fill="none" stroke="' + p.gold + '" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.7"></path>' +
      '<path d="' + buildSmoothPath(pmDiaPts) + '" fill="none" stroke="' + p.info + '" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.7"></path>' +
      nodes + '</svg>';
  }

  function renderGlp1TitrationChart(weeks) {
    var p = themePalette();
    var list = Array.isArray(weeks) && weeks.length ? weeks : [
      { wk: "S1", dose: 0.25, gi: 1, weight: 88.2 },
      { wk: "S2", dose: 0.25, gi: 1, weight: 87.6 },
      { wk: "S4", dose: 0.5, gi: 2, weight: 86.1 },
      { wk: "S6", dose: 0.5, gi: 1, weight: 84.8 },
      { wk: "S8", dose: 0.5, gi: 1, weight: 83.4 },
      { wk: "S10", dose: 0.5, gi: 1, weight: 82.4 }
    ];
    var width = 560, height = 196, padL = 40, padR = 38, padT = 30, padB = 30;
    var innerW = width - padL - padR, innerH = height - padT - padB;
    var maxDose = Math.max(1.0, Math.max.apply(null, list.map(function (w) { return Number(w.dose) || 0; })) * 1.25);
    var slotW = innerW / Math.max(1, list.length);
    var barW = Math.min(28, slotW * 0.44);
    function xFor(i) { return padL + slotW * i + slotW / 2; }
    function yDose(d) { return padT + (1 - (d / maxDose)) * innerH; }
    function yGi(g) { return padT + (1 - (Math.min(5, Math.max(0, g)) / 5)) * innerH; }

    var gridSvg = "";
    for (var k = 0; k <= 3; k++) {
      var gy = padT + (innerH * k) / 3;
      var dLbl = (maxDose * (1 - k / 3)).toFixed(maxDose > 3 ? 1 : 2);
      var gLbl = Math.round(5 * (1 - k / 3));
      gridSvg += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (width - padR) + '" y2="' + gy.toFixed(1) + '" stroke="' + p.grid + '" stroke-dasharray="3 4"></line>' +
        '<text x="' + (padL - 6) + '" y="' + (gy + 3.5).toFixed(1) + '" text-anchor="end" font-family="Inter, sans-serif" font-size="10" fill="' + p.gold + '">' + dLbl + '</text>' +
        '<text x="' + (width - padR + 6) + '" y="' + (gy + 3.5).toFixed(1) + '" text-anchor="start" font-family="Inter, sans-serif" font-size="10" fill="' + p.warn + '">' + gLbl + '/5</text>';
    }
    var stepD = "";
    list.forEach(function (item, i) {
      var x = xFor(i), y = yDose(Number(item.dose) || 0);
      if (i === 0) stepD += "M" + (x - slotW * 0.35).toFixed(1) + " " + y.toFixed(1) + " L" + x.toFixed(1) + " " + y.toFixed(1);
      else stepD += " L" + x.toFixed(1) + " " + yDose(Number(list[i - 1].dose) || 0).toFixed(1) + " L" + x.toFixed(1) + " " + y.toFixed(1);
      if (i === list.length - 1) stepD += " L" + (x + slotW * 0.35).toFixed(1) + " " + y.toFixed(1);
    });
    var barsSvg = list.map(function (item, i) {
      var x = xFor(i), gVal = Number(item.gi) || 0, y = yGi(gVal);
      var barH = Math.max(4, padT + innerH - y);
      var col = gVal >= 3 ? p.alert : (gVal === 2 ? p.warn : p.ok);
      return '<rect x="' + (x - barW / 2).toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + barH.toFixed(1) + '" rx="5" fill="' + col + '" opacity="0.34" stroke="' + col + '" stroke-width="1"></rect>' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + yDose(Number(item.dose) || 0).toFixed(1) + '" r="4" fill="' + p.nodeFill + '" stroke="' + p.gold + '" stroke-width="2.2"></circle>' +
        '<text x="' + x.toFixed(1) + '" y="' + (height - 8) + '" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="' + p.axisText + '">' + esc(item.wk) + '</text>' +
        '<rect class="svg-hit" x="' + (x - slotW / 2).toFixed(1) + '" y="' + padT + '" width="' + slotW.toFixed(1) + '" height="' + innerH + '" fill="transparent" data-tip-title="' + esc(item.wk + " · Dose GLP-1") + '" data-tip-value="' + item.dose + ' mg" data-tip-sub="Efeito GI: ' + gVal + '/5 · Peso: ' + item.weight + ' kg"></rect>';
    }).join("");
    var legend = '<g font-family="Inter, sans-serif" font-size="10.5" font-weight="600">' +
      '<line x1="' + padL + '" y1="12" x2="' + (padL + 16) + '" y2="12" stroke="' + p.gold + '" stroke-width="2.5"></line><text x="' + (padL + 22) + '" y="15.5" fill="' + p.valueText + '">Dose GLP-1 (mg)</text>' +
      '<rect x="' + (padL + 132) + '" y="7" width="10" height="10" rx="2" fill="' + p.warn + '" opacity="0.5"></rect><text x="' + (padL + 148) + '" y="15.5" fill="' + p.warn + '">Efeitos GI (0 a 5)</text>' +
      '</g>';
    return '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" style="display:block;height:auto;" role="img" aria-label="Curva de titulação GLP-1 versus efeitos gastrointestinais">' +
      legend + gridSvg + barsSvg + '<path d="' + stepD + '" fill="none" stroke="' + p.gold + '" stroke-width="2.5" stroke-linejoin="round"></path></svg>';
  }

  function renderCgmTirBar(tir) {
    var p = themePalette();
    var t = tir || { low: 2, tight: 68, target: 22, high: 8, gmi: 5.5, cv: 21 };
    var segs = [
      { label: "< 70", pct: t.low, col: p.alert },
      { label: "70 a 140", pct: t.tight, col: p.ok },
      { label: "140 a 180", pct: t.target, col: p.info },
      { label: "> 180", pct: t.high, col: p.warn }
    ];
    var totalTir = (t.tight || 0) + (t.target || 0);
    return (
      '<div class="cs-tir-wrap">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">' +
          '<strong style="font-size:0.9rem;">Tempo no Alvo (TIR 70 a 180 mg/dL): <span class="delta-up tabular">' + totalTir + '%</span></strong>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;font-size:12px;">' +
            '<span class="status-cell status-ok tabular">GMI ' + t.gmi + '%</span>' +
            '<span class="status-cell status-info tabular">CV ' + t.cv + '%</span>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;height:16px;border-radius:999px;overflow:hidden;gap:2px;background:' + p.track + ';">' +
          segs.map(function (s) {
            return s.pct > 0 ? '<div style="width:' + s.pct + '%;background:' + s.col + ';" title="' + esc(s.label) + ': ' + s.pct + '%"></div>' : "";
          }).join("") +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:8px;font-size:12px;color:var(--text-secondary);">' +
          segs.map(function (s) {
            return '<span><span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:' + s.col + ';margin-right:5px;"></span><strong>' + esc(s.label) + '</strong> ' + s.pct + '%</span>';
          }).join("") +
        '</div>' +
      '</div>'
    );
  }

  function renderRadarChart(axes, opts) {
    opts = opts || {};
    var p = themePalette();
    var list = Array.isArray(axes) && axes.length >= 3 ? axes : [
      { label: "Metabólico", value: 84 },
      { label: "Cardio", value: 78 },
      { label: "Músculo", value: 88 },
      { label: "Sono/HRV", value: 82 },
      { label: "Inflam.", value: 90 }
    ];
    var size = opts.size || 336, cx = size / 2, cy = size / 2, R = size * 0.265, n = list.length;
    var accent = opts.color || p.gold;
    function pt(i, ratio) {
      var ang = (-Math.PI / 2) + (i * 2 * Math.PI / n);
      return { x: cx + Math.cos(ang) * R * ratio, y: cy + Math.sin(ang) * R * ratio };
    }
    var ringsSvg = [0.25, 0.5, 0.75, 1].map(function (rr) {
      var poly = list.map(function (_, i) { var q = pt(i, rr); return q.x.toFixed(1) + "," + q.y.toFixed(1); }).join(" ");
      return '<polygon points="' + poly + '" fill="none" stroke="' + p.grid + '" stroke-width="1"></polygon>';
    }).join("");
    var spokesSvg = list.map(function (_, i) {
      var q = pt(i, 1);
      return '<line x1="' + cx + '" y1="' + cy + '" x2="' + q.x.toFixed(1) + '" y2="' + q.y.toFixed(1) + '" stroke="' + p.grid + '" stroke-width="1"></line>';
    }).join("");
    var dataPoly = list.map(function (ax, i) {
      var q = pt(i, Math.max(0.08, Math.min(1, (Number(ax.value) || 0) / 100)));
      return q.x.toFixed(1) + "," + q.y.toFixed(1);
    }).join(" ");
    var dotsAndLabels = list.map(function (ax, i) {
      var val = Math.max(0, Math.min(100, Math.round(Number(ax.value) || 0)));
      var q = pt(i, Math.max(0.08, val / 100));
      var lbl = pt(i, 1.24);
      var anchor = lbl.x < cx - 18 ? "end" : (lbl.x > cx + 18 ? "start" : "middle");
      return '<circle cx="' + q.x.toFixed(1) + '" cy="' + q.y.toFixed(1) + '" r="4.2" fill="' + p.nodeFill + '" stroke="' + accent + '" stroke-width="2.4" class="svg-hit" data-tip-title="' + esc(ax.label) + '" data-tip-value="' + val + ' / 100" data-tip-sub="Pilar de desempenho"></circle>' +
        '<text x="' + lbl.x.toFixed(1) + '" y="' + (lbl.y - 2).toFixed(1) + '" text-anchor="' + anchor + '" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="' + p.valueText + '">' + esc(ax.label) + '</text>' +
        '<text x="' + lbl.x.toFixed(1) + '" y="' + (lbl.y + 11).toFixed(1) + '" text-anchor="' + anchor + '" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700" fill="' + accent + '">' + val + '</text>';
    }).join("");
    return '<svg viewBox="0 0 ' + size + ' ' + size + '" width="100%" style="display:block;max-width:' + size + 'px;margin:0 auto;height:auto;overflow:visible;" role="img" aria-label="Radar de pilares">' +
      ringsSvg + spokesSvg +
      '<polygon points="' + dataPoly + '" fill="' + accent + '" fill-opacity="0.22" stroke="' + accent + '" stroke-width="2.2" stroke-linejoin="round"></polygon>' +
      dotsAndLabels + '</svg>';
  }

  function renderErgospirometryChart(ergo) {
    var p = themePalette();
    var e = ergo || { vo2Max: 58.4, vt1Hr: 148, vt2Hr: 171, maxHr: 186, points: null };
    var pts = Array.isArray(e.points) && e.points.length ? e.points : [
      { min: 0, vo2: 12, vco2: 10, hr: 72 },
      { min: 3, vo2: 26, vco2: 22, hr: 118 },
      { min: 6, vo2: 36, vco2: 33, hr: 148 },
      { min: 9, vo2: 47, vco2: 48, hr: 171 },
      { min: 11, vo2: 55, vco2: 61, hr: 182 },
      { min: 12, vo2: e.vo2Max || 58.4, vco2: Number(((e.vo2Max || 58.4) * 1.14).toFixed(1)), hr: e.maxHr || 186 }
    ];
    var width = 560, height = 204, padL = 44, padR = 16, padT = 30, padB = 30;
    var innerW = width - padL - padR, innerH = height - padT - padB;
    var maxMin = Math.max.apply(null, pts.map(function (pt) { return pt.min; })) || 12;
    var maxY = Math.ceil((Math.max.apply(null, pts.map(function (pt) { return Math.max(pt.vo2, pt.vco2); })) + 6) / 10) * 10;
    function xFor(m) { return padL + (m / maxMin) * innerW; }
    function yFor(v) { return padT + (1 - v / maxY) * innerH; }

    var vt1Pt = pts[2] || pts[0];
    var vt2Pt = pts[3] || pts[pts.length - 1];
    var xVt1 = xFor(vt1Pt.min), xVt2 = xFor(vt2Pt.min);
    var gridSvg = "";
    for (var g = 0; g <= 3; g++) {
      var gv = (maxY * g) / 3, gy = yFor(gv);
      gridSvg += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (width - padR) + '" y2="' + gy.toFixed(1) + '" stroke="' + p.grid + '" stroke-dasharray="3 4"></line>' +
        '<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" fill="' + p.axisText + '">' + Math.round(gv) + '</text>';
    }
    var zoneBands =
      '<rect x="' + padL + '" y="' + padT + '" width="' + (xVt1 - padL).toFixed(1) + '" height="' + innerH + '" fill="' + p.ok + '" opacity="0.06"></rect>' +
      '<rect x="' + xVt1.toFixed(1) + '" y="' + padT + '" width="' + (xVt2 - xVt1).toFixed(1) + '" height="' + innerH + '" fill="' + p.gold + '" opacity="0.07"></rect>' +
      '<rect x="' + xVt2.toFixed(1) + '" y="' + padT + '" width="' + (width - padR - xVt2).toFixed(1) + '" height="' + innerH + '" fill="' + p.alert + '" opacity="0.07"></rect>' +
      '<line x1="' + xVt1.toFixed(1) + '" y1="' + padT + '" x2="' + xVt1.toFixed(1) + '" y2="' + (padT + innerH) + '" stroke="' + p.ok + '" stroke-width="1.3" stroke-dasharray="4 3"></line>' +
      '<line x1="' + xVt2.toFixed(1) + '" y1="' + padT + '" x2="' + xVt2.toFixed(1) + '" y2="' + (padT + innerH) + '" stroke="' + p.alert + '" stroke-width="1.3" stroke-dasharray="4 3"></line>' +
      '<text x="' + xVt1.toFixed(1) + '" y="' + (padT + 12) + '" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="' + p.ok + '">VT1 · ' + e.vt1Hr + ' bpm</text>' +
      '<text x="' + xVt2.toFixed(1) + '" y="' + (padT + 12) + '" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="' + p.alert + '">VT2 · ' + e.vt2Hr + ' bpm</text>';
    var vo2Coords = pts.map(function (pt) { return { x: xFor(pt.min), y: yFor(pt.vo2) }; });
    var vco2Coords = pts.map(function (pt) { return { x: xFor(pt.min), y: yFor(pt.vco2) }; });
    var legend = '<g font-family="Inter, sans-serif" font-size="10.5" font-weight="600">' +
      '<line x1="' + padL + '" y1="12" x2="' + (padL + 16) + '" y2="12" stroke="' + p.info + '" stroke-width="2.6"></line><text x="' + (padL + 22) + '" y="15.5" fill="' + p.valueText + '">VO₂ (mL/kg/min)</text>' +
      '<line x1="' + (padL + 140) + '" y1="12" x2="' + (padL + 156) + '" y2="12" stroke="' + p.warn + '" stroke-width="2.4" stroke-dasharray="4 3"></line><text x="' + (padL + 162) + '" y="15.5" fill="' + p.warn + '">VCO₂ (mL/kg/min)</text>' +
      '<text x="' + (width - padR) + '" y="15.5" text-anchor="end" fill="' + p.gold + '">VO₂ max: ' + e.vo2Max + '</text>' +
      '</g>';
    var dots = pts.map(function (pt) {
      var x = xFor(pt.min);
      return '<text x="' + x.toFixed(1) + '" y="' + (height - 8) + '" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="' + p.axisText + '">' + pt.min + 'm</text>' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + yFor(pt.vo2).toFixed(1) + '" r="3.6" fill="' + p.nodeFill + '" stroke="' + p.info + '" stroke-width="2.2"></circle>' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + yFor(pt.vco2).toFixed(1) + '" r="3.2" fill="' + p.nodeFill + '" stroke="' + p.warn + '" stroke-width="2"></circle>' +
        '<rect class="svg-hit" x="' + (x - 18).toFixed(1) + '" y="' + padT + '" width="36" height="' + innerH + '" fill="transparent" data-tip-title="Min ' + pt.min + ' · ' + pt.hr + ' bpm" data-tip-value="VO₂ ' + pt.vo2 + ' · VCO₂ ' + pt.vco2 + '" data-tip-sub="RER: ' + (pt.vo2 ? (pt.vco2 / pt.vo2).toFixed(2) : "1.00") + '"></rect>';
    }).join("");
    return '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" style="display:block;height:auto;" role="img" aria-label="Curva de ergoespirometria VO2 e CO2">' +
      legend + gridSvg + zoneBands +
      '<path d="' + buildSmoothPath(vo2Coords) + '" fill="none" stroke="' + p.info + '" stroke-width="2.6" stroke-linecap="round"></path>' +
      '<path d="' + buildSmoothPath(vco2Coords) + '" fill="none" stroke="' + p.warn + '" stroke-width="2.2" stroke-dasharray="5 3" stroke-linecap="round"></path>' +
      dots + '</svg>';
  }

  window.EncorpeiCharts = {
    renderReadinessRing: renderReadinessRing,
    renderEcgStrip: renderEcgStrip,
    samplePhysioEcg: samplePhysioEcg,
    drawMonitorEcg: drawMonitorEcg,
    mountLiveEcgCanvases: mountLiveEcgCanvases,
    stopLiveEcgCanvases: stopLiveEcgCanvases,
    renderLineChart: renderPremiumLineChart,
    renderPremiumLineChart: renderPremiumLineChart,
    renderWeightGoalChart: renderWeightGoalChart,
    renderBodyGroupedBars: renderBodyGroupedBars,
    renderRangeGauge: renderRangeGauge,
    renderLabPremiumChart: renderLabPremiumChart,
    renderMacroDonut: renderMacroDonut,
    renderHrZonesBar: renderHrZonesBar,
    renderSleepBar: renderSleepBar,
    renderMuscleVolumeBars: renderMuscleVolumeBars,
    renderFallbackMealSvg: renderFallbackMealSvg,
    renderHumanBody360: renderHumanBody360,
    renderDailyCaloriesChart: renderDailyCaloriesChart,
    renderFastingMetabolicPulse: renderFastingMetabolicPulse,
    renderPhysioExerciseDemoSvg: renderPhysioExerciseDemoSvg,
    renderMrpaDualChart: renderMrpaDualChart,
    renderGlp1TitrationChart: renderGlp1TitrationChart,
    renderCgmTirBar: renderCgmTirBar,
    renderRadarChart: renderRadarChart,
    renderErgospirometryChart: renderErgospirometryChart
  };
})();
