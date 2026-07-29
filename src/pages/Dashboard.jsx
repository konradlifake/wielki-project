import { useMemo } from "react";
import useStudents from "../hooks/useStudents";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import StudentCard from "../components/StudentCard";

export default function Dashboard() {
  const { students, loading, error } = useStudents();

  const stats = useMemo(() => {
    const total = students.length;
    const active = students.filter((s) => s.status === "Active").length;
    const inactive = total - active;
    const departments = new Set(students.map((s) => s.department)).size;
    return { total, active, inactive, departments };
  }, [students]);

  const recentStudents = useMemo(() => {
    return [...students].sort((a, b) => b.id - a.id).slice(0, 4);
  }, [students]);

  if (loading) return <Loader />;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div>
      <h2 style={{ marginBottom: "16px" }}>Dashboard</h2>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Students</h3>
          <p>{stats.total}</p>
        </div>
        <div className="card">
          <h3>Active Students</h3>
          <p>{stats.active}</p>
        </div>
        <div className="card">
          <h3>Inactive Students</h3>
          <p>{stats.inactive}</p>
        </div>
        <div className="card">
          <h3>Total Departments</h3>
          <p>{stats.departments}</p>
        </div>
      </div>

      <h3 style={{ marginBottom: "10px" }}>Recent Students</h3>
      {recentStudents.length === 0 ? (
        <EmptyState message="No students yet" />
      ) : (
        <div className="dashboard-cards">
          {recentStudents.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      )}
    </div>
  );
}
