import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStudentData } from "../store/slices/studentSlice";
import StudentList from "../components/StudentList/StudentList";
import Pagination from "../components/StudentList/Pagination";

export default function StudentsPage() {
  const dispatch = useDispatch();
  const { data, loading } = useSelector(state => state.students);
  const { currentPage, itemsPerPage } = useSelector(state => state.pagination);

  useEffect(() => {
    dispatch(fetchStudentData());
  }, [dispatch]);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = data.slice(startIndex, startIndex + itemsPerPage);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Student Marks</h2>
      <StudentList data={paginatedData} />
      <Pagination totalItems={data.length} />
    </div>
  );
}
