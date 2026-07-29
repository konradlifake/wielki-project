import { DEPARTMENTS, STATUSES, YEARS } from "../utils/constants";

export default function StudentForm({ formState, errors, onChange, onSubmit, submitLabel }) {
  function handleChange(e) {
    const { name, value } = e.target;
    onChange(name, value);
  }

  return (
    <form className="form-container" onSubmit={onSubmit}>
      <div className="form-group">
        <label>Name</label>
        <input type="text" name="name" value={formState.name} onChange={handleChange} />
        {errors.name && <div className="error-text">{errors.name}</div>}
      </div>

      <div className="form-group">
        <label>Email</label>
        <input type="text" name="email" value={formState.email} onChange={handleChange} />
        {errors.email && <div className="error-text">{errors.email}</div>}
      </div>

      <div className="form-group">
        <label>Phone</label>
        <input type="text" name="phone" value={formState.phone} onChange={handleChange} />
        {errors.phone && <div className="error-text">{errors.phone}</div>}
      </div>

      <div className="form-group">
        <label>Age</label>
        <input type="number" name="age" value={formState.age} onChange={handleChange} />
        {errors.age && <div className="error-text">{errors.age}</div>}
      </div>

      <div className="form-group">
        <label>Department</label>
        <select name="department" value={formState.department} onChange={handleChange}>
          <option value="">Select Department</option>
          {DEPARTMENTS.map((dep) => (
            <option key={dep} value={dep}>
              {dep}
            </option>
          ))}
        </select>
        {errors.department && <div className="error-text">{errors.department}</div>}
      </div>

      <div className="form-group">
        <label>Year</label>
        <select name="year" value={formState.year} onChange={handleChange}>
          {YEARS.map((year) => (
            <option key={year} value={year}>
              Year {year}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>GPA</label>
        <input type="number" step="0.01" name="gpa" value={formState.gpa} onChange={handleChange} />
        {errors.gpa && <div className="error-text">{errors.gpa}</div>}
      </div>

      <div className="form-group">
        <label>Status</label>
        <select name="status" value={formState.status} onChange={handleChange}>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className="btn btn-primary">
        {submitLabel}
      </button>
    </form>
  );
}
