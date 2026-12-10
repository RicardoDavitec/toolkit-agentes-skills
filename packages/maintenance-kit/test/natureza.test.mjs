import assert from 'node:assert/strict';
import { test } from 'node:test';
import { forecastCapacity } from '../src/capacity-forecast.mjs';
import {
  avaliarAdaptativa,
  avaliarPreditiva,
  avaliarPreventiva,
  classificarNatureza,
  distribuir,
  registrarCorretiva,
  registrarPerfectiva,
  selecionarAlertas,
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

test('desempate: imposicao externa vence falha; sem as duas, perfectiva', () => {
  const adaptativa = classificarNatureza({
    codigo: 'sapi1',
    imposicaoExterna: true,
    ocorridoEm: '2026-12-10T11:00:00.000Z',
  });
  assert.equal(adaptativa.natureza, 'adaptativa');

  const corretiva = classificarNatureza({
    codigo: 'ppain1',
    ocorridoEm: '2026-12-10T11:00:00.000Z',
  });
  assert.equal(corretiva.natureza, 'corretiva');

  const preventiva = classificarNatureza({
    codigo: 'sapi1',
    prazo: '2026-12-01T00:00:00.000Z',
    now: agora,
  });
  assert.equal(preventiva.natureza, 'preventiva');

  const perfectiva = classificarNatureza({
    codigo: 'ccomp1',
    mensagem: 'reduzir latencia do painel',
  });
  assert.equal(perfectiva.ok, true);
  assert.equal(perfectiva.natureza, 'perfectiva');
  assert.equal(registrarPerfectiva({ codigo: 'x', mensagem: 'latencia' }).ok, false);
});

test('distribuicao conta percentual e rejeita tipo desconhecido', () => {
  const vazio = distribuir([]);
  assert.equal(vazio.ok, true);
  assert.equal(vazio.total, 0);
  assert.equal(vazio.contagem.adaptativa, 0);
  assert.equal(vazio.percentual.perfectiva, 0);

  const dois = distribuir([{ natureza: 'adaptativa' }, { natureza: 'perfectiva' }]);
  assert.equal(dois.contagem.adaptativa, 1);
  assert.equal(dois.percentual.adaptativa, 50);
  assert.equal(dois.percentual.perfectiva, 50);

  assert.equal(distribuir([{ natureza: 'urgente' }]).ok, false);
});

test('radar adaptativo avisa, vence e ignora item invalido', () => {
  const agoraRadar = new Date('2026-12-10T00:00:00.000Z');
  const saida = avaliarAdaptativa(
    [
      { id: 'longe', tipo: 'DEPENDENCIA', prazo: '2027-06-30', impacto: 'ALTO', avisarComDias: 60 },
      { id: 'perto', tipo: 'API', prazo: '2027-01-15', impacto: 'MEDIO', avisarComDias: 60 },
      { id: 'velho', tipo: 'LEI', prazo: '2026-12-01', impacto: 'BAIXO', avisarComDias: 30 },
      { id: 'ruim', tipo: 'OUTRO', prazo: '2027-01-01', impacto: 'ALTO', avisarComDias: 10 },
    ],
    agoraRadar,
  );
  assert.equal(saida.length, 3);
  assert.deepEqual(
    saida.map((item) => item.estado),
    ['OK', 'AVISAR', 'VENCIDO'],
  );
  assert.equal(saida[1].natureza, 'adaptativa');

  const primeira = selecionarAlertas(saida, []);
  assert.deepEqual(primeira.map((item) => item.id), ['perto', 'velho']);
  const segunda = selecionarAlertas(saida, primeira);
  assert.deepEqual(segunda, []);
});
