import { Router } from 'express';
import {
  encodeText,
  decodeText,
  bruteForce,
  getHistory,
  deleteHistory,
  clearHistory,
} from '../controllers/cipherController.js';

const router = Router();

/**
 * @route   POST /api/cipher/encode
 * @desc    Encode text using Caesar Cipher
 * @access  Public
 * @body    { text: string, shift?: number }
 */
router.post('/encode', encodeText);

/**
 * @route   POST /api/cipher/decode
 * @desc    Decode text using Caesar Cipher
 * @access  Public
 * @body    { text: string, shift?: number }
 */
router.post('/decode', decodeText);

/**
 * @route   POST /api/cipher/brute-force
 * @desc    Brute-force decode text by trying all 25 shifts
 * @access  Public
 * @body    { text: string }
 */
router.post('/brute-force', bruteForce);

/**
 * @route   GET /api/cipher/history
 * @desc    Get paginated operation history
 * @access  Public
 * @query   { page?: number, limit?: number, type?: 'encode' | 'decode' }
 */
router.get('/history', getHistory);

/**
 * @route   DELETE /api/cipher/history
 * @desc    Clear all history
 * @access  Public
 */
router.delete('/history', clearHistory);

/**
 * @route   DELETE /api/cipher/history/:id
 * @desc    Delete a single history entry by ID
 * @access  Public
 */
router.delete('/history/:id', deleteHistory);

export default router;
