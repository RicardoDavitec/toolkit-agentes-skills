import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fingerprintOf, sanitizeMessage } from '../src/fingerprint.mjs';

test('tira e-mail, cpf e telefone da mensagem', () => {
  const limpa = sanitizeMessage(
    'falha de a@b.com cpf 123.456.789-09 fone (11) 98888-7777',
  );
  assert.equal(limpa.includes('a@b.com'), false);
  assert.equal(limpa.includes('123.456.789-09'), false);
  assert.equal(limpa.includes('98888-7777'), false);
  assert.equal(limpa.includes('<oculto>'), true);
});

test('o mesmo erro com outro e-mail gera a mesma impressao', () => {
  const base = {
    module: 'api',
    type: 'Error',
    location: 'src/fila.ts:40:2',
  };
  const a = fingerprintOf({ ...base, message: 'fila caiu a@b.com' });
  const b = fingerprintOf({ ...base, message: 'fila caiu c@d.com' });
  const outroLocal = fingerprintOf({
    ...base,
    location: 'src/outra.ts:1:1',
    message: 'fila caiu a@b.com',
  });
  assert.equal(a, b);
  assert.notEqual(a, outroLocal);
  assert.equal(a.length, 64);
});
