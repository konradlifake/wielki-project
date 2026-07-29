import { useEffect, useReducer, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import StudentForm from "../components/StudentForm";
import Loader from "../components/Loader";
import useStudents from "../hooks/useStudents";
import { getStudentById } from "../services/studentService";
import { studentFormReducer, initialStudentForm } from "../reducers/studentReducer";
import { validateStudent } from "../utils/validators";

export default function EditStudent() {
  const { id } = useParams();
  const [formState, dispatch] = useReducer(studentFormReducer, initialStudentForm);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(true);
  const { editStudent } = useStudents();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    getStudentById(id)
      .then((data) => dispatch({ type: "SET_ALL", payload: data }))
      .catch(() => setSubmitError("Could not load student"))
      .finally(() => setLoading(false));
  }, [id]);

  function handleChange(field, value) {
    dispatch({ type: "SET_FIELD", field, value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateStudent(formState);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    try {
      await editStudent(id, {
        ...formState,
        age: Number(formState.age),
        gpa: Number(formState.gpa),
        year: Number(formState.year),
      });
      navigate("/students");
    } catch (err) {
      setSubmitError("Could not update student. Please try again.");
    }
  }

  if (loading) return <Loader />;

  return (
    <div>
      <h2 style={{ marginBottom: "16px" }}>Edit Student</h2>
      {submitError && <div className="error-message">{submitError}</div>}
      <StudentForm
        formState={formState}
        errors={errors}
        onChange={handleChange}
        onSubmit={handleSubmit}
        submitLabel="Save Changes"
      />
    </div>
  );
}
