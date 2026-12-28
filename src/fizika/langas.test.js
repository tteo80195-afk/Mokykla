import test from 'node:test';
import assert from 'node:assert/strict';
import { taskai, didziausiasTarpas, tarpas, nuokrypis, kritimas } from './langas.js';
test('tvirtinimo taškai telpa į ribas', () => { for (const L of [500, 900, 1266, 1366, 2400]) { const t = taskai(L, 180, 700); assert.equal(t[0], 180); assert.ok(Math.abs(t.at(-1) - (L - 180)) < 1e-9); assert.ok(didziausiasTarpas(t) <= 700, L); } assert.deepEqual(taskai(300, 180, 700), [150]); assert.equal(taskai(1366, 180, 700).length, 3); });
test('tarpas skaičiuojamas pagal siauriausią vietą', () => { assert.equal(tarpas([1320, 1296, 1306], 1266), 15); assert.equal(tarpas([1320, 1296, 1306], 1290), 3); });
test('nuokrypis ir palangės kritimas', () => { assert.ok(Math.abs(nuokrypis(1.5, 1366) - 2.049) < 1e-9); assert.equal(nuokrypis(-2, 1000), 2); assert.equal(kritimas(8, 200), 16); });
