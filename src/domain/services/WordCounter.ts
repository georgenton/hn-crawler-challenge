export class WordCounter {
  countWords(text: string): number {
    return text
      .trim()
      .split(/\s+/)
      .filter((token) => token.length > 0)
      .filter((token) => /[A-Za-z0-9]/.test(token)).length;
  }
}