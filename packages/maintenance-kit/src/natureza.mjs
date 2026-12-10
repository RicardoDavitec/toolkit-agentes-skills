/** Natureza unica do recurso de manutencao. Sem disco, sem GLPI, sem produto. */

import { forecastCapacity } from './capacity-forecast.mjs';
import { isElementCode } from './codes.mjs';

export const NATUREZAS = ['corretiva', 'preventiva', 'preditiva', 'adaptativa', 'perfectiva'];
export const TIPOS_EXTERNOS = ['DEPENDENCIA', 'CERTIFICADO', 'API', 'LEI'];
export const IMPACTOS = ['ALTO', 'MEDIO', 'BAIXO'];

const MS_DIA = 86_400_000;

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

export function registrarPerfectiva({ codigo, mensagem } = {}) {
  if (!isElementCode(codigo)) return recusa('perfectiva', 'codigo invalido');
  if (!mensagem) return recusa('perfectiva', 'melhoria ausente');
  return { ok: true, natureza: 'perfectiva', codigo, mensagem };
}

function codigoOpcional(codigo, natureza) {
  if (codigo == null || codigo === '') return null;
  if (!isElementCode(codigo)) return recusa(natureza, 'codigo invalido');
  return codigo;
}

export function classificarNatureza(input = {}) {
  if (input.imposicaoExterna) {
    const codigo = codigoOpcional(input.codigo, 'adaptativa');
    if (codigo && codigo.ok === false) return codigo;
    return { ok: true, natureza: 'adaptativa', codigo };
  }
  if (input.ocorridoEm || input.houveFalha) return registrarCorretiva(input);
  if (input.amostras && input.opcoes) {
    return avaliarPreditiva(input.amostras, input.opcoes, input.codigo);
  }
  const temPrazo = input.prazo != null && input.prazo !== '';
  const temLimiar = input.limiar != null && input.valor != null;
  if (temPrazo || temLimiar) return avaliarPreventiva(input);
  return registrarPerfectiva(input);
}

export function distribuir(itens = []) {
  if (!Array.isArray(itens)) return { ok: false, motivo: 'lista invalida' };
  const contagem = Object.fromEntries(NATUREZAS.map((natureza) => [natureza, 0]));
  for (const item of itens) {
    if (!item || !NATUREZAS.includes(item.natureza)) {
      return { ok: false, motivo: 'tipo desconhecido' };
    }
    contagem[item.natureza] += 1;
  }
  const total = itens.length;
  const percentual = Object.fromEntries(
    NATUREZAS.map((natureza) => [natureza, total === 0 ? 0 : (contagem[natureza] / total) * 100]),
  );
  return { ok: true, total, contagem, percentual };
}

function diaUtc(valor) {
  const data = valor instanceof Date ? valor : new Date(`${String(valor).slice(0, 10)}T00:00:00.000Z`);
  if (Number.isNaN(data.getTime())) return null;
  return Date.UTC(data.getUTCFullYear(), data.getUTCMonth(), data.getUTCDate());
}

export function avaliarAdaptativa(itens, now = new Date()) {
  const hoje = diaUtc(now);
  const saida = [];
  for (const item of itens || []) {
    if (!item?.id || !TIPOS_EXTERNOS.includes(item.tipo) || !IMPACTOS.includes(item.impacto)) continue;
    if (!Number.isInteger(item.avisarComDias) || item.avisarComDias < 0) continue;
    const prazo = diaUtc(item.prazo);
    if (hoje == null || prazo == null) continue;
    const diasRestantes = Math.round((prazo - hoje) / MS_DIA);
    let estado = 'OK';
    if (diasRestantes < 0) estado = 'VENCIDO';
    else if (diasRestantes <= item.avisarComDias) estado = 'AVISAR';
    saida.push({
      id: item.id,
      natureza: 'adaptativa',
      diasRestantes,
      estado,
    });
  }
  return saida;
}

export function selecionarAlertas(avaliados, jaEmitidos = []) {
  const vistos = new Set(
    (jaEmitidos || []).map((item) => `${item.id}:${item.estado}`),
  );
  return (avaliados || []).filter((item) => {
    if (item.estado !== 'AVISAR' && item.estado !== 'VENCIDO') return false;
    return !vistos.has(`${item.id}:${item.estado}`);
  });
}
