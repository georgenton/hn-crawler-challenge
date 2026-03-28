import { describe, expect, it } from 'vitest';
import { EntryFilterService } from '../../src/domain/services/EntryFilterService';
import { WordCounter } from '../../src/domain/services/WordCounter';
import { Entry } from '../../src/domain/models/Entry';

describe('EntryFilterService', () => {
  const wordCounter = new WordCounter();
  const service = new EntryFilterService(wordCounter);

  const entries: Entry[] = [
    {
      rank: 1,
      title: 'A very interesting article about databases',
      points: 120,
      commentsCount: 10,
    },
    {
      rank: 2,
      title: 'Short title',
      points: 200,
      commentsCount: 5,
    },
    {
      rank: 3,
      title: 'Another very detailed post about distributed systems',
      points: 150,
      commentsCount: 50,
    },
    {
      rank: 4,
      title: 'Tiny news',
      points: 180,
      commentsCount: 8,
    },
    {
      rank: 5,
      title: 'This is - a self-explained example',
      points: 90,
      commentsCount: 40,
    },
  ];

  it('filters entries with more than 5 words and sorts by comments descending', () => {
    const result = service.filter(entries, 'more-than-5-words');

    expect(result).toHaveLength(2);
    expect(result.map((entry) => entry.rank)).toEqual([3, 1]);
  });

  it('filters entries with 5 or fewer words and sorts by points descending', () => {
    const result = service.filter(entries, 'less-or-equal-5-words');

    expect(result).toHaveLength(3);
    expect(result.map((entry) => entry.rank)).toEqual([2, 4, 5]);
  });

  it('breaks ties using rank ascending for more-than-5-words filter', () => {
    const tiedEntries: Entry[] = [
      {
        rank: 10,
        title: 'This title contains more than five words',
        points: 50,
        commentsCount: 30,
      },
      {
        rank: 7,
        title: 'Another title with more than five words',
        points: 60,
        commentsCount: 30,
      },
    ];

    const result = service.filter(tiedEntries, 'more-than-5-words');

    expect(result.map((entry) => entry.rank)).toEqual([7, 10]);
  });

  it('breaks ties using rank ascending for less-or-equal-5-words filter', () => {
    const tiedEntries: Entry[] = [
      {
        rank: 8,
        title: 'Small title',
        points: 99,
        commentsCount: 3,
      },
      {
        rank: 6,
        title: 'Brief news',
        points: 99,
        commentsCount: 7,
      },
    ];

    const result = service.filter(tiedEntries, 'less-or-equal-5-words');

    expect(result.map((entry) => entry.rank)).toEqual([6, 8]);
  });
});