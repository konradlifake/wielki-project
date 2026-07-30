import { useState } from "react";
import useAuth from "../hooks/useAuth";
import { validateProfile } from "../utils/validators";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [values, setValues] = useState({ name: user?.name || "", email: user?.email || "", password: "" });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!user) return null;

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function startEditing() {
    setValues({ name: user.name, email: user.email, password: "" });
    setErrors({});
    setSubmitError("");
    setSuccessMessage("");
    setIsEditing(true);
  }

  function cancelEditing() {
    setIsEditing(false);
    setErrors({});
    setSubmitError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateProfile(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    const updatedFields = { name: values.name, email: values.email };
    if (values.password.trim()) {
      updatedFields.password = values.password;
    }

    setSubmitting(true);
    setSubmitError("");
    try {
      await updateUser(updatedFields);
      setSuccessMessage("Profile updated successfully");
      setIsEditing(false);
    } catch (err) {
      setSubmitError("Could not update profile. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <h2 style={{ marginBottom: "16px" }}>Profile</h2>

      {successMessage && !isEditing && (
        <div className="error-message" style={{ backgroundColor: "#eafaf1", color: "#27ae60" }}>
          {successMessage}
        </div>
      )}

      {!isEditing ? (
        <div className="details-box">
          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <button className="btn btn-primary" onClick={startEditing}>
            Edit Profile
          </button>
        </div>
      ) : (
        <form className="form-container" onSubmit={handleSubmit}>
          {submitError && <div className="error-message">{submitError}</div>}

          <div className="form-group">
            <label>Name</label>
            <input type="text" name="name" value={values.name} onChange={handleChange} />
            {errors.name && <div className="error-text">{errors.name}</div>}
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="text" name="email" value={values.email} onChange={handleChange} />
            {errors.email && <div className="error-text">{errors.email}</div>}
          </div>

          <div className="form-group">
            <label>New Password (optional)</label>
            <input type="password" name="password" value={values.password} onChange={handleChange} placeholder="Leave empty to keep current password" />
            {errors.password && <div className="error-text">{errors.password}</div>}
          </div>

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Saving..." : "Save Changes"}
          </button>{" "}
          <button type="button" className="btn btn-secondary" onClick={cancelEditing}>
            Cancel
          </button>
        </form>
      )}
    </div>
  );
}
