export const initialStudentForm = {
  name: "",
  email: "",
  phone: "",
  age: "",
  department: "",
  year: 1,
  gpa: "",
  status: "Active",
};

export function studentFormReducer(state, action) {
  switch (action.type) {
    case "SET_FIELD":
      return { ...state, [action.field]: action.value };
    case "SET_ALL":
      return { ...action.payload };
    case "RESET":
      return { ...initialStudentForm };
    default:
      return state;
  }
}
