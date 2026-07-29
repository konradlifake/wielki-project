export function filterStudents(students, { search, department, status, year }) {
  return students.filter((student) => {
    const matchesSearch =
      !search ||
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment = !department || student.department === department;
    const matchesStatus = !status || student.status === status;
    const matchesYear = !year || String(student.year) === String(year);

    return matchesSearch && matchesDepartment && matchesStatus && matchesYear;
  });
}

export function sortStudents(students, sortBy, sortDirection) {
  if (!sortBy) return students;

  const sorted = [...students].sort((a, b) => {
    if (typeof a[sortBy] === "string") {
      return a[sortBy].localeCompare(b[sortBy]);
    }
    return a[sortBy] - b[sortBy];
  });

  return sortDirection === "desc" ? sorted.reverse() : sorted;
}
