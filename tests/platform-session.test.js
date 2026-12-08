'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const domain = require('../plataforma/domain.js');

async function loadApp() {
  const listeners = {};
  const app = { innerHTML: '', addEventListener: (type, fn) => { listeners[type] = fn; }, querySelector: () => null };
  const toast = { textContent: '', hidden: true };
  let authCallback, liveUser = null;
  const writes = [];
  let rpc = async () => ({ data: null, error: null });
  const client = {
    auth: {
      getSession: async () => ({ data: { session: liveUser ? { user: liveUser } : null }, error: null }),
      onAuthStateChange: cb => { authCallback = cb; }
    },
    rpc: (...args) => rpc(...args),
    from(table) {
      const request = { table, filters: [] };
      const chain = {
        select() { return this; },
        eq(key, value) { request.filters.push([key, value]); return this; },
        update(values) { request.operation = 'update'; request.values = values; writes.push(request); return this; },
        delete() { request.operation = 'delete'; writes.push(request); return this; },
        insert(values) { request.operation = 'insert'; request.values = values; writes.push(request); return Promise.resolve({ data: null, error: null }); },
        maybeSingle() { return Promise.resolve({ data: null, error: null }); },
        then(resolve, reject) { return Promise.resolve({ data: [{ id: 'entry' }], error: null }).then(resolve, reject); }
      };
      return chain;
    }
  };
  const window = {
    EncorpeiDomain: domain, ENCORPEI_PLATFORM_CONFIG: { supabaseUrl: 'https://example.invalid', supabasePublishableKey: 'public' },
    supabase: { createClient: () => client }, sessionStorage: {}, location: { origin: 'https://example.invalid' },
    confirm: () => true
  };
  const document = { getElementById: id => id === 'app' ? app : toast };
  class FakeFormData { constructor(form) { this.fields = form.fields; } get(name) { return this.fields[name] ?? null; } }
  let source = fs.readFileSync(path.join(__dirname, '../plataforma/platform.js'), 'utf8');
  const marker = '  if (!cfg.supabaseUrl || !cfg.supabasePublishableKey';
  source = source.replace(marker, '  window.__testApp = { state, refresh };\n' + marker);
  vm.runInNewContext(source, { window, document, navigator: {}, console, setTimeout, clearTimeout, Date, FormData: FakeFormData, TextEncoder });
  await new Promise(resolve => setImmediate(resolve));
  return {
    state: window.__testApp.state, refresh: window.__testApp.refresh, app, listeners, writes,
    setUser: user => { liveUser = user; }, setRpc: fn => { rpc = fn; }, authEvent: event => authCallback(event)
  };
}

function fillSensitiveState(state) {
  Object.assign(state, {
    user: { id: 'old', email: 'old@example.invalid' }, profile: { display_name: 'Pessoa anterior' },
    professional: { specialty: 'cardiologista' }, mode: 'professional', selectedPatient: 'patient',
    selectedLink: 'link', inviteCode: 'private-code', generatedCode: 'private-generated',
    invitePreview: { professional_name: 'Nome privado' }, factorId: 'factor', factorSecret: 'private-totp',
    latestSample: { bpm: 70 }, recovery: true, templates: [{ id: 'template' }],
    entries: [{ id: 'entry' }], csvRows: [{ value: 'private' }], editingEntry: 'entry'
  });
}

test('encerramento de sessão remove dados, códigos e segredo de autenticação imediatamente', async () => {
  const app = await loadApp();
  fillSensitiveState(app.state);
  app.authEvent('SIGNED_OUT');
  for (const key of ['user', 'profile', 'professional', 'invitePreview', 'latestSample']) assert.equal(app.state[key], null, key);
  for (const key of ['inviteCode', 'generatedCode', 'factorSecret', 'factorId', 'selectedPatient', 'editingEntry']) assert.equal(app.state[key], '', key);
  assert.equal(app.state.entries.length, 0);
  assert.equal(app.state.recovery, false);
  assert.match(app.app.innerHTML, /Entrar na sua conta/);
  assert.doesNotMatch(app.app.innerHTML, /Pessoa anterior|private-totp|private-generated/);
});

test('troca de conta limpa o estado anterior antes de carregar a nova conta', async () => {
  const app = await loadApp();
  fillSensitiveState(app.state);
  app.state.recovery = false;
  app.setUser({ id: 'new', email: 'new@example.invalid' });
  await app.refresh();
  assert.equal(app.state.user.id, 'new');
  assert.equal(app.state.generatedCode, '');
  assert.equal(app.state.factorSecret, '');
  assert.equal(app.state.selectedPatient, '');
  assert.equal(app.state.entries.length, 0);
  assert.match(app.app.innerHTML, /Primeiro acesso/);
});

test('convite que termina após encerramento da sessão não aparece para a próxima pessoa', async () => {
  const app = await loadApp();
  fillSensitiveState(app.state);
  let complete;
  app.setRpc(() => new Promise(resolve => { complete = resolve; }));
  app.listeners.click({ target: { closest: () => ({ dataset: { action: 'create-invite', id: 't' } }) } });
  app.authEvent('SIGNED_OUT');
  complete({ data: 'late-private-code', error: null });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(app.state.generatedCode, '');
  assert.doesNotMatch(app.app.innerHTML, /late-private-code/);
});

test('edição envia filtro do dono e preserva a origem manual', async () => {
  const app = await loadApp();
  app.setUser({ id: 'owner' });
  Object.assign(app.state, { user: { id: 'owner' }, profile: { display_name: 'Paciente' }, mode: 'patient',
    editingEntry: 'entry', entries: [{ id: 'entry', source: 'manual' }] });
  const form = { id: 'entry-form', fields: { category: 'peso', label: ' Peso ', value: ' 80 kg ' }, classList: { contains: () => false } };
  app.listeners.submit({ preventDefault() {}, target: form });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(app.writes.length, 1);
  const write = app.writes[0];
  assert.equal(write.operation, 'update');
  assert.equal(write.values.label, 'Peso');
  assert.equal(write.values.value, '80 kg');
  assert.ok(write.filters.some(([key, value]) => key === 'patient_id' && value === 'owner'));
  assert.ok(write.filters.some(([key, value]) => key === 'source' && value === 'manual'));
});

test('edição de modelo envia filtro do profissional e apenas categorias permitidas', async () => {
  const app = await loadApp();
  app.setUser({ id: 'pro' });
  Object.assign(app.state, { user: { id: 'pro' }, profile: { display_name: 'Profissional' }, mode: 'professional',
    professional: { specialty: 'personal' }, editingTemplate: 'template', templates: [{ id: 'template' }] });
  const form = {
    id: 'template-form', fields: { name: ' Treino ' }, classList: { contains: () => false },
    querySelectorAll: selector => selector.includes('modules') ? [{ value: 'treino' }] : [{ value: 'peso' }]
  };
  app.listeners.submit({ preventDefault() {}, target: form });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(app.writes.length, 1);
  const write = app.writes[0];
  assert.equal(write.table, 'es_templates');
  assert.equal(write.operation, 'update');
  assert.equal(write.values.name, 'Treino');
  assert.ok(write.filters.some(([key, value]) => key === 'professional_id' && value === 'pro'));
  assert.ok(write.filters.some(([key, value]) => key === 'id' && value === 'template'));
});

test('modelo não envia solicitação de dado cardíaco para profissional de educação física', async () => {
  const app = await loadApp();
  Object.assign(app.state, { user: { id: 'pro' }, profile: { display_name: 'Profissional' }, mode: 'professional',
    professional: { specialty: 'personal' }, editingTemplate: 'template', templates: [{ id: 'template' }] });
  const form = {
    id: 'template-form', fields: { name: 'Treino' }, classList: { contains: () => false },
    querySelectorAll: () => [{ value: 'cardiaco' }]
  };
  app.listeners.submit({ preventDefault() {}, target: form });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(app.writes.length, 0);
});
