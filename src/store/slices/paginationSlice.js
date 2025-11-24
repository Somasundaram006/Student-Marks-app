import { createSlice } from "@reduxjs/toolkit";

const paginationSlice = createSlice({
  name: "pagination",
  initialState: { currentPage: 1, itemsPerPage: 3 },
  reducers: {
    nextPage: state => {
      if (state.currentPage < 10) state.currentPage += 1;
    },
    prevPage: state => {
      if (state.currentPage > 1) state.currentPage -= 1;
    }
  }
});

export const { nextPage, prevPage } = paginationSlice.actions;
export default paginationSlice.reducer;