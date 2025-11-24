import React from "react";

export default function StudentItem({ student }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "5px" }}>
      <h4>{student.name}</h4>
      <p>Mark 1: {student.mark1}</p>
      <p>Mark 2: {student.mark2}</p>
      <p>Mark 3: {student.mark3}</p>
    </div>
  );
}
