import { memo } from "react";
import { Link } from "react-router-dom";

function StudentCard({ student }) {
  return (
    <div className="card">
      <h3>{student.name}</h3>
      <p style={{ fontSize: "14px" }}>{student.department}</p>
      <p style={{ fontSize: "13px", color: "#666" }}>GPA: {student.gpa}</p>
      <Link to={`/students/${student.id}`} style={{ fontSize: "13px", color: "#2980b9" }}>
        View details
      </Link>
    </div>
  );
}

// React.memo prevents re-render when the student prop hasn't changed
export default memo(StudentCard);
