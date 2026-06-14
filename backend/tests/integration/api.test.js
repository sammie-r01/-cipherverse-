import { describe, it, expect, jest } from '@jest/globals';
import supertest from 'supertest';
import app from '../../server.js';

const request = supertest(app);

// Increase timeout for all tests
jest.setTimeout(30000);

describe('CipherVerse API Integration Tests', () => {
  describe('GET /api/health', () => {
    it('should return health status', async () => {
      const res = await request.get('/api/health');
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toContain('CipherVerse API');
      expect(res.body).toHaveProperty('timestamp');
      expect(res.body).toHaveProperty('environment');
    });
  });

  describe('POST /api/cipher/encode', () => {
    it('should encode text with default shift', async () => {
      const res = await request.post('/api/cipher/encode').send({ text: 'HELLO' });
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.output).toBe('KHOOR');
      expect(res.body.data.shift).toBe(3);
    });

    it('should encode text with custom shift', async () => {
      const res = await request.post('/api/cipher/encode').send({ text: 'HELLO', shift: 5 });
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.output).toBe('MJQQT');
      expect(res.body.data.shift).toBe(5);
    });

    it('should preserve spaces and punctuation', async () => {
      const res = await request.post('/api/cipher/encode').send({ text: 'HELLO WORLD!', shift: 3 });
      expect(res.status).toBe(200);
      expect(res.body.data.output).toBe('KHOOR ZRUOG!');
    });

    it('should return 400 for missing text', async () => {
      const res = await request.post('/api/cipher/encode').send({ shift: 3 });
      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should return 400 for invalid shift', async () => {
      const res = await request.post('/api/cipher/encode').send({ text: 'HELLO', shift: 0 });
      expect(res.status).toBe(400);
    });

    it('should return 400 for shift > 25', async () => {
      const res = await request.post('/api/cipher/encode').send({ text: 'HELLO', shift: 26 });
      expect(res.status).toBe(400);
    });
  });

  describe('POST /api/cipher/decode', () => {
    it('should decode text with correct shift', async () => {
      const res = await request.post('/api/cipher/decode').send({ text: 'KHOOR', shift: 3 });
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.output).toBe('HELLO');
    });

    it('should decode with custom shift', async () => {
      const res = await request.post('/api/cipher/decode').send({ text: 'MJQQT', shift: 5 });
      expect(res.status).toBe(200);
      expect(res.body.data.output).toBe('HELLO');
    });

    it('should return 400 for missing text', async () => {
      const res = await request.post('/api/cipher/decode').send({ shift: 3 });
      expect(res.status).toBe(400);
    });
  });

  describe('POST /api/cipher/brute-force', () => {
    it('should return all 25 shifts', async () => {
      const res = await request.post('/api/cipher/brute-force').send({ text: 'KHOOR' });
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.results).toHaveLength(25);
      expect(res.body.data.results[2].text).toBe('HELLO');
    });

    it('should return 400 for missing text', async () => {
      const res = await request.post('/api/cipher/brute-force').send({});
      expect(res.status).toBe(400);
    });
  });

  describe('GET /api/cipher/history', () => {
    it('should return history with pagination', async () => {
      const res = await request.get('/api/cipher/history');
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('items');
      expect(res.body.data).toHaveProperty('pagination');
      expect(res.body.data.pagination).toHaveProperty('page');
      expect(res.body.data.pagination).toHaveProperty('limit');
      expect(res.body.data.pagination).toHaveProperty('total');
    });
  });

  describe('404 handling', () => {
    it('should return 404 for unknown routes', async () => {
      const res = await request.get('/api/nonexistent');
      expect(res.status).toBe(404);
    });
  });
});
