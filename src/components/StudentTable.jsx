import { Link } from "react-router-dom";

export default function StudentTable({
  students,
  favorites,
  onSort,
  sortBy,
  sortDirection,
  onToggleFavorite,
  onDeleteClick,
}) {
  function renderSortArrow(field) {
    if (sortBy !== field) return "";
    return sortDirection === "asc" ? " ▲" : " ▼";
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th></th>
            <th onClick={() => onSort("name")}>Name{renderSortArrow("name")}</th>
            <th>Email</th>
            <th>Department</th>
            <th onClick={() => onSort("age")}>Age{renderSortArrow("age")}</th>
            <th onClick={() => onSort("gpa")}>GPA{renderSortArrow("gpa")}</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <button
                  className="favorite-btn"
                  onClick={() => onToggleFavorite(student.id)}
                  title="Toggle favorite"
                >
                  {favorites.includes(student.id) ? "★" : "☆"}
                </button>
              </td>
              <td>
                <Link to={`/students/${student.id}`}>{student.name}</Link>
              </td>
              <td>{student.email}</td>
              <td>{student.department}</td>
              <td>{student.age}</td>
              <td>{student.gpa}</td>
              <td>
                <span
                  className={`status-badge ${
                    student.status === "Active" ? "status-active" : "status-inactive"
                  }`}
                >
                  {student.status}
                </span>
              </td>
              <td>
                <Link to={`/students/edit/${student.id}`} className="btn btn-secondary">
                  Edit
                </Link>{" "}
                <button className="btn btn-danger" onClick={() => onDeleteClick(student)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
