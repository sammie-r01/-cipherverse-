import { encode, decode, bruteForceDecode } from '../utils/caesarCipher.js';
import HistoryModel from '../models/History.js';
import { ApiError } from '../middleware/errorHandler.js';

/**
 * Validate the request body for cipher operations.
 */
function validateCipherRequest({ text, shift }) {
  const errors = [];

  if (text === undefined || text === null) {
    errors.push('Text is required');
  } else if (typeof text !== 'string') {
    errors.push('Text must be a string');
  } else if (text.length > 10000) {
    errors.push('Text cannot exceed 10,000 characters');
  }

  if (shift === undefined || shift === null) {
    errors.push('Shift is required');
  } else if (!Number.isInteger(Number(shift))) {
    errors.push('Shift must be an integer');
  } else {
    const shiftNum = Number(shift);
    if (shiftNum < 1 || shiftNum > 25) {
      errors.push('Shift must be between 1 and 25');
    }
  }

  return errors;
}

/**
 * Save an operation to the database with graceful fallback.
 */
async function saveOperation(type, input, output, shift, req) {
  try {
    await HistoryModel.create({
      type,
      input,
      output,
      shift,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent') || '',
    });
  } catch (dbError) {
    console.warn(`Failed to save ${type} to database:`, dbError.message);
  }
}

/**
 * POST /api/cipher/encode
 * Encode text using the Caesar Cipher.
 */
export async function encodeText(req, res, next) {
  try {
    const { text, shift = 3 } = req.body;

    const errors = validateCipherRequest({ text, shift });
    if (errors.length > 0) {
      throw new ApiError(400, 'Validation failed', errors);
    }

    const shiftNum = Number(shift);
    const result = encode(text, shiftNum);

    // Non-blocking save (fire and forget)
    saveOperation('encode', text, result, shiftNum, req);

    res.json({
      success: true,
      data: {
        input: text,
        output: result,
        shift: shiftNum,
        type: 'encode',
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/cipher/decode
 * Decode text using the Caesar Cipher.
 */
export async function decodeText(req, res, next) {
  try {
    const { text, shift = 3 } = req.body;

    const errors = validateCipherRequest({ text, shift });
    if (errors.length > 0) {
      throw new ApiError(400, 'Validation failed', errors);
    }

    const shiftNum = Number(shift);
    const result = decode(text, shiftNum);

    // Non-blocking save (fire and forget)
    saveOperation('decode', text, result, shiftNum, req);

    res.json({
      success: true,
      data: {
        input: text,
        output: result,
        shift: shiftNum,
        type: 'decode',
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/cipher/brute-force
 * Try all 25 possible shifts to decode text.
 */
export async function bruteForce(req, res, next) {
  try {
    const { text } = req.body;

    if (!text || typeof text !== 'string') {
      throw new ApiError(400, 'Text is required and must be a string');
    }
    if (text.length > 10000) {
      throw new ApiError(400, 'Text cannot exceed 10,000 characters');
    }

    const results = bruteForceDecode(text);

    res.json({
      success: true,
      data: {
        input: text,
        results,
        count: results.length,
      },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/cipher/history
 * Retrieve operation history with pagination.
 */
export async function getHistory(req, res, next) {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20));
    const type = req.query.type;

    const filter = {};
    if (type && ['encode', 'decode'].includes(type)) {
      filter.type = type;
    }

    let items = [];
    let total = 0;

    try {
      [items, total] = await Promise.all([
        HistoryModel.find(filter)
          .sort({ createdAt: -1 })
          .skip((page - 1) * limit)
          .limit(limit),
        HistoryModel.countDocuments(filter),
      ]);
    } catch (dbError) {
      console.warn('Failed to fetch history from database:', dbError.message);
      // Return empty results when DB is unavailable
    }

    res.json({
      success: true,
      data: {
        items,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit) || 0,
          hasNext: page * limit < total,
          hasPrev: page > 1,
        },
      },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/cipher/history/:id
 * Delete a specific history entry.
 */
export async function deleteHistory(req, res, next) {
  try {
    const { id } = req.params;

    if (!id || typeof id !== 'string') {
      throw new ApiError(400, 'History ID is required');
    }

    let deleted = null;
    try {
      deleted = await HistoryModel.findByIdAndDelete(id);
    } catch (dbError) {
      console.warn('Failed to delete history entry:', dbError.message);
      throw new ApiError(503, 'Database unavailable');
    }

    if (!deleted) {
      throw new ApiError(404, 'History entry not found');
    }

    res.json({
      success: true,
      message: 'History entry deleted successfully',
    });
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/cipher/history
 * Clear all history entries.
 */
export async function clearHistory(req, res, next) {
  try {
    let result = { deletedCount: 0 };

    try {
      result = await HistoryModel.deleteMany({});
    } catch (dbError) {
      console.warn('Failed to clear history:', dbError.message);
      // Return zero count when DB is unavailable
    }

    res.json({
      success: true,
      message: 'History cleared successfully',
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    next(error);
  }
}
