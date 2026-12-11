
import { useEffect, useState } from "react";
import "./Student.css";

function Student() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [searchText, setSearchText] = useState("");
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetch("https://randomuser.me/api/?results=10&nat=in")
            .then((response) => response.json())
            .then((data) => {
                const studentData = data.results.map((user) => ({
                    id: user.login.uuid,
                    name: `${user.name.first} ${user.name.last}`,
                    email: user.email,
                    isPresent: false
                }));

                setStudents(studentData);
            })
            .catch((error) => {
                console.error("Student API Error:", error);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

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
        setName("");
        setEmail("");
    }

    function handleEdit() {
        if (!name.trim() || !email.trim()) {
            alert("Please enter student name and email.");
            return;
        }

        setStudents((prev) =>
            prev.map((student) =>
                student.id === editId
                    ? { ...student, name: name.trim(), email: email.trim() }
                    : student
            )
        );

        setName("");
        setEmail("");
        setEditId(null);
    }

    function handleDelete(id) {
        setStudents((prev) =>
            prev.filter((student) => student.id !== id)
        );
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

    const filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(searchText.toLowerCase())
    );

    const presentCount = students.filter(
        (student) => student.isPresent
    ).length;

    const absentCount = students.length - presentCount;

    return (
        <div className="student-page">

            <div className="student-heading">
                <div>
                    <span>STUDENT MANAGEMENT</span>
                    <h1>Students</h1>
                    <p>Manage student records and daily attendance.</p>
                </div>

                <div className="student-total">
                    <span>Total Students</span>
                    <strong>{students.length}</strong>
                </div>
            </div>

            <div className="student-stats">
                <div className="student-stat-card">
                    <span>🎓</span>
                    <div>
                        <p>Total Students</p>
                        <h2>{students.length}</h2>
                    </div>
                </div>

                <div className="student-stat-card present">
                    <span>✅</span>
                    <div>
                        <p>Present Today</p>
                        <h2>{presentCount}</h2>
                    </div>
                </div>

                <div className="student-stat-card absent">
                    <span>📋</span>
                    <div>
                        <p>Absent Today</p>
                        <h2>{absentCount}</h2>
                    </div>
                </div>
            </div>

            <div className="student-form-panel">
                <h3>{editId ? "Edit Student" : "Add New Student"}</h3>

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
                            onClick={() => {
                                setEditId(null);
                                setName("");
                                setEmail("");
                            }}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </div>

            <div className="student-list-panel">
                <div className="student-list-heading">
                    <div>
                        <h3>Student Records</h3>
                        <p>View and manage all students</p>
                    </div>

                    <input
                        type="text"
                        placeholder="Search student..."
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
                            ) : filteredStudents.length > 0 ? (
                                filteredStudents.map((student, index) => (
                                    <tr key={student.id}>
                                        <td>{index + 1}</td>

                                        <td>
                                            <div className="student-name">
                                                <span>👤</span>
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
                                                    onClick={() => {
                                                        setEditId(student.id);
                                                        setName(student.name);
                                                        setEmail(student.email);
                                                    }}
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
            </div>

        </div>
    );
}

export default Student;
