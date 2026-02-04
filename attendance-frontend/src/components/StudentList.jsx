import { useMemo, useState } from "react";

export default function StudentList({ students, onSelect, selectedId }) {
  const [query, setQuery] = useState("");
  const [courseFilter, setCourseFilter] = useState("all");

  const courses = useMemo(() => {
    const unique = new Set(
      students
        .map((student) => student.course)
        .filter((course) => Boolean(course))
    );
    return ["all", ...Array.from(unique).sort()];
  }, [students]);

  const filteredStudents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return students.filter((student) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        student.name.toLowerCase().includes(normalizedQuery) ||
        student.course.toLowerCase().includes(normalizedQuery);
      const matchesCourse =
        courseFilter === "all" || student.course === courseFilter;
      return matchesQuery && matchesCourse;
    });
  }, [students, query, courseFilter]);

  const handleClear = () => {
    setQuery("");
    setCourseFilter("all");
  };

  return (
    <div>
      <h5 className="fw-semibold mb-3 text-primary">👨‍🎓 Students</h5>

      <div className="row g-2 align-items-end mb-3">
        <div className="col-md-6">
          <label className="form-label text-muted" htmlFor="studentSearch">
            Search by name or course
          </label>
          <input
            id="studentSearch"
            className="form-control"
            placeholder="Search students..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div className="col-md-4">
          <label className="form-label text-muted" htmlFor="courseFilter">
            Filter by course
          </label>
          <select
            id="courseFilter"
            className="form-select"
            value={courseFilter}
            onChange={(event) => setCourseFilter(event.target.value)}
          >
            {courses.map((course) => (
              <option key={course} value={course}>
                {course === "all" ? "All courses" : course}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-2 d-grid">
          <button className="btn btn-outline-secondary" onClick={handleClear}>
            Clear
          </button>
        </div>
      </div>

      <p className="text-muted mb-3">
        Showing {filteredStudents.length} of {students.length} students
      </p>

      {students.length === 0 ? (
        <p className="text-muted">No students added yet.</p>
      ) : filteredStudents.length === 0 ? (
        <p className="text-muted">No students match this filter yet.</p>
      ) : (
        <ul className="list-group">
          {filteredStudents.map((student) => (
            <li
              key={student.id}
              className={`list-group-item d-flex justify-content-between align-items-center${
                selectedId === student.id
                  ? " border border-primary bg-primary-subtle"
                  : ""
              }`}
            >
              <div>
                <div className="fw-semibold">{student.name}</div>
                <small className="text-muted">
                  Course: {student.course}
                </small>
              </div>

              <button
                className="btn btn-sm btn-outline-primary"
                onClick={() => onSelect(student.id)}
              >
                {selectedId === student.id ? "Selected" : "Select"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
