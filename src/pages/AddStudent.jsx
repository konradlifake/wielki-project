import { useReducer, useState } from "react";
import { useNavigate } from "react-router-dom";
import StudentForm from "../components/StudentForm";
import useStudents from "../hooks/useStudents";
import { studentFormReducer, initialStudentForm } from "../reducers/studentReducer";
import { validateStudent } from "../utils/validators";

export default function AddStudent() {
  const [formState, dispatch] = useReducer(studentFormReducer, initialStudentForm);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const { createStudent } = useStudents();
  const navigate = useNavigate();

  function handleChange(field, value) {
    dispatch({ type: "SET_FIELD", field, value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateStudent(formState);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    try {
      await createStudent({
        ...formState,
        age: Number(formState.age),
        gpa: Number(formState.gpa),
        year: Number(formState.year),
      });
      navigate("/students");
    } catch (err) {
      setSubmitError("Could not add student. Please try again.");
    }
  }

  return (
    <div>
      <h2 style={{ marginBottom: "16px" }}>Add Student</h2>
      {submitError && <div className="error-message">{submitError}</div>}
      <StudentForm
        formState={formState}
        errors={errors}
        onChange={handleChange}
        onSubmit={handleSubmit}
        submitLabel="Add Student"
      />
    </div>
  );
}
