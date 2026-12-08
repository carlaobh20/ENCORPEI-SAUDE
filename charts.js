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
      ctx.fillText("Derivação I · 25 mm/s · 10 mm/mV · " + Math.round(bpm) + " bpm · Ritmo Sinusal", 10, 15);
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
    renderFallbackMealSvg: renderFallbackMealSvg
  };
})();
