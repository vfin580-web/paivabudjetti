import test from 'node:test';
import assert from 'node:assert/strict';
import { paivabudjetti } from './paivabudjetti.mjs';

test('480 euroa, lasku 150 euroa ja varaus 50 euroa', () => {
  assert.deepEqual(paivabudjetti(48000, 15000, 5000, 14),
    { kayttovara: 28000, paivassa: 2000, jaannos: 0, vajaus: 0 });
});
test('kymmenen euroa kolmelle päivälle', () => {
  assert.deepEqual(paivabudjetti(1000, 0, 0, 3),
    { kayttovara: 1000, paivassa: 333, jaannos: 1, vajaus: 0 });
});
test('vajaus ja negatiivinen saldo', () => {
  assert.deepEqual(paivabudjetti(500, 700, 100, 2),
    { kayttovara: 0, paivassa: 0, jaannos: 0, vajaus: 300 });
  assert.equal(paivabudjetti(-100, 0, 0, 1).vajaus, 100);
});
test('yksi päivä tai ei käyttövaraa', () => {
  assert.equal(paivabudjetti(123, 0, 0, 1).paivassa, 123);
  assert.equal(paivabudjetti(123, 123, 0, 1).paivassa, 0);
});
test('virheelliset syötteet', () => {
  for (const days of [0, -1, 1.5, NaN, Infinity, "7"]) {
    assert.throws(() => paivabudjetti(10, 0, 0, days), RangeError);
  }
  assert.throws(() => paivabudjetti(10, -1, 0, 1), RangeError);
  assert.throws(() => paivabudjetti(10.5, 0, 0, 1), RangeError);
});
test('päiväsummien ja jäännöksen summa vastaa käyttövaraa', () => {
  for (let days = 1; days <= 31; days++) {
    for (let cents = 0; cents <= 10000; cents++) {
      const { paivassa, jaannos } = paivabudjetti(cents, 0, 0, days);
      assert.equal(paivassa * days + jaannos, cents);
      assert.ok(jaannos >= 0 && jaannos < days);
    }
  }
});
