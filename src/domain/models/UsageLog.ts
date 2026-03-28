import { FilterType } from '../types/FilterType';

export interface UsageLog {
  requestId: string;
  requestedAt: string;
  filterType: FilterType;
  resultCount: number;
  durationMs: number;
  sourceUrl: string;
  status: 'success' | 'error';
}