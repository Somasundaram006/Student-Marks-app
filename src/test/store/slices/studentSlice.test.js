import { describe, it, expect, beforeEach, vi } from 'vitest';
import studentReducer, { fetchStudentData } from '../../../store/slices/studentSlice';
import { mockStudents, mockMarks, mockMergedData } from '../../__mocks__/apiMocks';

// Mock the API functions
vi.mock('../../../api/studentApi', () => ({
  fetchStudents: vi.fn(() => Promise.resolve(mockStudents)),
}));

vi.mock('../../../api/marksApi', () => ({
  fetchMarks: vi.fn(() => Promise.resolve(mockMarks)),
}));

describe('studentSlice', () => {
  const initialState = {
    data: [],
    loading: false,
    error: null,
  };

  it('should return the initial state', () => {
    expect(studentReducer(undefined, { type: undefined })).toEqual(initialState);
  });

  describe('fetchStudentData', () => {
    it('should handle fetchStudentData.pending', () => {
      const action = { type: fetchStudentData.pending.type };
      const result = studentReducer(initialState, action);
      expect(result.loading).toBe(true);
    });

    it('should handle fetchStudentData.fulfilled', () => {
      const action = {
        type: fetchStudentData.fulfilled.type,
        payload: mockMergedData,
      };
      const result = studentReducer({ ...initialState, loading: true }, action);
      expect(result.loading).toBe(false);
      expect(result.data).toEqual(mockMergedData);
      expect(result.error).toBe(null);
    });

    it('should handle fetchStudentData.rejected', () => {
      const errorMessage = 'Failed to fetch data';
      const action = {
        type: fetchStudentData.rejected.type,
        error: { message: errorMessage },
      };
      const result = studentReducer({ ...initialState, loading: true }, action);
      expect(result.loading).toBe(false);
      expect(result.error).toBe(errorMessage);
    });
  });
});
