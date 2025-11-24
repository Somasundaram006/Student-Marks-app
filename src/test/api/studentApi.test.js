import { describe, it, expect, vi } from 'vitest';
import { fetchStudents } from '../../api/studentApi';

// Mock the API if needed, but since it's a simple function, we can test directly
describe('fetchStudents', () => {
  it('should return an array of students', async () => {
    const students = await fetchStudents();
    expect(Array.isArray(students)).toBe(true);
    expect(students.length).toBeGreaterThan(0);
    expect(students[0]).toHaveProperty('id');
    expect(students[0]).toHaveProperty('name');
  });

  it('should return students with correct structure', async () => {
    const students = await fetchStudents();
    students.forEach(student => {
      expect(student).toHaveProperty('id');
      expect(typeof student.id).toBe('number');
      expect(student).toHaveProperty('name');
      expect(typeof student.name).toBe('string');
    });
  });
});
