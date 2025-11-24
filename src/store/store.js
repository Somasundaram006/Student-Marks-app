import { configureStore } from "@reduxjs/toolkit";
import studentReducer from './slices/studentSlice';
import paginationReducer from './slices/paginationSlice';

const store = configureStore({
  reducer: {
    pagination: paginationReducer,
    students: studentReducer
  }
})

export default store;

