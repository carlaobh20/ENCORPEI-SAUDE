'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const domain = require('../plataforma/domain.js');

function loadViews() {
  const elements = {
    app: { innerHTML: '', addEventListener() {}, querySelector() { return null; } },
    toast: { textContent: '', hidden: true }
  };
  const document = { getElementById: id => elements[id] || null };
  const window = { EncorpeiDomain: domain, ENCORPEI_PLATFORM_CONFIG: {}, location: { origin: 'https://example.invalid' } };
  let source = fs.readFileSync(path.join(__dirname, '../plataforma/platform.js'), 'utf8');
  const marker = '  if (!cfg.supabaseUrl || !cfg.supabasePublishableKey';
  assert.ok(source.includes(marker), 'test entry point should be present');
  source = source.replace(marker, '  window.__testViews = { state, patientPage, professionalPage };\n' + marker);
  vm.runInNewContext(source, { window, document, navigator: {}, console, setTimeout, clearTimeout, Date, FormData, TextEncoder });
  return { views: window.__testViews, app: elements.app };
}

test('sem configuração a interface falha fechada e não oferece login falso', () => {
  const { app } = loadViews();
  assert.match(app.innerHTML, /Ambiente em preparação/);
  assert.doesNotMatch(app.innerHTML, /teste@teste/);
});

test('o modelo do paciente organiza a tela sem esconder a opção de ver tudo', () => {
  const { views, app } = loadViews();
  Object.assign(views.state, {
    user: { id: 'p' }, profile: { display_name: 'Paciente' }, mode: 'patient', selectedLink: 'l',
    names: { pro: 'Dra. Exemplo' }, orientations: [],
    links: [{ id: 'l', professional_id: 'pro', template_name: 'Treino', modules: ['peso'], approved_scopes: ['peso'], revoked_at: null }],
    entries: [
      { category: 'peso', label: 'Peso visível', value: '80 kg', source: 'manual', recorded_at: '2026-12-08T12:00:00Z' },
      { category: 'cardiaco', label: 'Dado fora do modelo', value: '70 bpm', source: 'manual', recorded_at: '2026-12-08T12:00:00Z' }
    ]
  });
  views.patientPage();
  assert.match(app.innerHTML, /Peso visível/);
  assert.doesNotMatch(app.innerHTML, /Dado fora do modelo/);
  assert.match(app.innerHTML, /Todos os meus dados/);
  assert.match(app.innerHTML, /compartilhamento é controlado por você/i);
});

test('personalização do personal não oferece permissão de cardiologia', () => {
  const { views, app } = loadViews();
  Object.assign(views.state, {
    user: { id: 'pro' }, profile: { display_name: 'Profissional' }, mode: 'professional',
    professional: { specialty: 'personal' }, templates: [], links: [], entries: [], names: {}, selectedPatient: ''
  });
  views.professionalPage();
  assert.match(app.innerHTML, /Treinos/);
  assert.doesNotMatch(app.innerHTML, /value="cardiaco"/);
  assert.doesNotMatch(app.innerHTML, /value="medicamentos"/);
});

test('edição é limitada a registros manuais e preserva a origem dos dispositivos', () => {
  const { views, app } = loadViews();
  Object.assign(views.state, {
    user: { id: 'p' }, profile: { display_name: 'Paciente' }, mode: 'patient', selectedLink: '',
    names: {}, orientations: [], links: [], editingEntry: 'm',
    entries: [
      { id: 'm', category: 'peso', label: 'Peso "atual"', value: '80 kg', source: 'manual', recorded_at: '2026-12-08T12:00:00Z' },
      { id: 'w', category: 'cardiaco', label: 'Relógio', value: '70 bpm', source: 'wearable', recorded_at: '2026-12-08T12:00:00Z' }
    ]
  });
  views.patientPage();
  assert.match(app.innerHTML, /Editar registro/);
  assert.match(app.innerHTML, /value="Peso &quot;atual&quot;"/);
  assert.match(app.innerHTML, /data-action="edit-entry" data-id="m"/);
  assert.doesNotMatch(app.innerHTML, /data-action="edit-entry" data-id="w"/);
  assert.match(app.innerHTML, /data-action="delete-entry" data-id="w"/);
  assert.match(app.innerHTML, /Alterar a categoria pode mudar quais profissionais veem/);
});

test('edição de modelo explica que convites anteriores e vínculos são preservados', () => {
  const { views, app } = loadViews();
  Object.assign(views.state, {
    user: { id: 'pro' }, profile: { display_name: 'Profissional' }, mode: 'professional',
    professional: { specialty: 'personal' }, selectedPatient: '', links: [], entries: [], names: {},
    editingTemplate: 't', templates: [{ id: 't', name: 'Treino "leve"', modules: ['treino'], requested_scopes: ['treino'] }]
  });
  views.professionalPage();
  assert.match(app.innerHTML, /value="Treino &quot;leve&quot;"/);
  assert.match(app.innerHTML, /Convites já criados e vínculos existentes mantêm suas escolhas anteriores/);
  assert.match(app.innerHTML, /data-action="delete-template" data-id="t"/);
  assert.doesNotMatch(app.innerHTML, /value="cardiaco"/);
});
