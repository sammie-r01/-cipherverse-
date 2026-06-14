/**
 * Server-side Caesar Cipher utility.
 * Pure functions for encoding and decoding text.
 */

const UPPERCASE_START = 65;
const UPPERCASE_END = 90;
const LOWERCASE_START = 97;
const LOWERCASE_END = 122;
const DIGIT_START = 48;
const DIGIT_END = 57;

const CHARACTER_MAPS = [
  { start: UPPERCASE_START, end: UPPERCASE_END },
  { start: LOWERCASE_START, end: LOWERCASE_END },
  { start: DIGIT_START, end: DIGIT_END },
];

function shiftChar(char, shift) {
  if (char.length !== 1) return char;
  const code = char.charCodeAt(0);

  for (const map of CHARACTER_MAPS) {
    if (code >= map.start && code <= map.end) {
      const range = map.end - map.start + 1;
      const shiftedCode = ((code - map.start + shift) % range + range) % range + map.start;
      return String.fromCharCode(shiftedCode);
    }
  }

  return char;
}

/**
 * Encode text using Caesar Cipher.
 * @param {string} text - Text to encode.
 * @param {number} shift - Shift amount (1-25).
 * @returns {string} Encoded text.
 */
export function encode(text, shift = 3) {
  if (!text || typeof text !== 'string') return '';
  return text.split('').map((char) => shiftChar(char, shift)).join('');
}

/**
 * Decode text using Caesar Cipher.
 * @param {string} text - Text to decode.
 * @param {number} shift - Shift amount used during encoding.
 * @returns {string} Decoded text.
 */
export function decode(text, shift = 3) {
  if (!text || typeof text !== 'string') return '';
  return encode(text, -shift);
}

/**
 * Brute-force decode by trying all 25 possible shifts.
 * @param {string} text - Ciphertext to decrypt.
 * @returns {Array<{shift: number, text: string}>}
 */
export function bruteForceDecode(text) {
  if (!text || typeof text !== 'string') return [];
  const results = [];
  for (let shift = 1; shift <= 25; shift++) {
    results.push({ shift, text: decode(text, shift) });
  }
  return results;
}
