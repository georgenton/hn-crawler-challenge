import { HnHttpClient } from '../../infrastructure/http/HnHttpClient';
import { HnScraper } from '../../infrastructure/scraping/HnScraper';
import { EntryFilterService } from '../../domain/services/EntryFilterService';
import { UsageLogRepository } from '../../infrastructure/persistence/UsageLogRepository';
import { FilterType } from '../../domain/types/FilterType';
import { Entry } from '../../domain/models/Entry';
import { randomUUID } from 'crypto';

export class FilterEntriesUseCase {
  constructor(
    private readonly httpClient: HnHttpClient,
    private readonly scraper: HnScraper,
    private readonly filterService: EntryFilterService,
    private readonly usageLogRepository: UsageLogRepository
  ) {}

  async execute(filterType: FilterType): Promise<Entry[]> {
    const start = Date.now();
    const requestId = randomUUID();

    try {
      const html = await this.httpClient.fetchHtml();
      const entries = this.scraper.parse(html);

      const filtered = this.filterService.filter(entries, filterType);

      const duration = Date.now() - start;

      await this.usageLogRepository.save({
        requestId,
        requestedAt: new Date().toISOString(),
        filterType,
        resultCount: filtered.length,
        durationMs: duration,
        sourceUrl: 'https://news.ycombinator.com/',
        status: 'success',
      });

      return filtered;
    } catch (error) {
      const duration = Date.now() - start;

      await this.usageLogRepository.save({
        requestId,
        requestedAt: new Date().toISOString(),
        filterType,
        resultCount: 0,
        durationMs: duration,
        sourceUrl: 'https://news.ycombinator.com/',
        status: 'error',
      });

      throw error;
    }
  }
}