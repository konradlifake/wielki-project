import api from "./api";

const API_URL = import.meta.env.VITE_API_URL;

// Fetch API is used for reading the student list
export async function getStudents() {
  const response = await fetch(`${API_URL}/students`);
  if (!response.ok) {
    throw new Error("Failed to fetch students");
  }
  return response.json();
}

export async function getStudentById(id) {
  const response = await fetch(`${API_URL}/students/${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch student");
  }
  return response.json();
}

// Axios is used for write operations
export async function addStudent(student) {
  const response = await api.post("/students", student);
  return response.data;
}

export async function updateStudent(id, student) {
  const response = await api.put(`/students/${id}`, student);
  return response.data;
}

export async function deleteStudent(id) {
  await api.delete(`/students/${id}`);
  return id;
}
