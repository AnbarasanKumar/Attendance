export default function StudentSummary({ students }) {
  const totalStudents = students.length;
  const courseCount = new Set(
    students
      .map((student) => student.course)
      .filter((course) => Boolean(course))
  ).size;
  const latestStudent = students.length
    ? students[students.length - 1].name
    : "No students yet";

  return (
    <div className="row g-4 mb-4">
      <div className="col-md-4">
        <div className="card shadow-sm text-center h-100">
          <div className="card-body">
            <h6 className="text-muted">Total Students</h6>
            <h2 className="fw-bold text-primary">{totalStudents}</h2>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card shadow-sm text-center h-100">
          <div className="card-body">
            <h6 className="text-muted">Active Courses</h6>
            <h2 className="fw-bold text-success">{courseCount}</h2>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card shadow-sm text-center h-100">
          <div className="card-body">
            <h6 className="text-muted">Latest Student</h6>
            <p className="fw-semibold text-dark mb-0">{latestStudent}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
