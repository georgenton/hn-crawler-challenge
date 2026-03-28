import axios from 'axios';

export class HnHttpClient {
  private readonly url = 'https://news.ycombinator.com/';

  async fetchHtml(): Promise<string> {
    const response = await axios.get(this.url);
    return response.data;
  }
}