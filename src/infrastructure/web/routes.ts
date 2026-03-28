import { Router } from 'express';
import { HnHttpClient } from '../http/HnHttpClient';
import { HnScraper } from '../scraping/HnScraper';
import { WordCounter } from '../../domain/services/WordCounter';
import { EntryFilterService } from '../../domain/services/EntryFilterService';
import { UsageLogRepository } from '../persistence/UsageLogRepository';
import { GetEntriesUseCase } from '../../application/use-cases/GetEntriesUseCase';
import { FilterEntriesUseCase } from '../../application/use-cases/FilterEntriesUseCase';
import { FilterType } from '../../domain/types/FilterType';

export function createRoutes() {
  const router = Router();

  // Dependencies
  const httpClient = new HnHttpClient();
  const scraper = new HnScraper();
  const wordCounter = new WordCounter();
  const filterService = new EntryFilterService(wordCounter);
  const usageLogRepository = new UsageLogRepository();

  // Use cases
  const getEntriesUseCase = new GetEntriesUseCase(httpClient, scraper);
  const filterEntriesUseCase = new FilterEntriesUseCase(
    httpClient,
    scraper,
    filterService,
    usageLogRepository
  );

  // Health
  router.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  // Get all entries
  router.get('/entries', async (_req, res) => {
    try {
      const entries = await getEntriesUseCase.execute();
      res.json(entries);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch entries' });
    }
  });

  // Filter entries
  router.get('/entries/filter', async (req, res) => {
    try {
      const type = req.query.type as FilterType;

      if (!type) {
        return res.status(400).json({ error: 'Missing filter type' });
      }

      if (
        type !== 'more-than-5-words' &&
        type !== 'less-or-equal-5-words'
      ) {
        return res.status(400).json({ error: 'Invalid filter type' });
      }

      const result = await filterEntriesUseCase.execute(type);

      res.json(result);
    } catch (error) {
      res.status(500).json({ error: 'Failed to filter entries' });
    }
  });

  return router;
}