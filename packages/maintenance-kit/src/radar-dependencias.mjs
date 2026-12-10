/** Leitura do radar adaptativo. Nao atualiza dependencia nem lanca excecao. */

import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { avaliarAdaptativa, selecionarAlertas } from './natureza.mjs';

const TIPOS = new Set(['DEPENDENCIA', 'CERTIFICADO', 'API', 'LEI']);
const IMPACTOS = new Set(['ALTO', 'MEDIO', 'BAIXO']);

function semComentario(linha) {
  let aspas = false;
  for (let i = 0; i < linha.length; i += 1) {
    if (linha[i] === '"') aspas = !aspas;
    if (!aspas && linha[i] === '#') return linha.slice(0, i);
  }
  return linha;
}

function escalar(valor) {
  const texto = valor.trim();
  if (texto.startsWith('"') && texto.endsWith('"')) return texto.slice(1, -1);
  if (/^-?\d+$/.test(texto)) return Number(texto);
  return texto;
}

function motivoDoItem(item) {
  if (!item.id) return 'id ausente';
  if (!TIPOS.has(item.tipo)) return 'tipo desconhecido';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(item.prazo || '')) return 'prazo invalido';
  if (Number.isNaN(new Date(`${item.prazo}T00:00:00.000Z`).getTime())) return 'prazo invalido';
  if (!IMPACTOS.has(item.impacto)) return 'impacto desconhecido';
  if (!Number.isInteger(item.avisarComDias) || item.avisarComDias < 0) return 'aviso invalido';
  return '';
}

export function lerDependencias(texto) {
  const itens = [];
  const ignorados = [];
  if (typeof texto !== 'string') return { itens, ignorados: [{ id: null, motivo: 'texto invalido' }] };

  let atual = null;
  const fechar = () => {
    if (!atual) return;
    const motivo = motivoDoItem(atual);
    if (motivo) ignorados.push({ id: atual.id ?? null, motivo });
    else {
      itens.push({
        id: atual.id,
        tipo: atual.tipo,
        descricao: atual.descricao || '',
        prazo: atual.prazo,
        impacto: atual.impacto,
        avisarComDias: atual.avisarComDias,
      });
    }
    atual = null;
  };

  for (const bruta of texto.split(/\r?\n/)) {
    const linha = semComentario(bruta).trim();
    if (!linha || linha === 'itens:') continue;
    const inicio = linha.match(/^-\s+([A-Za-z]+):\s*(.*)$/);
    if (inicio) {
      fechar();
      atual = { [inicio[1]]: escalar(inicio[2]) };
      continue;
    }
    const campo = linha.match(/^([A-Za-z]+):\s*(.*)$/);
    if (campo && atual) atual[campo[1]] = escalar(campo[2]);
  }
  fechar();
  return { itens, ignorados };
}

function argumento(nome) {
  const indice = process.argv.indexOf(nome);
  if (indice === -1) return undefined;
  return process.argv[indice + 1];
}

function lerJson(caminho) {
  if (!caminho) return [];
  try {
    const lido = JSON.parse(readFileSync(caminho, 'utf8'));
    return Array.isArray(lido) ? lido : [];
  } catch {
    return [];
  }
}

export function avaliarArquivo(texto, now = new Date(), jaEmitidos = []) {
  const lido = lerDependencias(texto);
  const avaliados = avaliarAdaptativa(lido.itens, now);
  const alertas = selecionarAlertas(avaliados, jaEmitidos);
  return { ok: true, avaliados, ignorados: lido.ignorados, alertas };
}

function main() {
  const arquivo = argumento('--arquivo');
  const agora = argumento('--now');
  const now = agora ? new Date(agora) : new Date();
  let texto = '';
  let ausente = false;
  if (!arquivo) ausente = true;
  else {
    try {
      texto = readFileSync(arquivo, 'utf8');
    } catch {
      ausente = true;
    }
  }
  const resultado = ausente
    ? { ok: true, avaliados: [], ignorados: [], alertas: [], motivo: 'arquivo ausente' }
    : avaliarArquivo(texto, now, lerJson(argumento('--emitidos')));
  const gravar = argumento('--gravar');
  if (gravar && resultado.alertas.length > 0) {
    const anteriores = lerJson(gravar);
    writeFileSync(gravar, `${JSON.stringify([...anteriores, ...resultado.alertas], null, 2)}\n`);
  }
  process.stdout.write(`${JSON.stringify(resultado, null, 2)}\n`);
  process.exit(0);
}

const entry = process.argv[1];
if (entry && import.meta.url === pathToFileURL(entry).href) main();
