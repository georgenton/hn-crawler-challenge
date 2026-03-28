import { HnHttpClient } from '../../infrastructure/http/HnHttpClient';
import { HnScraper } from '../../infrastructure/scraping/HnScraper';
import { Entry } from '../../domain/models/Entry';

export class GetEntriesUseCase {
  constructor(
    private readonly httpClient: HnHttpClient,
    private readonly scraper: HnScraper
  ) {}

  async execute(): Promise<Entry[]> {
    const html = await this.httpClient.fetchHtml();
    return this.scraper.parse(html);
  }
}