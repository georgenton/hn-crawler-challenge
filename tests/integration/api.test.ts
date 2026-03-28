import { describe, it, expect, beforeAll } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/infrastructure/web/app';
import { initDb } from '../../src/infrastructure/persistence/db';

describe('API Endpoints', () => {
  let app: ReturnType<typeof createApp>;

  beforeAll(async () => {
    await initDb();
    app = createApp();
  });

  it('GET /entries should return 200 and an array', async () => {
    const res = await request(app).get('/entries');

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('GET /entries/filter with valid type should return 200', async () => {
    const res = await request(app).get(
      '/entries/filter?type=more-than-5-words'
    );

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('GET /entries/filter without type should return 400', async () => {
    const res = await request(app).get('/entries/filter');

    expect(res.status).toBe(400);
  });

  it('GET /entries/filter with invalid type should return 400', async () => {
    const res = await request(app).get(
      '/entries/filter?type=invalid'
    );

    expect(res.status).toBe(400);
  });
});