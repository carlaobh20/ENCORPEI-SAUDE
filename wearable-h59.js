(function () {
  /* ==========================================================================
     Encorpei Wearable H59 - Driver Web Bluetooth + Importador CSV Seguro
     Extraido e simplificado de Encorpei-Saude-Ultimaversao (h59Protocol.ts / bleClient.ts)
     ========================================================================== */

  var GATT = {
    heartRateService: "heart_rate",
    heartRateMeasurement: "heart_rate_measurement",
    batteryService: "battery_service",
    batteryLevel: "battery_level"
  };

  var COLMI = {
    service: "6e40fff0-b5a3-f393-e0a9-e50e24dcca9e",
    serviceAlternativo: "6e400001-b5a3-f393-e0a9-e50e24dcca9e",
    serviceVariante: "6e400001-b5a3-f393-e0a9-e50e24dcca9f",
    rx: "6e400002-b5a3-f393-e0a9-e50e24dcca9e",
    tx: "6e400003-b5a3-f393-e0a9-e50e24dcca9e"
  };

  var COLMI_SERVICOS = [COLMI.service, COLMI.serviceAlternativo, COLMI.serviceVariante];
  var H59_PREFIXES = ["H59", "H-59", "H59 Max", "QWatch", "QCWireless", "Smart Band", "WearFit", "R3L", "TEK"];

  var COLMI_CMD_HISTORICO_FC = 21;
  var COLMI_REALTIME = 105;
  var COLMI_REALTIME_PARAR = 106;
  var COLMI_TIPO_BATIMENTO = 1;

  var activeConnection = null;

  function desconectarH59() {
    var current = activeConnection;
    activeConnection = null;
    if (current && current.device && current.device.gatt && current.device.gatt.connected) {
      try { current.device.gatt.disconnect(); } catch (err) { /* already disconnected */ }
    }
  }

  function pacoteColmi(cmd, args) {
    var p = new Uint8Array(16);
    p[0] = cmd & 0xff;
    (args || []).forEach(function (b, i) {
      if (i < 14) p[i + 1] = b & 0xff;
    });
    var soma = 0;
    for (var i = 0; i < 15; i++) soma = (soma + p[i]) & 0xff;
    p[15] = soma;
    return p;
  }

  function pacoteIniciarBatimento() {
    return pacoteColmi(COLMI_REALTIME, [COLMI_TIPO_BATIMENTO, 1]);
  }

  function pacotePararBatimento() {
    return pacoteColmi(COLMI_REALTIME_PARAR, [COLMI_TIPO_BATIMENTO, 0, 0]);
  }

  function pacoteHistoricoBatimento(bandTs) {
    return pacoteColmi(COLMI_CMD_HISTORICO_FC, [
      bandTs & 0xff,
      (bandTs >> 8) & 0xff,
      (bandTs >> 16) & 0xff,
      (bandTs >>> 24) & 0xff
    ]);
  }

  function lerBatimentoColmi(dataView) {
    if (!dataView || dataView.byteLength < 4) return null;
    if (dataView.getUint8(0) !== COLMI_REALTIME) return null;
    if (dataView.getUint8(1) !== COLMI_TIPO_BATIMENTO) return null;
    if (dataView.getUint8(2) !== 0) return null;
    var bpm = dataView.getUint8(3);
    return bpm >= 30 && bpm <= 230 ? bpm : null;
  }

  function decodeHeartRateMeasurement(value) {
    var flags = value.getUint8(0);
    var is16bit = (flags & 0x01) !== 0;
    var hasEnergy = (flags & 0x08) !== 0;
    var hasRR = (flags & 0x10) !== 0;
    var offset = 1;
    var bpm = is16bit ? value.getUint16(offset, true) : value.getUint8(offset);
    offset += is16bit ? 2 : 1;
    if (hasEnergy) offset += 2;
    var rrIntervals = [];
    if (hasRR) {
      while (offset + 1 < value.byteLength) {
        rrIntervals.push(Math.round((value.getUint16(offset, true) / 1024) * 1000));
        offset += 2;
      }
    }
    return { bpm: bpm, rrIntervals: rrIntervals };
  }

  function calcularRmssd(rrIntervals) {
    if (!rrIntervals || rrIntervals.length < 3) return null;
    var soma = 0;
    for (var i = 1; i < rrIntervals.length; i++) {
      var d = rrIntervals[i] - rrIntervals[i - 1];
      soma += d * d;
    }
    return Number(Math.sqrt(soma / (rrIntervals.length - 1)).toFixed(1));
  }

  function bluetoothDisponivel() {
    return typeof navigator !== "undefined" && !!navigator.bluetooth;
  }

  function motivoIndisponivel() {
    if (typeof navigator === "undefined") return "Ambiente sem navegador.";
    if (!navigator.bluetooth) {
      var ua = navigator.userAgent || "";
      if (/iPhone|iPad|iPod/i.test(ua)) {
        return "O navegador do iPhone não oferece Web Bluetooth. A integração com o app Saúde ainda não está disponível; por enquanto é possível importar CSV.";
      }
      return "Este navegador não oferece Web Bluetooth. Use Chrome ou Edge no Android/computador, ou importe o CSV da pulseira.";
    }
    if (!window.isSecureContext && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") {
      return "O Bluetooth exige conexão segura (HTTPS) ou localhost.";
    }
    return null;
  }

  function classificarFalhaBluetooth(erro) {
    var bruto = erro && erro.message ? String(erro.message) : String(erro || "");
    var m = bruto.toLowerCase();
    if (m.indexOf("globally disabled") !== -1 || m.indexOf("permissions policy") !== -1 || m.indexOf("fenced frame") !== -1) {
      return { classe: "bloqueio", mensagem: "O navegador bloqueou a API de Bluetooth nesta aba. Abra em Chrome/Edge com Bluetooth ativo ou use Importar CSV." };
    }
    if (m.indexOf("adapter not available") !== -1) {
      return { classe: "bloqueio", mensagem: "O Bluetooth deste aparelho está desligado. Ligue o Bluetooth e tente conectar novamente." };
    }
    if (m.indexOf("user cancelled") !== -1 || m.indexOf("chooser") !== -1) {
      return { classe: "bloqueio", mensagem: "Lista de aparelhos fechada sem seleção. Toque em Conectar H59 (BLE) e escolha sua pulseira." };
    }
    if (m.indexOf("denied") !== -1 || m.indexOf("not allowed") !== -1) {
      return { classe: "bloqueio", mensagem: "Permissão de Bluetooth recusada no navegador. Libere o acesso ou use Importar CSV." };
    }
    return { classe: "tentativa", mensagem: bruto.trim() || "Não foi possível conectar à pulseira agora. Tente novamente ou importe o CSV." };
  }

  function conectarH59(callbacks) {
    var cb = callbacks || {};
    var onStatus = cb.onStatus || function () {};
    var onSample = cb.onSample || function () {};
    var onBattery = cb.onBattery || function () {};

    var motivo = motivoIndisponivel();
    if (motivo) {
      onStatus("bloqueio", motivo);
      return Promise.resolve({ ok: false, reason: motivo });
    }

    onStatus("conectando", "Procurando aparelho Bluetooth próximo...");

    var optionalServices = [GATT.heartRateService, GATT.batteryService].concat(COLMI_SERVICOS);
    var filters = H59_PREFIXES.map(function (prefix) { return { namePrefix: prefix }; });
    filters.push({ services: [GATT.heartRateService] });

    return navigator.bluetooth.requestDevice({
      filters: filters,
      optionalServices: optionalServices
    }).then(function (device) {
      var deviceName = device.name || "Aparelho Bluetooth";
      onStatus("sincronizando", "Conectando a " + deviceName + "...");
      return device.gatt.connect().then(function (server) {
        activeConnection = { device: device, server: server, deviceName: deviceName };

        // Try battery level
        server.getPrimaryService(GATT.batteryService).then(function (batSvc) {
          return batSvc.getCharacteristic(GATT.batteryLevel);
        }).then(function (batChar) {
          return batChar.readValue();
        }).then(function (val) {
          var lvl = val.getUint8(0);
          if (lvl >= 0 && lvl <= 100) onBattery(lvl);
        }).catch(function () {});

        // Try standard GATT Heart Rate first, else Colmi UART
        return server.getPrimaryService(GATT.heartRateService).then(function (hrSvc) {
          return hrSvc.getCharacteristic(GATT.heartRateMeasurement);
        }).then(function (hrChar) {
          hrChar.addEventListener("characteristicvaluechanged", function (ev) {
            var decoded = decodeHeartRateMeasurement(ev.target.value);
            if (decoded.bpm >= 30 && decoded.bpm <= 230) {
              onSample({
                bpm: decoded.bpm,
                rmssd: calcularRmssd(decoded.rrIntervals),
                at: new Date().toISOString(),
                deviceName: deviceName,
                channel: "GATT 0x180D"
              });
            }
          });
          return hrChar.startNotifications().then(function () {
            onStatus("atualizada", deviceName + " sincronizada via GATT 0x180D.");
            return { ok: true, deviceName: deviceName, channel: "GATT 0x180D" };
          });
        }).catch(function () {
          // Fallback to real H59 Colmi UART channel (6e40fff0 / 6e400001)
          var tryIdx = 0;
          function tryNextColmi() {
            if (tryIdx >= COLMI_SERVICOS.length) {
              var msg = deviceName + " conectou, mas não expôs canal de batimento. Use Importar CSV.";
              onStatus("falhou", msg);
              return Promise.resolve({ ok: false, reason: msg });
            }
            var svcUuid = COLMI_SERVICOS[tryIdx++];
            return server.getPrimaryService(svcUuid).then(function (svc) {
              return Promise.all([svc.getCharacteristic(COLMI.tx), svc.getCharacteristic(COLMI.rx)]).then(function (pair) {
                var tx = pair[0], rx = pair[1];
                tx.addEventListener("characteristicvaluechanged", function (ev) {
                  var bpm = lerBatimentoColmi(ev.target.value);
                  if (bpm) {
                    onSample({
                      bpm: bpm,
                      rmssd: null,
                      at: new Date().toISOString(),
                      deviceName: deviceName,
                      channel: "Colmi " + svcUuid.slice(0, 8)
                    });
                  }
                });
                return tx.startNotifications().then(function () {
                  return rx.writeValue(pacoteIniciarBatimento());
                }).then(function () {
                  onStatus("atualizada", deviceName + " sincronizada via Colmi " + svcUuid.slice(0, 8) + ".");
                  return { ok: true, deviceName: deviceName, channel: "Colmi " + svcUuid.slice(0, 8) };
                });
              });
            }).catch(tryNextColmi);
          }
          return tryNextColmi();
        });
      });
    }).catch(function (err) {
      var info = classificarFalhaBluetooth(err);
      onStatus(info.classe === "bloqueio" ? "nao_conectada" : "falhou", info.mensagem);
      return { ok: false, reason: info.mensagem };
    });
  }

  /* ==================== SAFE CSV IMPORTER WITH PREVIEW & DEDUP ==================== */
  var SAMPLE_CSV = [
    "data;tipo;valor;origem",
    "07/12/2026 07:10;fc;57;Pulseira H59",
    "07/12/2026 07:10;spo2;98;Pulseira H59",
    "07/12/2026 07:15;pa;124/79;Pulseira H59 (PPG)",
    "07/12/2026 08:30;passos;8790;Pulseira H59",
    "07/12/2026 07:00;sono_min;452;Pulseira H59",
    "07/12/2026 07:10;fc;57;Pulseira H59"
  ].join("\n");

  function splitCsvLine(line, sep) {
    var out = [], cur = "", inQuotes = false;
    for (var i = 0; i < line.length; i++) {
      var ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
        else inQuotes = !inQuotes;
      } else if (ch === sep && !inQuotes) {
        out.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  }

  function parseWearableCsv(rawText) {
    var text = String(rawText || "").trim();
    if (!text) return { rows: [], previewRows: [], counts: { fc: 0, spo2: 0, pa: 0, passos: 0, sono: 0 }, duplicatesIgnored: 0, errors: ["Arquivo CSV vazio."] };
    var lines = text.split(/\r?\n/).filter(function (l) { return l.trim().length > 0; });
    if (lines.length < 2) return { rows: [], previewRows: [], counts: { fc: 0, spo2: 0, pa: 0, passos: 0, sono: 0 }, duplicatesIgnored: 0, errors: ["Inclua cabeçalho e ao menos uma linha de dados."] };

    var sep = lines[0].indexOf(";") !== -1 ? ";" : ",";
    var headers = splitCsvLine(lines[0], sep).map(function (h) { return h.toLowerCase(); });
    var idxDate = headers.findIndex(function (h) { return h.indexOf("data") !== -1 || h.indexOf("date") !== -1 || h.indexOf("hora") !== -1; });
    var idxType = headers.findIndex(function (h) { return h.indexOf("tipo") !== -1 || h.indexOf("type") !== -1 || h.indexOf("metric") !== -1; });
    var idxVal = headers.findIndex(function (h) { return h.indexOf("valor") !== -1 || h.indexOf("value") !== -1; });
    var idxSrc = headers.findIndex(function (h) { return h.indexOf("origem") !== -1 || h.indexOf("source") !== -1; });

    if (idxDate === -1 || idxType === -1 || idxVal === -1) {
      return { rows: [], previewRows: [], counts: { fc: 0, spo2: 0, pa: 0, passos: 0, sono: 0 }, duplicatesIgnored: 0, errors: ["Colunas obrigatórias não encontradas: data, tipo, valor."] };
    }

    var seen = {}, rows = [], duplicatesIgnored = 0, errors = [];
    var counts = { fc: 0, spo2: 0, pa: 0, passos: 0, sono: 0 };

    for (var r = 1; r < lines.length; r++) {
      var cols = splitCsvLine(lines[r], sep);
      var dt = cols[idxDate] || "";
      var tp = (cols[idxType] || "").toLowerCase();
      var val = cols[idxVal] || "";
      var src = idxSrc !== -1 && cols[idxSrc] ? cols[idxSrc] : "CSV Pulseira";
      if (!dt || !tp || !val) { errors.push("Linha " + (r + 1) + " incompleta."); continue; }

      var dedupKey = dt + "|" + tp + "|" + val;
      if (seen[dedupKey]) { duplicatesIgnored += 1; continue; }
      seen[dedupKey] = true;

      var normType = "outro";
      if (tp === "fc" || tp === "hr" || tp === "bpm") { normType = "fc"; counts.fc += 1; }
      else if (tp === "spo2" || tp === "oxigenacao") { normType = "spo2"; counts.spo2 += 1; }
      else if (tp === "pa" || tp === "bp" || tp === "pressao") { normType = "pa"; counts.pa += 1; }
      else if (tp === "passos" || tp === "steps") { normType = "passos"; counts.passos += 1; }
      else if (tp.indexOf("sono") !== -1 || tp === "sleep") { normType = "sono"; counts.sono += 1; }

      rows.push({
        date: dt,
        type: normType,
        rawValue: val,
        source: src,
        // Golden rule from audit: wearable/CSV optical signals always enter as estimated
        validationStatus: "estimated"
      });
    }

    return {
      rows: rows,
      previewRows: rows.slice(0, 4),
      counts: counts,
      duplicatesIgnored: duplicatesIgnored,
      errors: errors
    };
  }

  window.EncorpeiWearableH59 = {
    COLMI: COLMI,
    COLMI_SERVICOS: COLMI_SERVICOS,
    SAMPLE_CSV: SAMPLE_CSV,
    pacoteColmi: pacoteColmi,
    pacoteIniciarBatimento: pacoteIniciarBatimento,
    pacotePararBatimento: pacotePararBatimento,
    pacoteHistoricoBatimento: pacoteHistoricoBatimento,
    lerBatimentoColmi: lerBatimentoColmi,
    decodeHeartRateMeasurement: decodeHeartRateMeasurement,
    calcularRmssd: calcularRmssd,
    bluetoothDisponivel: bluetoothDisponivel,
    motivoIndisponivel: motivoIndisponivel,
    classificarFalhaBluetooth: classificarFalhaBluetooth,
    conectarH59: conectarH59,
    desconectarH59: desconectarH59,
    parseWearableCsv: parseWearableCsv
  };
})();

