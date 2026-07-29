import { useCallback, useMemo, useState } from "react";
import useStudents from "../hooks/useStudents";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import StudentTable from "../components/StudentTable";
import Modal from "../components/Modal";
import { filterStudents, sortStudents } from "../utils/helpers";

export default function Students() {
  const { students, loading, error, favorites, toggleFavorite, removeStudent } = useStudents();

  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ department: "", status: "", year: "" });
  const [sortBy, setSortBy] = useState("");
  const [sortDirection, setSortDirection] = useState("asc");
  const [studentToDelete, setStudentToDelete] = useState(null);

  // useMemo avoids recomputing filter/sort on every unrelated re-render
  const visibleStudents = useMemo(() => {
    const filtered = filterStudents(students, { search, ...filters });
    return sortStudents(filtered, sortBy, sortDirection);
  }, [students, search, filters, sortBy, sortDirection]);

  // useCallback keeps stable handler references passed down to the table
  const handleSort = useCallback(
    (field) => {
      if (sortBy === field) {
        setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
      } else {
        setSortBy(field);
        setSortDirection("asc");
      }
    },
    [sortBy]
  );

  const handleDeleteClick = useCallback((student) => {
    setStudentToDelete(student);
  }, []);

  const confirmDelete = useCallback(async () => {
    if (studentToDelete) {
      await removeStudent(studentToDelete.id);
      setStudentToDelete(null);
    }
  }, [studentToDelete, removeStudent]);

  if (loading) return <Loader />;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div>
      <h2 style={{ marginBottom: "16px" }}>Students</h2>

      <div className="toolbar">
        <SearchBar value={search} onChange={setSearch} />
        <FilterBar filters={filters} onChange={setFilters} />
      </div>

      {visibleStudents.length === 0 ? (
        <EmptyState message="No students match your search" />
      ) : (
        <StudentTable
          students={visibleStudents}
          favorites={favorites}
          onSort={handleSort}
          sortBy={sortBy}
          sortDirection={sortDirection}
          onToggleFavorite={toggleFavorite}
          onDeleteClick={handleDeleteClick}
        />
      )}

      {studentToDelete && (
        <Modal
          title="Delete Student"
          message={`Are you sure you want to delete ${studentToDelete.name}?`}
          onConfirm={confirmDelete}
          onCancel={() => setStudentToDelete(null)}
        />
      )}
    </div>
  );
}
