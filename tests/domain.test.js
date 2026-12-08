'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const d = require('../plataforma/domain.js');

test('personal não recebe dados cardíacos ou medicamentos em seu modelo e permissões', () => {
  const preset = d.templateFor('personal');
  assert.equal(preset.modules.includes('cardiaco'), false);
  assert.equal(preset.requested_scopes.includes('cardiaco'), false);
  assert.equal(d.canRequest('personal', ['treino', 'cardiaco']), false);
  assert.equal(d.canRequest('personal', ['atividade', 'treino']), true);
});

test('modelos são cópias independentes para cada profissional', () => {
  const first = d.templateFor('cardiologista');
  first.modules.splice(0);
  assert.notDeepEqual(d.templateFor('cardiologista').modules, first.modules);
  assert.throws(() => d.templateFor('especialidade-inexistente'));
});

test('código aceita espaços e hífens mas exige 32 dígitos hexadecimais', () => {
  assert.equal(d.validCode('ABCD-1234 ABCD-1234 ABCD-1234 ABCD-1234'), true);
  assert.equal(d.normalizeCode('ABCD-1234'), 'abcd1234');
  assert.equal(d.validCode('abc'), false);
  assert.equal(d.validCode('x'.repeat(32)), false);
});

test('visualização personalizada pode ser desfeita sem excluir dados pessoais', () => {
  assert.deepEqual(d.visibleModules({ modules: ['peso', 'agua'], revoked_at: null }), ['peso', 'agua']);
  assert.deepEqual(d.visibleModules(null), d.all);
  assert.deepEqual(d.visibleModules({ modules: ['peso'], revoked_at: '2026-12-08' }), d.all);
});

test('categorias inesperadas e duplicadas não viram controles de acesso', () => {
  assert.deepEqual(d.normalizeList(['peso', 'inexistente', 'peso', 'cardiaco'], ['peso']), ['peso']);
  assert.equal(d.canRequest('personal', ['inexistente']), false);
});

test('texto vindo de usuários é escapado antes de entrar no HTML', () => {
  assert.equal(d.escapeHtml('<img src=x onerror="alert(1)">'), '&lt;img src=x onerror=&quot;alert(1)&quot;&gt;');
});

test('CSV reconhece datas válidas e nunca trata pressão da pulseira como aferição clínica', () => {
  assert.equal(d.parseCsvDate('31/02/2026 10:00'), null);
  assert.equal(d.parseCsvDate('2026-02-31T10:00:00Z'), null);
  assert.equal(d.parseCsvDate('data livre'), null);
  assert.match(d.parseCsvDate('08/12/2026 10:15'), /^2026-12-/);
  const row = d.csvRecord({ type: 'pa', date: '2026-12-08T10:00:00Z', rawValue: '120/80' });
  assert.equal(row.category, 'cardiaco');
  assert.match(row.label, /estimada/);
  assert.equal(row.source, 'wearable');
  assert.equal(d.csvRecord({ type: 'desconhecido', date: '2026-12-08T10:00:00Z', rawValue: 'x' }), null);
});
