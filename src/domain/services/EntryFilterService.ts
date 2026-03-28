 import { Entry } from '../models/Entry';
import { FilterType } from '../types/FilterType';
import { WordCounter } from './WordCounter';

export class EntryFilterService {
  constructor(private readonly wordCounter: WordCounter) {}

  filter(entries: Entry[], filterType: FilterType): Entry[] {
    switch (filterType) {
      case 'more-than-5-words':
        return entries
          .filter((entry) => this.wordCounter.countWords(entry.title) > 5)
          .sort((a, b) => {
            if (b.commentsCount !== a.commentsCount) {
              return b.commentsCount - a.commentsCount;
            }

            return a.rank - b.rank;
          });

      case 'less-or-equal-5-words':
        return entries
          .filter((entry) => this.wordCounter.countWords(entry.title) <= 5)
          .sort((a, b) => {
            if (b.points !== a.points) {
              return b.points - a.points;
            }

            return a.rank - b.rank;
          });
    }
  }
}