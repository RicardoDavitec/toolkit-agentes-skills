/** Forma unica do codigo de elemento, valida em qualquer projeto. */
export const ELEMENT_CODE = /^[pqjmecs][a-z]{2,4}[0-9]{1,2}$/;

export function isElementCode(value) {
  return ELEMENT_CODE.test(value);
}
