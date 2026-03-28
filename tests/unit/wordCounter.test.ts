import { describe, expect, it } from 'vitest';
import { WordCounter } from '../../src/domain/services/WordCounter';

describe('WordCounter', () => {
  const wordCounter = new WordCounter();

  it('counts simple spaced words', () => {
    expect(wordCounter.countWords('Hello world')).toBe(2);
  });

  it('ignores tokens that are only symbols', () => {
    expect(wordCounter.countWords('This is - a self-explained example')).toBe(5);
  });

  it('returns 0 when the text contains only symbols', () => {
    expect(wordCounter.countWords('---')).toBe(0);
  });

  it('handles multiple spaces correctly', () => {
    expect(wordCounter.countWords('  many   spaces   here  ')).toBe(3);
  });

  it('counts tokens with letters and symbols as words', () => {
    expect(wordCounter.countWords('Node.js vs Python')).toBe(3);
  });

  it('counts alphanumeric tokens as words', () => {
    expect(wordCounter.countWords('Top 10 AI tools')).toBe(4);
  });
});