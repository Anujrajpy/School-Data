
import { useState, useEffect } from "react";
import "./Student.css";

function Student() {
  const [students, setStudent] = useState([]);
  const [naam, setNaam] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError("");

    fetch("https://randomuser.me/api/?results=10&nat=in")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load students");
        }
        return res.json();
      })
      .then((data) => {
        const list = data.results.map((s) => ({
          ...s,
          id: s.login.uuid,
          isPresent: false
        }));

        setStudent(list);
      })
      .catch(() => {
        setError("Students could not be loaded. Please check your internet connection.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [retry]);

  function markAttendance(id, value) {
    const update = students.map((s) => {
      if (s.login.uuid === id) {
        return { ...s, isPresent: value };
      }
      return s;
    });

    setStudent(update);
  }

  function getStatus(s) {
    return s.isPresent ? "Present" : "Absent";
  }

  function addStudent(newName, newEmail) {
    if (!newName.trim()) return;

    const finalEmail = newEmail.trim() ||
      `${newName.trim().toLowerCase().replace(/\s+/g, ".")}@school.com`;

    const newStudent = {
      login: { uuid: Date.now().toString() },
      name: { first: newName.trim(), last: "" },
      email: finalEmail,
      isPresent: false
    };

    setStudent([newStudent, ...students]);
    setError("");
  }

  function editStudent(id, newName, newEmail) {
    if (!newName.trim()) return;

    setStudent(
      students.map((s) => {
        if (s.login.uuid === id) {
          return {
            ...s,
            name: { ...s.name, first: newName.trim() },
            email: newEmail.trim() || s.email
          };
        }
        return s;
      })
    );
  }

  function handleDelete(id) {
    setStudent(students.filter((s) => s.login.uuid !== id));

    if (editId === id) {
      setNaam("");
      setEmail("");
      setEditId(null);
    }
  }

  function handleSubmit() {
    if (!naam.trim()) return;

    if (editId !== null) {
      editStudent(editId, naam, email);
    } else {
      addStudent(naam, email);
    }

    setNaam("");
    setEmail("");
    setEditId(null);
  }

  function handleEdit(student) {
    setNaam(student.name.first);
    setEmail(student.email);
    setEditId(student.login.uuid);
  }

  function handleCancel() {
    setNaam("");
    setEmail("");
    setEditId(null);
  }

  const filteredStudents = students.filter((s) =>
    `${s.name.first} ${s.name.last || ""} ${s.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const presentCount = students.filter((s) => s.isPresent === true).length;
  const absentCount = students.length - presentCount;

  const attendancePercentage = students.length > 0
    ? Math.round((presentCount / students.length) * 100)
    : 0;

  return (
    <div className="student-page">

      <div className="student-header">
        <div>
          <span className="student-label">STUDENT MANAGEMENT</span>
          <h2>Student Management</h2>
          <p>Manage student records and daily attendance</p>
        </div>

        <div className="student-total-badge">
          <span>Total Students</span>
          <strong>{students.length}</strong>
        </div>
      </div>

      <div className="student-stats">

        <div className="student-stat-card total-stat">
          <div>
            <p>Total Students</p>
            <h3>{students.length}</h3>
          </div>
          <span>🎓</span>
        </div>

        <div className="student-stat-card present-stat">
          <div>
            <p>Present Today</p>
            <h3>{presentCount}</h3>
          </div>
          <span>✅</span>
        </div>

        <div className="student-stat-card absent-stat">
          <div>
            <p>Absent Today</p>
            <h3>{absentCount}</h3>
          </div>
          <span>📋</span>
        </div>

        <div className="student-stat-card percentage-stat">
          <div>
            <p>Attendance</p>
            <h3>{attendancePercentage}%</h3>
          </div>
          <span>📊</span>
        </div>

      </div>

      <div className="student-form-panel">
        <div className="student-panel-heading">
          <div>
            <h3>{editId !== null ? "Edit Student" : "Add New Student"}</h3>
            <p>Enter student details below</p>
          </div>
          <span>👨‍🎓</span>
        </div>

        <div className="student-form">
          <div className="student-input-group">
            <label>Student Name</label>
            <input
              type="text"
              placeholder="Enter student name"
              value={naam}
              onChange={(e) => setNaam(e.target.value)}
            />
          </div>

          <div className="student-input-group">
            <label>Email Address</label>
            <input
              type="text"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="student-form-buttons">
            <button
              className="student-submit-btn"
              onClick={handleSubmit}
            >
              {editId !== null ? "Save Changes" : "+ Add Student"}
            </button>

            {editId !== null && (
              <button
                className="student-cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="student-list-panel">

        <div className="student-list-heading">
          <div>
            <h3>Student Records</h3>
            <p>View and manage all student information</p>
          </div>

          <span>{filteredStudents.length} Records</span>
        </div>

        <div className="student-search-box">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search by student name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="student-table-wrapper">
          <table className="student-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Student</th>
                <th>Email</th>
                <th>Status</th>
                <th>Attendance</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="student-message">
                    Loading students...
                  </td>
                </tr>
              ) : error && students.length === 0 ? (
                <tr>
                  <td colSpan="6" className="student-message">
                    <p>{error}</p>
                    <button onClick={() => setRetry(retry + 1)}>
                      Try Again
                    </button>
                  </td>
                </tr>
              ) : filteredStudents.length > 0 ? (
                filteredStudents.map((student, index) => (
                  <tr key={student.login.uuid}>
                    <td>{index + 1}</td>

                    <td>
                      <div className="student-name-cell">
                        <span className="student-avatar">
                          {student.name.first.charAt(0).toUpperCase()}
                        </span>

                        <div>
                          <strong>
                            {student.name.first} {student.name.last}
                          </strong>
                          <small>Student</small>
                        </div>
                      </div>
                    </td>

                    <td>{student.email}</td>

                    <td>
                      <span className={`student-status ${student.isPresent ? "status-present" : "status-absent"}`}>
                        {getStatus(student)}
                      </span>
                    </td>

                    <td>
                      <div className="attendance-buttons">
                        <button
                          className="mark-present"
                          onClick={() => markAttendance(student.login.uuid, true)}
                        >
                          P
                        </button>

                        <button
                          className="mark-absent"
                          onClick={() => markAttendance(student.login.uuid, false)}
                        >
                          A
                        </button>
                      </div>
                    </td>

                    <td>
                      <div className="student-actions">
                        <button
                          className="student-edit-btn"
                          onClick={() => handleEdit(student)}
                        >
                          Edit
                        </button>

                        <button
                          className="student-delete-btn"
                          onClick={() => handleDelete(student.login.uuid)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="student-message">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}

export default Student;
