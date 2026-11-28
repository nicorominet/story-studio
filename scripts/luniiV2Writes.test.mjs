import test from 'node:test';
import assert from 'node:assert/strict';

const storage = new Map();
globalThis.localStorage = {
  getItem: key => (storage.has(key) ? storage.get(key) : null),
  setItem: (key, value) => storage.set(key, String(value)),
  removeItem: key => storage.delete(key),
};

const { applyLuniiV2Writes, loadLuniiV2WritesPref, saveLuniiV2WritesPref } = await import('../src/store/luniiV2Writes.js');

test('the Lunii V2 writing preference is off until saved, and removed when turned off', () => {
  storage.clear();
  assert.equal(loadLuniiV2WritesPref(), false);
  saveLuniiV2WritesPref(true);
  assert.equal(loadLuniiV2WritesPref(), true);
  saveLuniiV2WritesPref(false);
  assert.equal(loadLuniiV2WritesPref(), false);
  assert.equal(storage.size, 0);
});

test('the engine receives the setting as a strict boolean', async () => {
  const calls = [];
  await applyLuniiV2Writes(1, async (command, args) => { calls.push([command, args]); });
  await applyLuniiV2Writes(undefined, async (command, args) => { calls.push([command, args]); });
  assert.deepEqual(calls, [
    ['lunii_set_v2_writes', { enabled: true }],
    ['lunii_set_v2_writes', { enabled: false }],
  ]);
});
