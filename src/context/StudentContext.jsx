import { createContext, useCallback, useEffect, useState } from "react";
import {
  getStudents,
  addStudent as addStudentApi,
  updateStudent as updateStudentApi,
  deleteStudent as deleteStudentApi,
} from "../services/studentService";
import useLocalStorage from "../hooks/useLocalStorage";
import { FAVORITES_STORAGE_KEY } from "../utils/constants";

export const StudentContext = createContext(null);

export function StudentProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useLocalStorage(FAVORITES_STORAGE_KEY, []);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError("Could not load students. Is the API server running?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const createStudent = useCallback(async (student) => {
    const newStudent = await addStudentApi(student);
    setStudents((prev) => [...prev, newStudent]);
    return newStudent;
  }, []);

  const editStudent = useCallback(async (id, student) => {
    const updated = await updateStudentApi(id, student);
    setStudents((prev) => prev.map((s) => (String(s.id) === String(id) ? updated : s)));
    return updated;
  }, []);

  const removeStudent = useCallback(
    async (id) => {
      await deleteStudentApi(id);
      setStudents((prev) => prev.filter((s) => String(s.id) !== String(id)));
      setFavorites((prev) => prev.filter((favId) => String(favId) !== String(id)));
    },
    [setFavorites]
  );

  const toggleFavorite = useCallback(
    (id) => {
      setFavorites((prev) =>
        prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
      );
    },
    [setFavorites]
  );

  const value = {
    students,
    loading,
    error,
    fetchStudents,
    createStudent,
    editStudent,
    removeStudent,
    favorites,
    toggleFavorite,
  };

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
}
