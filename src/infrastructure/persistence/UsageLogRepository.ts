import { getDb } from './db';
import { UsageLog } from '../../domain/models/UsageLog';

export class UsageLogRepository {
  async save(log: UsageLog): Promise<void> {
    const db = getDb();

    await db.run(
      `
      INSERT INTO usage_logs (
        request_id,
        requested_at,
        filter_type,
        result_count,
        duration_ms,
        source_url,
        status
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `,
      [
        log.requestId,
        log.requestedAt,
        log.filterType,
        log.resultCount,
        log.durationMs,
        log.sourceUrl,
        log.status,
      ]
    );
  }
}