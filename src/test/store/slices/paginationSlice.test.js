import { describe, it, expect } from 'vitest';
import paginationReducer, { nextPage, prevPage } from '../../../store/slices/paginationSlice';

describe('paginationSlice', () => {
  const initialState = {
    currentPage: 1,
    itemsPerPage: 3,
  };

  it('should return the initial state', () => {
    expect(paginationReducer(undefined, { type: undefined })).toEqual(initialState);
  });

  describe('nextPage', () => {
    it('should increment currentPage when not at max page', () => {
      const result = paginationReducer(initialState, nextPage());
      expect(result.currentPage).toBe(2);
    });

    it('should not increment currentPage when at max page (10)', () => {
      const state = { ...initialState, currentPage: 10 };
      const result = paginationReducer(state, nextPage());
      expect(result.currentPage).toBe(10);
    });
  });

  describe('prevPage', () => {
    it('should decrement currentPage when not at first page', () => {
      const state = { ...initialState, currentPage: 2 };
      const result = paginationReducer(state, prevPage());
      expect(result.currentPage).toBe(1);
    });

    it('should not decrement currentPage when at first page', () => {
      const result = paginationReducer(initialState, prevPage());
      expect(result.currentPage).toBe(1);
    });
  });
});
