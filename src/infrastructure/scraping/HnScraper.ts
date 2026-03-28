import * as cheerio from 'cheerio';
import { Entry } from '../../domain/models/Entry';

export class HnScraper {
  parse(html: string): Entry[] {
    const $ = cheerio.load(html);

    const entries: Entry[] = [];

    const rows = $('tr.athing');

    rows.each((index, element) => {
      if (entries.length >= 30) return false;

      const rankText = $(element).find('.rank').text();
      const title = $(element).find('.titleline a').text();

      const rank = parseInt(rankText.replace('.', ''), 10);

      const subtextRow = $(element).next();
      const subtext = subtextRow.find('.subtext');

      const pointsText = subtext.find('.score').text();
      const commentsText = subtext.find('a').last().text();

      const points = this.parsePoints(pointsText);
      const commentsCount = this.parseComments(commentsText);

      entries.push({
        rank,
        title,
        points,
        commentsCount,
      });
    });

    return entries;
  }

  private parsePoints(text: string): number {
    if (!text) return 0;

    const match = text.match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  }

  private parseComments(text: string): number {
    if (!text || text.includes('discuss')) return 0;

    const match = text.match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  }
}