'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function loadWearable(navigator) {
  const window = { isSecureContext: true };
  const context = { window, navigator, location: { hostname: 'localhost' }, Uint8Array, DataView, Date, Promise };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../wearable-h59.js'), 'utf8'), context);
  return window.EncorpeiWearableH59;
}

test('sem Bluetooth não inventa conexão nem leituras', async () => {
  const api = loadWearable({ userAgent: 'iPhone' });
  let samples = 0;
  const result = await api.conectarH59({ onSample: () => samples++ });
  assert.equal(result.ok, false);
  assert.equal(samples, 0);
  assert.match(result.reason, /não oferece Web Bluetooth/);
  assert.match(result.reason, /integração com o app Saúde ainda não está disponível/);
});

test('decodifica frequência GATT recebida e desconecta o dispositivo', async () => {
  let listener, disconnected = false;
  const characteristic = {
    addEventListener: (_, fn) => { listener = fn; },
    startNotifications: () => Promise.resolve()
  };
  const server = { getPrimaryService: name => name === 'heart_rate' ? Promise.resolve({ getCharacteristic: () => Promise.resolve(characteristic) }) : Promise.reject(new Error('no battery')) };
  const device = { name: 'Pulseira Teste', gatt: { connected: true, connect: () => Promise.resolve(server), disconnect: () => { disconnected = true; } } };
  const api = loadWearable({ userAgent: 'Test', bluetooth: { requestDevice: () => Promise.resolve(device) } });
  const samples = [];
  const result = await api.conectarH59({ onSample: sample => samples.push(sample) });
  assert.equal(result.ok, true);
  listener({ target: { value: new DataView(Uint8Array.from([0, 68]).buffer) } });
  assert.equal(samples.length, 1);
  assert.equal(samples[0].bpm, 68);
  assert.equal(samples[0].deviceName, 'Pulseira Teste');
  api.desconectarH59();
  assert.equal(disconnected, true);
});
