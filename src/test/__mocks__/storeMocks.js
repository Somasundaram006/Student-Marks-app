// Mock Redux store for testing
import { configureStore } from '@reduxjs/toolkit';
import studentReducer from '../../store/slices/studentSlice';
import paginationReducer from '../../store/slices/paginationSlice';

export const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      students: studentReducer,
      pagination: paginationReducer,
    },
    preloadedState: initialState,
  });
};

export const mockInitialState = {
  students: {
    data: [],
    loading: false,
    error: null,
  },
  pagination: {
    currentPage: 1,
    itemsPerPage: 3,
  },
};
