import { createHash } from 'node:crypto';

const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const CPF = /\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g;
const PHONE = /(?:\+55\s?)?(?:\(\d{2}\)\s?|\d{2}\s)\d{4,5}-\d{4}/g;
const BEARER = /bearer\s+\S+/gi;
const UUID = /\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi;
const LONG_SECRET = /\b[a-f0-9]{32,}\b/gi;

/** Remove identificadores da mensagem. Nao guarda corpo de requisicao. */
export function sanitizeMessage(message) {
  return message
    .replace(EMAIL, '<oculto>')
    .replace(UUID, '<oculto>')
    .replace(BEARER, '<oculto>')
    .replace(LONG_SECRET, '<oculto>')
    .replace(CPF, '<oculto>')
    .replace(PHONE, '<oculto>')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Tira numero de linha para agrupar a mesma funcao. */
export function normalizeLocation(location) {
  return location.replace(/:\d+(?::\d+)?/g, '').trim();
}

/** SHA-256 de modulo, tipo, mensagem sanitizada e local. */
export function fingerprintOf(input) {
  const raw = [
    input.module.trim(),
    input.type.trim(),
    sanitizeMessage(input.message),
    normalizeLocation(input.location),
  ].join('\n');
  return createHash('sha256').update(raw, 'utf8').digest('hex');
}
