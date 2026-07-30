export function validateStudent(values) {
  const errors = {};

  if (!values.name || !values.name.trim()) {
    errors.name = "Name is required";
  }

  if (!values.email || !values.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Email format is invalid";
  }

  if (!values.phone || !values.phone.trim()) {
    errors.phone = "Phone number is required";
  } else if (!/^[0-9]{10}$/.test(values.phone)) {
    errors.phone = "Phone number must be 10 digits";
  }

  if (!values.age) {
    errors.age = "Age is required";
  } else if (values.age < 15 || values.age > 100) {
    errors.age = "Age must be between 15 and 100";
  }

  if (!values.gpa && values.gpa !== 0) {
    errors.gpa = "GPA is required";
  } else if (values.gpa < 0 || values.gpa > 4) {
    errors.gpa = "GPA must be between 0 and 4";
  }

  if (!values.department) {
    errors.department = "Department is required";
  }

  return errors;
}

export function validateProfile(values) {
  const errors = {};

  if (!values.name || !values.name.trim()) {
    errors.name = "Name is required";
  }

  if (!values.email || !values.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Email format is invalid";
  }

  if (values.password && values.password.trim() && values.password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }

  return errors;
}

export function validateLogin(values) {
  const errors = {};

  if (!values.email || !values.email.trim()) {
    errors.email = "Email is required";
  }

  if (!values.password || !values.password.trim()) {
    errors.password = "Password is required";
  }

  return errors;
}
