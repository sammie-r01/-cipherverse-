import { describe, it, expect } from 'vitest';
import { encode, decode, shiftChar, bruteForceDecode, generateShiftMap, validateShift } from '../../src/utils/caesarCipher.js';

describe('Caesar Cipher Utilities', () => {
  describe('shiftChar()', () => {
    it('should shift uppercase letters forward', () => {
      expect(shiftChar('A', 3)).toBe('D');
      expect(shiftChar('Z', 1)).toBe('A');
      expect(shiftChar('X', 5)).toBe('C');
    });

    it('should shift uppercase letters backward', () => {
      expect(shiftChar('D', -3)).toBe('A');
      expect(shiftChar('A', -1)).toBe('Z');
    });

    it('should shift lowercase letters', () => {
      expect(shiftChar('a', 3)).toBe('d');
      expect(shiftChar('z', 1)).toBe('a');
    });

    it('should shift digits', () => {
      expect(shiftChar('0', 1)).toBe('1');
      expect(shiftChar('9', 1)).toBe('0');
    });

    it('should pass through non-alphanumeric characters unchanged', () => {
      expect(shiftChar(' ', 3)).toBe(' ');
      expect(shiftChar('!', 5)).toBe('!');
      expect(shiftChar('.', 10)).toBe('.');
    });

    it('should handle shift of 0', () => {
      expect(shiftChar('A', 0)).toBe('A');
      expect(shiftChar('Z', 0)).toBe('Z');
    });

    it('should handle large shift values', () => {
      expect(shiftChar('A', 26)).toBe('A');
      expect(shiftChar('A', 52)).toBe('A');
      expect(shiftChar('A', 27)).toBe('B');
    });
  });

  describe('encode()', () => {
    it('should encode a simple string', () => {
      expect(encode('ABC', 3)).toBe('DEF');
    });

    it('should encode with shift 3 (classic Caesar)', () => {
      expect(encode('HELLO', 3)).toBe('KHOOR');
    });

    it('should handle wrapping from Z to A', () => {
      expect(encode('XYZ', 3)).toBe('ABC');
    });

    it('should preserve spaces and punctuation', () => {
      expect(encode('HELLO WORLD!', 3)).toBe('KHOOR ZRUOG!');
    });

    it('should encode lowercase letters', () => {
      expect(encode('hello', 3)).toBe('khoor');
    });

    it('should return empty string for empty input', () => {
      expect(encode('', 3)).toBe('');
    });

    it('should handle non-string input', () => {
      expect(encode(null, 3)).toBe('');
      expect(encode(undefined, 3)).toBe('');
      expect(encode(123, 3)).toBe('');
    });

    it('should encode with shift 25', () => {
      expect(encode('B', 25)).toBe('A');
    });
  });

  describe('decode()', () => {
    it('should decode a simple string', () => {
      expect(decode('DEF', 3)).toBe('ABC');
    });

    it('should decode the classic Caesar cipher', () => {
      expect(decode('KHOOR', 3)).toBe('HELLO');
    });

    it('should handle wrapping from A to Z', () => {
      expect(decode('ABC', 3)).toBe('XYZ');
    });

    it('should preserve spaces and punctuation', () => {
      expect(decode('KHOOR ZRUOG!', 3)).toBe('HELLO WORLD!');
    });

    it('should decode with shift 25', () => {
      expect(decode('A', 25)).toBe('B');
    });

    it('should round-trip encode then decode', () => {
      const original = 'THE QUICK BROWN FOX';
      const encoded = encode(original, 7);
      const decoded = decode(encoded, 7);
      expect(decoded).toBe(original);
    });
  });

  describe('bruteForceDecode()', () => {
    it('should return 25 results for valid input', () => {
      const results = bruteForceDecode('KHOOR');
      expect(results).toHaveLength(25);
    });

    it('should include the correct decoded text for each shift', () => {
      const results = bruteForceDecode('KHOOR');
      const shift3 = results.find((r) => r.shift === 3);
      expect(shift3).toBeDefined();
      expect(shift3.text).toBe('HELLO');
    });

    it('should return empty array for empty input', () => {
      expect(bruteForceDecode('')).toEqual([]);
    });

    it('should return empty array for non-string input', () => {
      expect(bruteForceDecode(null)).toEqual([]);
    });
  });

  describe('generateShiftMap()', () => {
    it('should return 26 entries for shift 3', () => {
      const map = generateShiftMap(3);
      expect(map).toHaveLength(26);
    });

    it('should map A to D for shift 3', () => {
      const map = generateShiftMap(3);
      const aEntry = map.find((m) => m.original === 'A');
      expect(aEntry).toBeDefined();
      expect(aEntry.shifted).toBe('D');
    });

    it('should wrap Z to C for shift 3', () => {
      const map = generateShiftMap(3);
      const zEntry = map.find((m) => m.original === 'Z');
      expect(zEntry).toBeDefined();
      expect(zEntry.shifted).toBe('C');
    });
  });

  describe('validateShift()', () => {
    it('should accept valid shift values', () => {
      expect(validateShift(3).valid).toBe(true);
      expect(validateShift(25).valid).toBe(true);
      expect(validateShift(1).valid).toBe(true);
    });

    it('should reject null/undefined', () => {
      expect(validateShift(null).valid).toBe(false);
      expect(validateShift(undefined).valid).toBe(false);
    });

    it('should reject non-integer values', () => {
      expect(validateShift(3.5).valid).toBe(false);
    });
  });
});
