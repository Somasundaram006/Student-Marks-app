import React from "react";
import StudentItem from "./StudentItem";

export default function StudentList({ data }) {
  return (
    <div>
      {data.map(student => (
        <StudentItem key={student.id} student={student} />
      ))}
    </div>
  );
}
