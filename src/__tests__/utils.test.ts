import { describe, expect, it } from 'vitest';
import { formatDate } from '@/lib/utils';

describe('formatDate', () => {
  it('formats ISO string for en locale', () => {
    expect(formatDate('2024-02-18', 'en')).toBe('Feb 18, 2024');
  });

  it('formats ISO string for vi locale', () => {
    expect(formatDate('2024-02-18', 'vi')).toMatch(/2024/);
  });
});
