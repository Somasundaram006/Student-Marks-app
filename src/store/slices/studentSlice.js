import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchStudents } from "../../api/studentApi";
import { fetchMarks } from "../../api/marksApi";

export const fetchStudentData = createAsyncThunk(
  "students/fetchStudentData",
  async () => {
    const [students, marks] = await Promise.all([fetchStudents(), fetchMarks()]);
    // merge both by id
    return students.map(student => ({
      ...student,
      ...marks.find(m => m.id === student.id)
    }));
  }
);

const studentSlice = createSlice({
  name: "students",
  initialState: { data: [], loading: false, error: null },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchStudentData.pending, state => {
        state.loading = true;
      })
      .addCase(fetchStudentData.fulfilled, (state, action) => {
        console.log('action.payload', action.payload);
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchStudentData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export default studentSlice.reducer;
