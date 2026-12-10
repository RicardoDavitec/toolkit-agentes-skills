/** Natureza unica do recurso de manutencao. Sem disco, sem GLPI, sem produto. */

import { forecastCapacity } from './capacity-forecast.mjs';
import { isElementCode } from './codes.mjs';

export const NATUREZAS = ['corretiva', 'preventiva', 'preditiva'];

function recusa(natureza, motivo) {
  return { ok: false, natureza, motivo };
}

export function registrarCorretiva({ codigo, ocorridoEm, mensagem } = {}) {
  if (!isElementCode(codigo)) return recusa('corretiva', 'codigo invalido');
  const quando = ocorridoEm ? new Date(ocorridoEm) : null;
  if (!quando || Number.isNaN(quando.getTime())) {
    return recusa('corretiva', 'ocorrencia ausente');
  }
  return {
    ok: true,
    natureza: 'corretiva',
    codigo,
    ocorridoEm: quando.toISOString(),
    mensagem: mensagem ?? '',
  };
}

export function avaliarPreventiva({ codigo, prazo, limiar, valor, now = new Date() } = {}) {
  if (!isElementCode(codigo)) return recusa('preventiva', 'codigo invalido');
  const temPrazo = prazo != null && prazo !== '';
  const temLimiar = limiar != null && valor != null;
  if (!temPrazo && !temLimiar) return recusa('preventiva', 'informe prazo ou limiar');

  const prazoVencido = temPrazo && new Date(prazo).getTime() <= now.getTime();
  const limiarAtingido = temLimiar && Number(valor) >= Number(limiar);
  return {
    ok: true,
    natureza: 'preventiva',
    codigo,
    venceu: Boolean(prazoVencido || limiarAtingido),
    prazoVencido: Boolean(prazoVencido),
    limiarAtingido: Boolean(limiarAtingido),
  };
}

export function avaliarPreditiva(amostras, opcoes, codigo = null) {
  if (codigo != null && codigo !== '' && !isElementCode(codigo)) {
    return recusa('preditiva', 'codigo invalido');
  }
  return {
    ok: true,
    natureza: 'preditiva',
    codigo: codigo || null,
    forecast: forecastCapacity(amostras, opcoes),
  };
}
