import assert from 'node:assert/strict';
import { test } from 'node:test';
import { forecastCapacity } from '../src/capacity-forecast.mjs';

const DAY = 86_400_000;
const start = new Date('2026-12-01T00:00:00.000Z');

function serie(usos) {
  return usos.map((usedGb, index) => ({
    at: new Date(start.getTime() + index * DAY),
    usedGb,
  }));
}

const base = {
  capacityGb: 100,
  criticalPercent: 90,
  now: new Date('2026-12-05T00:00:00.000Z'),
  minR2: 0.5,
};

test('reta perfeita estima os dias ate 90%', () => {
  const result = forecastCapacity(serie([10, 20, 30, 40, 50]), { ...base, safetyK: 0 });
  assert.equal(result.status, 'CRITICAL');
  assert.equal(result.rate, 10);
  assert.ok(result.r2 !== null && result.r2 > 0.99);
  assert.ok(result.daysToCritical !== null && Math.abs(result.daysToCritical - 4) < 0.01);
});

test('safetyK encurta o prazo quando a taxa diaria varia', () => {
  const usos = [10, 18, 30, 39, 50];
  const sem = forecastCapacity(serie(usos), { ...base, safetyK: 0 });
  const com = forecastCapacity(serie(usos), { ...base, safetyK: 1 });
  assert.ok(sem.rate !== null && com.rate !== null);
  assert.ok(com.rate > sem.rate);
  assert.ok(sem.daysToCritical !== null && com.daysToCritical !== null);
  assert.ok(com.daysToCritical < sem.daysToCritical);
});

test('exponencial com safetyK tambem usa a taxa efetiva', () => {
  const usos = [10, 12, 18, 22, 40];
  const sem = forecastCapacity(serie(usos), { ...base, model: 'EXPONENTIAL', safetyK: 0 });
  const com = forecastCapacity(serie(usos), { ...base, model: 'EXPONENTIAL', safetyK: 1 });
  assert.equal(sem.status === 'INSUFFICIENT_DATA', false);
  assert.ok(sem.rate !== null && com.rate !== null && com.rate > sem.rate);
});

test('R2 baixo nao publica data', () => {
  const result = forecastCapacity(serie([10, 50, 12, 48, 20]), { ...base, minR2: 0.99 });
  assert.equal(result.status, 'INSUFFICIENT_DATA');
  assert.equal(result.daysToCritical, null);
  assert.equal(result.criticalDate, null);
  assert.ok(result.currentPercent !== null && result.currentPercent > 0);
});

test('uso estavel nao preve esgotamento', () => {
  const result = forecastCapacity(serie([40, 39, 38, 37, 36]), base);
  assert.equal(result.status, 'NO_GROWTH');
  assert.equal(result.daysToCritical, null);
});

test('disco ja no limite nao espera amostra futura', () => {
  const result = forecastCapacity(serie([10, 20, 30, 40, 95]), base);
  assert.equal(result.status, 'ALREADY_CRITICAL');
  assert.equal(result.daysToCritical, 0);
});

test('poucas amostras nao inventam data', () => {
  const result = forecastCapacity(serie([10, 20]), base);
  assert.equal(result.status, 'INSUFFICIENT_DATA');
  assert.match(result.message, /Poucas amostras/);
});
