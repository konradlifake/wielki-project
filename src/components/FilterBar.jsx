import { DEPARTMENTS, STATUSES, YEARS } from "../utils/constants";

export default function FilterBar({ filters, onChange }) {
  function handleChange(field, value) {
    onChange({ ...filters, [field]: value });
  }

  return (
    <>
      <select
        value={filters.department}
        onChange={(e) => handleChange("department", e.target.value)}
      >
        <option value="">All Departments</option>
        {DEPARTMENTS.map((dep) => (
          <option key={dep} value={dep}>
            {dep}
          </option>
        ))}
      </select>

      <select value={filters.status} onChange={(e) => handleChange("status", e.target.value)}>
        <option value="">All Statuses</option>
        {STATUSES.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>

      <select value={filters.year} onChange={(e) => handleChange("year", e.target.value)}>
        <option value="">All Years</option>
        {YEARS.map((year) => (
          <option key={year} value={year}>
            Year {year}
          </option>
        ))}
      </select>
    </>
  );
}
