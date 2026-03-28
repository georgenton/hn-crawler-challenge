import { describe, it, expect, beforeAll } from 'vitest';
import { initDb, getDb } from '../../src/infrastructure/persistence/db';
import { UsageLogRepository } from '../../src/infrastructure/persistence/UsageLogRepository';

describe('UsageLogRepository', () => {
  const repo = new UsageLogRepository();

  beforeAll(async () => {
    await initDb();
  });

  it('saves a usage log', async () => {
    await repo.save({
      requestId: 'test-id',
      requestedAt: new Date().toISOString(),
      filterType: 'more-than-5-words',
      resultCount: 10,
      durationMs: 50,
      sourceUrl: 'https://news.ycombinator.com/',
      status: 'success',
    });

    const db = getDb();
    const rows = await db.all('SELECT * FROM usage_logs');

    expect(rows.length).toBeGreaterThan(0);
  });
});