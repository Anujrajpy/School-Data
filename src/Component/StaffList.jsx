
import { useState } from "react";
import "./StaffList.css";

function StaffList() {
    const principal = {
        name: "Suchi Sharma",
        qualification: "M.Ed",
        experience: "20 Years"
    };

    const [staff, setStaff] = useState([
        { id: 1, name: "Amit Tiyagi", subject: "Maths" },
        { id: 2, name: "Neha Singh", subject: "Hindi" },
        { id: 3, name: "Raj Sir", subject: "Biology" }
    ]);

    const [name, setName] = useState("");
    const [add, setAdd] = useState("");
    const [subject, setSubject] = useState("");
    const [edit, setEdit] = useState(null);
    const [searchText, setSearchText] = useState("");

    function resetForm() {
        setAdd("");
        setSubject("");
        setEdit(null);
    }

    function handleAdd() {
        if (!add.trim()) {
            alert("Please enter teacher name.");
            return;
        }

        const newTeacher = {
            id: Date.now(),
            name: add.trim(),
            subject: subject.trim()
        };

        setStaff((prev) => [newTeacher, ...prev]);
        resetForm();
    }

    function handleEdit() {
        if (!add.trim()) {
            alert("Please enter teacher name.");
            return;
        }

        setStaff((prev) =>
            prev.map((teacher) =>
                teacher.id === edit
                    ? {
                        ...teacher,
                        name: add.trim(),
                        subject: subject.trim()
                    }
                    : teacher
            )
        );

        resetForm();
    }

    function handleDelete(id) {
        setStaff((prev) =>
            prev.filter((teacher) => teacher.id !== id)
        );

        if (edit === id) {
            resetForm();
        }
    }

    function handleSearch() {
        setSearchText(name.trim());
    }

    function handleClear() {
        setName("");
        setSearchText("");
    }

    function handleStartEdit(teacher) {
        setEdit(teacher.id);
        setAdd(teacher.name);
        setSubject(teacher.subject);
    }

    const filteredStaff = staff.filter((teacher) =>
        teacher.name.toLowerCase().includes(searchText.toLowerCase()) ||
        teacher.subject.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
        <div className="staff-page">

            {/* Principal Information */}
            <div className="principal-card">
                <div className="principal-avatar">👑</div>

                <div className="principal-details">
                    <span className="principal-label">
                        SCHOOL ADMINISTRATION
                    </span>

                    <h1>Principal: {principal.name}</h1>

                    <div className="principal-info">
                        <p>
                            Qualification:
                            <strong>{principal.qualification}</strong>
                        </p>

                        <p>
                            Experience:
                            <strong>{principal.experience}</strong>
                        </p>
                    </div>
                </div>
            </div>

            {/* Page Heading */}
            <div className="staff-page-heading">
                <div>
                    <span className="staff-page-subtitle">
                        STAFF MANAGEMENT
                    </span>
                    <h2>Teaching Staff</h2>
                    <p>Manage your school teaching staff members.</p>
                </div>

                <div className="staff-count">
                    <span>Total Staff</span>
                    <strong>{staff.length}</strong>
                </div>
            </div>

            {/* Search and Add Form */}
            <div className="staff-controls">

                <div className="staff-panel">
                    <h3>Search Staff</h3>
                    <p>Find a teacher by name or subject.</p>

                    <div className="staff-search-row">
                        <input
                            type="text"
                            placeholder="Search teacher..."
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") handleSearch();
                            }}
                        />

                        <button
                            className="staff-search-btn"
                            onClick={handleSearch}
                        >
                            Search
                        </button>

                        <button
                            className="staff-clear-btn"
                            onClick={handleClear}
                        >
                            Clear
                        </button>
                    </div>
                </div>

                <div className="staff-panel">
                    <h3>{edit ? "Edit Teacher" : "Add New Teacher"}</h3>

                    <p>
                        {edit
                            ? "Update teacher information."
                            : "Enter teacher details to add a member."}
                    </p>

                    <div className="staff-form-row">
                        <input
                            type="text"
                            placeholder="Teacher Name"
                            value={add}
                            onChange={(e) => setAdd(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Subject"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                        />

                        <button
                            className={edit ? "staff-save-btn" : "staff-add-btn"}
                            onClick={edit ? handleEdit : handleAdd}
                        >
                            {edit ? "Save Changes" : "+ Add Staff"}
                        </button>

                        {edit && (
                            <button
                                className="staff-cancel-btn"
                                onClick={resetForm}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </div>

            </div>

            {/* Staff Table */}
            <div className="staff-table-panel">

                <div className="staff-table-heading">
                    <div>
                        <h3>List of Teachers</h3>
                        <p>All registered teaching staff members.</p>
                    </div>

                    <span>{filteredStaff.length} Records</span>
                </div>

                <div className="staff-table-wrapper">
                    <table className="staff-table">

                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Teacher Name</th>
                                <th>Subject</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredStaff.length > 0 ? (
                                filteredStaff.map((teacher, index) => (
                                    <tr key={teacher.id}>
                                        <td>{index + 1}</td>

                                        <td>
                                            <div className="teacher-name">
                                                <span className="teacher-avatar">
                                                    {teacher.name.charAt(0).toUpperCase()}
                                                </span>
                                                {teacher.name}
                                            </div>
                                        </td>

                                        <td>
                                            <span className="subject-badge">
                                                {teacher.subject || "Not specified"}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="staff-actions">
                                                <button
                                                    className="staff-edit-btn"
                                                    onClick={() => handleStartEdit(teacher)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="staff-delete-btn"
                                                    onClick={() => handleDelete(teacher.id)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="staff-empty">
                                        No staff members found.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>

                <div className="staff-table-footer">
                    Showing {filteredStaff.length} of {staff.length} staff members
                </div>

            </div>

        </div>
    );
}

export default StaffList;
