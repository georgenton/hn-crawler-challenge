import { describe, expect, it } from 'vitest';
import { readFileSync } from 'fs';
import { HnScraper } from '../../src/infrastructure/scraping/HnScraper';

describe('HnScraper', () => {
  const html = readFileSync('tests/fixtures/hn.html', 'utf-8');
  const scraper = new HnScraper();

  it('parses the first 30 entries', () => {
    const entries = scraper.parse(html);

    expect(entries.length).toBe(30);
  });

  it('extracts required fields', () => {
    const entries = scraper.parse(html);

    const first = entries[0];

    expect(first).toHaveProperty('rank');
    expect(first).toHaveProperty('title');
    expect(first).toHaveProperty('points');
    expect(first).toHaveProperty('commentsCount');
  });

  it('handles missing points or comments gracefully', () => {
    const entries = scraper.parse(html);

    entries.forEach((entry) => {
      expect(entry.points).toBeGreaterThanOrEqual(0);
      expect(entry.commentsCount).toBeGreaterThanOrEqual(0);
    });
  });
});