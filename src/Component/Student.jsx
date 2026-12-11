
import { useEffect, useState } from "react";
import "./Student.css";

function Student() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [searchText, setSearchText] = useState("");
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetch("https://randomuser.me/api/?results=10&nat=in")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Unable to load students");
                }
                return response.json();
            })
            .then((data) => {
                const studentData = data.results.map((user) => ({
                    id: user.login.uuid,
                    name: `${user.name.first} ${user.name.last}`,
                    email: user.email,
                    isPresent: false
                }));

                setStudents(studentData);
                setError("");
            })
            .catch((error) => {
                console.error("Student API Error:", error);
                setError("Students could not be loaded. Please refresh the page.");
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    function resetForm() {
        setName("");
        setEmail("");
        setEditId(null);
    }

    function handleAdd() {
        if (!name.trim() || !email.trim()) {
            alert("Please enter student name and email.");
            return;
        }

        const newStudent = {
            id: Date.now().toString(),
            name: name.trim(),
            email: email.trim(),
            isPresent: false
        };

        setStudents((prev) => [newStudent, ...prev]);
        resetForm();
    }

    function handleEdit() {
        if (!name.trim() || !email.trim()) {
            alert("Please enter student name and email.");
            return;
        }

        setStudents((prev) =>
            prev.map((student) =>
                student.id === editId
                    ? {
                        ...student,
                        name: name.trim(),
                        email: email.trim()
                    }
                    : student
            )
        );

        resetForm();
    }

    function handleDelete(id) {
        setStudents((prev) =>
            prev.filter((student) => student.id !== id)
        );

        if (editId === id) {
            resetForm();
        }
    }

    function handleAttendance(id, status) {
        setStudents((prev) =>
            prev.map((student) =>
                student.id === id
                    ? { ...student, isPresent: status }
                    : student
            )
        );
    }

    function handleStartEdit(student) {
        setEditId(student.id);
        setName(student.name);
        setEmail(student.email);
    }

    const filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(searchText.toLowerCase()) ||
        student.email.toLowerCase().includes(searchText.toLowerCase())
    );

    const presentCount = students.filter(
        (student) => student.isPresent
    ).length;

    const absentCount = students.length - presentCount;

    return (
        <div className="student-page">

            {/* Heading */}
            <div className="student-heading">
                <div>
                    <span className="student-subtitle">STUDENT MANAGEMENT</span>
                    <h1>Students</h1>
                    <p>Manage student records and daily attendance.</p>
                </div>

                <div className="student-total">
                    <span>Total Students</span>
                    <strong>{students.length}</strong>
                </div>
            </div>

            {/* Statistics */}
            <div className="student-stats">

                <div className="student-stat-card">
                    <div className="student-stat-icon">🎓</div>
                    <div>
                        <p>Total Students</p>
                        <h2>{students.length}</h2>
                    </div>
                </div>

                <div className="student-stat-card present">
                    <div className="student-stat-icon">✓</div>
                    <div>
                        <p>Present Today</p>
                        <h2>{presentCount}</h2>
                    </div>
                </div>

                <div className="student-stat-card absent">
                    <div className="student-stat-icon">📋</div>
                    <div>
                        <p>Absent Today</p>
                        <h2>{absentCount}</h2>
                    </div>
                </div>

            </div>

            {/* Add Student Form */}
            <div className="student-form-panel">
                <div className="student-section-heading">
                    <div>
                        <h3>{editId ? "Edit Student" : "Add New Student"}</h3>
                        <p>
                            {editId
                                ? "Update student information."
                                : "Enter details to add a new student."}
                        </p>
                    </div>
                </div>

                <div className="student-form">
                    <input
                        type="text"
                        placeholder="Student Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input
                        type="email"
                        placeholder="Student Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <button
                        className="student-add-btn"
                        onClick={editId ? handleEdit : handleAdd}
                    >
                        {editId ? "Save Changes" : "+ Add Student"}
                    </button>

                    {editId && (
                        <button
                            className="student-cancel-btn"
                            onClick={resetForm}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </div>

            {/* Student Records */}
            <div className="student-list-panel">

                <div className="student-list-heading">
                    <div>
                        <h3>Student Records</h3>
                        <p>View and manage all students</p>
                    </div>

                    <input
                        type="text"
                        placeholder="Search name or email..."
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />
                </div>

                <div className="student-table-wrapper">
                    <table className="student-table">

                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Student</th>
                                <th>Email</th>
                                <th>Attendance</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="student-empty">
                                        Loading students...
                                    </td>
                                </tr>
                            ) : error ? (
                                <tr>
                                    <td colSpan="5" className="student-empty student-error">
                                        {error}
                                    </td>
                                </tr>
                            ) : filteredStudents.length > 0 ? (
                                filteredStudents.map((student, index) => (
                                    <tr key={student.id}>
                                        <td>{index + 1}</td>

                                        <td>
                                            <div className="student-name">
                                                <span className="student-avatar">
                                                    {student.name.charAt(0).toUpperCase()}
                                                </span>
                                                {student.name}
                                            </div>
                                        </td>

                                        <td>{student.email}</td>

                                        <td>
                                            <div className="attendance-actions">
                                                <button
                                                    className={
                                                        student.isPresent
                                                            ? "attendance-present active"
                                                            : "attendance-present"
                                                    }
                                                    onClick={() =>
                                                        handleAttendance(student.id, true)
                                                    }
                                                >
                                                    Present
                                                </button>

                                                <button
                                                    className={
                                                        !student.isPresent
                                                            ? "attendance-absent active"
                                                            : "attendance-absent"
                                                    }
                                                    onClick={() =>
                                                        handleAttendance(student.id, false)
                                                    }
                                                >
                                                    Absent
                                                </button>
                                            </div>
                                        </td>

                                        <td>
                                            <div className="student-actions">
                                                <button
                                                    className="student-edit-btn"
                                                    onClick={() => handleStartEdit(student)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="student-delete-btn"
                                                    onClick={() => handleDelete(student.id)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="student-empty">
                                        No students found.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>

                <div className="student-table-footer">
                    Showing {filteredStudents.length} of {students.length} students
                </div>

            </div>

        </div>
    );
}

export default Student;
