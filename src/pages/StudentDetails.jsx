import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getStudentById } from "../services/studentService";
import Loader from "../components/Loader";

export default function StudentDetails() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    getStudentById(id)
      .then(setStudent)
      .catch(() => setError("Student not found"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <div className="error-message">{error}</div>;
  if (!student) return null;

  return (
    <div>
      <h2 style={{ marginBottom: "16px" }}>Student Details</h2>
      <div className="details-box">
        <p>
          <strong>Name:</strong> {student.name}
        </p>
        <p>
          <strong>Email:</strong> {student.email}
        </p>
        <p>
          <strong>Phone:</strong> {student.phone}
        </p>
        <p>
          <strong>Age:</strong> {student.age}
        </p>
        <p>
          <strong>Department:</strong> {student.department}
        </p>
        <p>
          <strong>Year:</strong> {student.year}
        </p>
        <p>
          <strong>GPA:</strong> {student.gpa}
        </p>
        <p>
          <strong>Status:</strong> {student.status}
        </p>

        <Link to={`/students/edit/${student.id}`} className="btn btn-primary">
          Edit
        </Link>{" "}
        <Link to="/students" className="btn btn-secondary">
          Back to list
        </Link>
      </div>
    </div>
  );
}
