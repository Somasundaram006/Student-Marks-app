import { describe, it, expect } from 'vitest';
import { fetchMarks } from '../../api/marksApi';

describe('fetchMarks', () => {
  it('should return an array of marks', async () => {
    const marks = await fetchMarks();
    expect(Array.isArray(marks)).toBe(true);
    expect(marks.length).toBeGreaterThan(0);
    expect(marks[0]).toHaveProperty('id');
    expect(marks[0]).toHaveProperty('mark1');
    expect(marks[0]).toHaveProperty('mark2');
    expect(marks[0]).toHaveProperty('mark3');
  });

  it('should return marks with correct structure', async () => {
    const marks = await fetchMarks();
    marks.forEach(mark => {
      expect(mark).toHaveProperty('id');
      expect(typeof mark.id).toBe('number');
      expect(mark).toHaveProperty('mark1');
      expect(typeof mark.mark1).toBe('number');
      expect(mark).toHaveProperty('mark2');
      expect(typeof mark.mark2).toBe('number');
      expect(mark).toHaveProperty('mark3');
      expect(typeof mark.mark3).toBe('number');
    });
  });
});
