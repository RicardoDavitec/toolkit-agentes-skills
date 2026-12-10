import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isElementCode } from '../src/codes.mjs';

test('aceita servico e codigos legados', () => {
  assert.equal(isElementCode('sapi1'), true);
  assert.equal(isElementCode('sbotp1'), true);
  assert.equal(isElementCode('ppain1'), true);
  assert.equal(isElementCode('ccomp12'), true);
});

test('rejeita letra fora da forma', () => {
  assert.equal(isElementCode('xapi1'), false);
  assert.equal(isElementCode('Sapi1'), false);
  assert.equal(isElementCode('sapi'), false);
  assert.equal(isElementCode('sforma1'), false);
});
