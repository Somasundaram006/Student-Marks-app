import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { nextPage, prevPage } from "../../store/slices/paginationSlice";

export default function Pagination({ totalItems }) {
  const dispatch = useDispatch();
  const { currentPage, itemsPerPage } = useSelector(state => state.pagination);
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  
  return (
    <div style={{ marginTop: 20 }}>
      <button onClick={() => dispatch(prevPage())} disabled={currentPage === 1}>
        Previous
      </button>
      <span style={{ margin: "0 10px" }}>
        Page {currentPage} of {totalPages}
      </span>
      <button
        onClick={() => dispatch(nextPage())}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
}
