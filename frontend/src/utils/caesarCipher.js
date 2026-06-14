/**
 * Caesar Cipher utility for encoding and decoding text.
 * Supports uppercase letters, lowercase letters, digits, and common punctuation.
 */

const UPPERCASE_START = 65;  // 'A'
const UPPERCASE_END = 90;    // 'Z'
const LOWERCASE_START = 97;  // 'a'
const LOWERCASE_END = 122;   // 'z'
const DIGIT_START = 48;      // '0'
const DIGIT_END = 57;        // '9'

const CHARACTER_MAPS = [
  { start: UPPERCASE_START, end: UPPERCASE_END, label: 'uppercase' },
  { start: LOWERCASE_START, end: LOWERCASE_END, label: 'lowercase' },
  { start: DIGIT_START, end: DIGIT_END, label: 'digit' },
];

/**
 * Shift a single character by the specified amount.
 * @param {string} char - Single character to shift.
 * @param {number} shift - Shift amount (positive for encode, negative for decode).
 * @returns {string} Shifted character.
 */
export function shiftChar(char, shift) {
  if (char.length !== 1) return char;

  const code = char.charCodeAt(0);

  for (const map of CHARACTER_MAPS) {
    if (code >= map.start && code <= map.end) {
      const range = map.end - map.start + 1;
      const shiftedCode = ((code - map.start + shift) % range + range) % range + map.start;
      return String.fromCharCode(shiftedCode);
    }
  }

  // Non-alphanumeric characters pass through unchanged
  return char;
}

/**
 * Encode plaintext using the Caesar Cipher.
 * @param {string} text - The plaintext to encode.
 * @param {number} shift - The shift amount (0-25 recommended but any integer works).
 * @returns {string} Encoded ciphertext.
 */
export function encode(text, shift = 3) {
  if (!text || typeof text !== 'string') return '';
  return text.split('').map((char) => shiftChar(char, shift)).join('');
}

/**
 * Decode ciphertext using the Caesar Cipher.
 * @param {string} text - The ciphertext to decode.
 * @param {number} shift - The shift amount used during encoding.
 * @returns {string} Decoded plaintext.
 */
export function decode(text, shift = 3) {
  if (!text || typeof text !== 'string') return '';
  return encode(text, -shift);
}

/**
 * Brute-force decode a ciphertext by trying all 26 possible shifts.
 * @param {string} text - The ciphertext to brute-force.
 * @returns {Array<{shift: number, text: string}>} Array of all possible decodings.
 */
export function bruteForceDecode(text) {
  if (!text || typeof text !== 'string') return [];
  const results = [];
  for (let shift = 1; shift <= 25; shift++) {
    results.push({
      shift,
      text: decode(text, shift),
      letter: String.fromCharCode(65 + shift),
    });
  }
  return results;
}

/**
 * Generate a shift map for visual display.
 * @param {number} shift - The shift amount.
 * @returns {Array<{original: string, shifted: string}>} Array of character mappings.
 */
export function generateShiftMap(shift = 3) {
  const map = [];
  for (let i = UPPERCASE_START; i <= UPPERCASE_END; i++) {
    const original = String.fromCharCode(i);
    const shifted = shiftChar(original, shift);
    map.push({ original, shifted });
  }
  return map;
}

/**
 * Validate that the shift amount is a valid integer.
 * @param {number} shift - Shift amount to validate.
 * @returns {{valid: boolean, message?: string}} Validation result.
 */
export function validateShift(shift) {
  if (shift === undefined || shift === null) {
    return { valid: false, message: 'Shift amount is required' };
  }
  if (!Number.isInteger(shift)) {
    return { valid: false, message: 'Shift amount must be an integer' };
  }
  return { valid: true };
}
