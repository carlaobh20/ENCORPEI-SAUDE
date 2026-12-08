(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.EncorpeiDomain = api;
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';
  const categories = Object.freeze({
    agua: 'Água', peso: 'Peso e medidas', atividade: 'Atividade', treino: 'Treinos',
    alimentacao: 'Alimentação', medicamentos: 'Medicamentos', exames: 'Exames', cardiaco: 'Dados cardíacos'
  });
  const specialties = Object.freeze({
    cardiologista: { label: 'Cardiologista', scopes: ['agua', 'peso', 'atividade', 'medicamentos', 'exames', 'cardiaco'], modules: ['agua', 'peso', 'atividade', 'medicamentos', 'exames', 'cardiaco'] },
    endocrinologista: { label: 'Endocrinologista', scopes: ['agua', 'peso', 'atividade', 'alimentacao', 'medicamentos', 'exames'], modules: ['agua', 'peso', 'atividade', 'alimentacao', 'medicamentos', 'exames'] },
    nutricionista: { label: 'Nutricionista', scopes: ['agua', 'peso', 'atividade', 'alimentacao', 'exames'], modules: ['agua', 'peso', 'atividade', 'alimentacao'] },
    fisioterapeuta: { label: 'Fisioterapeuta', scopes: ['peso', 'atividade', 'treino'], modules: ['peso', 'atividade', 'treino'] },
    personal: { label: 'Profissional de educação física', scopes: ['peso', 'atividade', 'treino'], modules: ['agua', 'peso', 'atividade', 'treino'] }
  });
  const all = Object.keys(categories);
  function normalizeList(values, allowed) {
    const allow = new Set(allowed || all);
    return [...new Set(Array.isArray(values) ? values : [])].filter(value => allow.has(value));
  }
  function normalizeCode(code) { return String(code || '').replace(/[\s-]/g, '').toLowerCase(); }
  function validCode(code) { return /^[a-f0-9]{32}$/.test(normalizeCode(code)); }
  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
  }
  function templateFor(specialty) {
    const preset = specialties[specialty];
    if (!preset) throw new Error('Especialidade não reconhecida');
    return { modules: [...preset.modules], requested_scopes: [...preset.scopes] };
  }
  function canRequest(specialty, requested) {
    const preset = specialties[specialty];
    return !!preset && Array.isArray(requested) && requested.every(item => preset.scopes.includes(item));
  }
  function visibleModules(link) { return link && !link.revoked_at ? normalizeList(link.modules) : [...all]; }
  function parseCsvDate(value) {
    const raw = String(value || '').trim();
    const match = /^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?$/.exec(raw);
    if (match) {
      const day = Number(match[1]), month = Number(match[2]), year = Number(match[3]);
      const hour = Number(match[4] || 0), minute = Number(match[5] || 0);
      const result = new Date(year, month - 1, day, hour, minute);
      if (result.getFullYear() !== year || result.getMonth() !== month - 1 || result.getDate() !== day || result.getHours() !== hour || result.getMinutes() !== minute) return null;
      return result.toISOString();
    }
    const iso = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.\d{1,3})?)?(Z|[+-]\d{2}:\d{2})$/.exec(raw);
    if (!iso) return null;
    const year = Number(iso[1]), month = Number(iso[2]), day = Number(iso[3]);
    const hour = Number(iso[4]), minute = Number(iso[5]), second = Number(iso[6] || 0);
    const probe = new Date(Date.UTC(year, month - 1, day, hour, minute, second));
    if (year < 1900 || year > 2100 || probe.getUTCFullYear() !== year || probe.getUTCMonth() !== month - 1 || probe.getUTCDate() !== day || probe.getUTCHours() !== hour || probe.getUTCMinutes() !== minute || probe.getUTCSeconds() !== second) return null;
    if (iso[7] !== 'Z') { const h = Number(iso[7].slice(1, 3)), m = Number(iso[7].slice(4)); if (h > 14 || m > 59 || (h === 14 && m !== 0)) return null; }
    const date = new Date(raw);
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
  }
  function csvRecord(row) {
    const types = {
      fc: ['cardiaco', 'Frequência cardíaca'], spo2: ['cardiaco', 'Oxigenação estimada'],
      pa: ['cardiaco', 'Pressão estimada'], passos: ['atividade', 'Passos'], sono: ['atividade', 'Sono']
    };
    const type = types[row.type], date = parseCsvDate(row.date), value = String(row.rawValue || '').trim();
    if (!type || !date || !value || value.length > 1000) return null;
    return { category: type[0], label: type[1] + ' · importado', value, recorded_at: date, source: 'wearable' };
  }
  return { categories, specialties, all, normalizeList, normalizeCode, validCode, escapeHtml, templateFor, canRequest, visibleModules, parseCsvDate, csvRecord };
});
