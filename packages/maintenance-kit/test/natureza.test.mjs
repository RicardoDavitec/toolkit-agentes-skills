import assert from 'node:assert/strict';
import { test } from 'node:test';
import { forecastCapacity } from '../src/capacity-forecast.mjs';
import {
  avaliarPreditiva,
  avaliarPreventiva,
  registrarCorretiva,
} from '../src/natureza.mjs';

const agora = new Date('2026-12-10T12:00:00.000Z');

test('corretiva exige codigo valido e o momento da falha', () => {
  const ok = registrarCorretiva({
    codigo: 'ppain1',
    ocorridoEm: '2026-12-10T11:00:00.000Z',
    mensagem: 'painel sem dados',
  });
  assert.equal(ok.ok, true);
  assert.equal(ok.natureza, 'corretiva');
  assert.equal(ok.codigo, 'ppain1');
  assert.equal(ok.ocorridoEm, '2026-12-10T11:00:00.000Z');

  assert.equal(registrarCorretiva({ codigo: 'ppain1' }).ok, false);
  assert.equal(registrarCorretiva({ codigo: 'x', ocorridoEm: agora }).ok, false);
});

test('preventiva vence por prazo ou por limiar', () => {
  const noPrazo = avaliarPreventiva({
    codigo: 'sapi1',
    prazo: '2026-12-11T00:00:00.000Z',
    limiar: 80,
    valor: 10,
    now: agora,
  });
  assert.equal(noPrazo.ok, true);
  assert.equal(noPrazo.natureza, 'preventiva');
  assert.equal(noPrazo.venceu, false);

  const prazo = avaliarPreventiva({
    codigo: 'sapi1',
    prazo: '2026-12-01T00:00:00.000Z',
    now: agora,
  });
  assert.equal(prazo.venceu, true);
  assert.equal(prazo.prazoVencido, true);

  const limiar = avaliarPreventiva({
    codigo: 'sapi1',
    limiar: 80,
    valor: 80,
    now: agora,
  });
  assert.equal(limiar.venceu, true);
  assert.equal(limiar.limiarAtingido, true);

  assert.equal(avaliarPreventiva({ codigo: 'sapi1', now: agora }).ok, false);
});

test('preditiva reusa a projecao de disco', () => {
  const DAY = 86_400_000;
  const start = new Date('2026-12-01T00:00:00.000Z');
  const amostras = [10, 20, 30, 40, 50].map((usedGb, index) => ({
    at: new Date(start.getTime() + index * DAY),
    usedGb,
  }));
  const opcoes = {
    capacityGb: 100,
    criticalPercent: 90,
    now: new Date('2026-12-05T00:00:00.000Z'),
    minR2: 0.5,
    safetyK: 0,
  };
  const direto = forecastCapacity(amostras, opcoes);
  const resultado = avaliarPreditiva(amostras, opcoes);
  assert.equal(resultado.ok, true);
  assert.equal(resultado.natureza, 'preditiva');
  assert.equal(resultado.forecast.status, direto.status);
  assert.equal(resultado.forecast.daysToCritical, direto.daysToCritical);
});
