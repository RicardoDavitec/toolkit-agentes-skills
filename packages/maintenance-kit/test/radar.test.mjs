import assert from 'node:assert/strict';
import { test } from 'node:test';
import { lerDependencias } from '../src/radar-dependencias.mjs';

test('le o yaml de exemplo e ignora item incompleto', () => {
  const texto = `
itens:
  - id: prisma
    tipo: DEPENDENCIA
    descricao: "Remocao de package.json#prisma no Prisma 7"
    prazo: "2027-06-30"   # exemplo; confirmar a data real
    impacto: ALTO
    avisarComDias: 60
  - id: sem-prazo
    tipo: CERTIFICADO
    impacto: ALTO
    avisarComDias: 30
`;
  const lido = lerDependencias(texto);
  assert.equal(lido.itens.length, 1);
  assert.equal(lido.itens[0].id, 'prisma');
  assert.equal(lido.itens[0].avisarComDias, 60);
  assert.equal(lido.ignorados[0].id, 'sem-prazo');
  assert.equal(lido.ignorados[0].motivo, 'prazo invalido');
});
