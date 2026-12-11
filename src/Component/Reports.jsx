
import React, { useState } from "react";
import "./Reports.css";

function Reports() {
    const [isOpen, setIsOpen] = useState(false);
    const [tName, setTName] = useState("");
    const [tSalary, setTSalary] = useState("");
    const [tStudent, setTStudent] = useState("");
    const [searchText, setSearchText] = useState("");

    const [teachers, setTeacher] = useState([
        { id: 1, name: "Amit Tiyagi", subject: "Maths", students: 12, salary: 40000, efficiency: 0.5 },
        { id: 2, name: "Neha Singh", subject: "Hindi", students: 15, salary: 30000, efficiency: 0.5 },
        { id: 3, name: "Raj Sir", subject: "Biology", students: 8, salary: 20000, efficiency: 0.4 }
    ]);

    function handleAddReport() {
        if (!tName.trim() || !tSalary || tStudent === "") return;

        if (Number(tSalary) <= 0 || Number(tStudent) < 0) return;

        const newTeacher = {
            id: Date.now(),
            name: tName.trim(),
            salary: Number(tSalary),
            students: Number(tStudent),
            subject: "General",
            efficiency: 0.5
        };

        setTeacher([newTeacher, ...teachers]);

        setIsOpen(false);
        setTName("");
        setTStudent("");
        setTSalary("");
    }

    function handleClose() {
        setIsOpen(false);
        setTName("");
        setTStudent("");
        setTSalary("");
    }

    const totalSalary = teachers.reduce(
        (total, teacher) => total + Number(teacher.salary),
        0
    );

    const averageSalary = teachers.length > 0
        ? Math.round(totalSalary / teachers.length)
        : 0;

    const highestSalary = teachers.length > 0
        ? Math.max(...teachers.map((teacher) => Number(teacher.salary)))
        : 0;

    const totalStudents = teachers.reduce(
        (total, teacher) => total + Number(teacher.students),
        0
    );

    const filteredTeachers = teachers.filter((teacher) =>
        `${teacher.name} ${teacher.subject}`
            .toLowerCase()
            .includes(searchText.toLowerCase())
    );

    return (
        <div className="reports-page">

            <div className="reports-header">
                <div>
                    <span className="reports-label">FINANCIAL REPORTS</span>
                    <h2>Teachers Salaries</h2>
                    <p>Calculate and manage teacher compensation</p>
                </div>

                <button
                    className="report-add-btn"
                    onClick={() => setIsOpen(true)}
                >
                    + Add Salary Record
                </button>
            </div>

            <div className="reports-stats">

                <div className="report-stat-card total-salary">
                    <div>
                        <p>Total Salary</p>
                        <h3>₹{totalSalary.toLocaleString("en-IN")}</h3>
                        <span>Monthly payroll</span>
                    </div>
                    <div className="report-stat-icon">💰</div>
                </div>

                <div className="report-stat-card average-salary">
                    <div>
                        <p>Average Salary</p>
                        <h3>₹{averageSalary.toLocaleString("en-IN")}</h3>
                        <span>Per teacher</span>
                    </div>
                    <div className="report-stat-icon">📊</div>
                </div>

                <div className="report-stat-card highest-salary">
                    <div>
                        <p>Highest Salary</p>
                        <h3>₹{highestSalary.toLocaleString("en-IN")}</h3>
                        <span>Top earner</span>
                    </div>
                    <div className="report-stat-icon">🏆</div>
                </div>

            </div>

            <div className="reports-overview">
                <div>
                    <span>Total Teachers</span>
                    <strong>{teachers.length}</strong>
                </div>

                <div>
                    <span>Total Students</span>
                    <strong>{totalStudents}</strong>
                </div>

                <div>
                    <span>Monthly Payroll</span>
                    <strong>₹{totalSalary.toLocaleString("en-IN")}</strong>
                </div>
            </div>

            <div className="teacher-report-panel">

                <div className="teacher-report-heading">
                    <div>
                        <h3>Teacher Salary Details</h3>
                        <p>Complete teacher compensation records</p>
                    </div>

                    <span>{filteredTeachers.length} Records</span>
                </div>

                <div className="teacher-search">
                    <span>🔍</span>
                    <input
                        type="text"
                        placeholder="Search teacher name or subject..."
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />
                </div>

                <div className="teacher-report-list">

                    {filteredTeachers.length > 0 ? (
                        filteredTeachers.map((teacher) => (
                            <div className="teacher-report-card" key={teacher.id}>

                                <div className="teacher-report-left">
                                    <div className="teacher-report-avatar">
                                        👨‍🏫
                                    </div>

                                    <div className="teacher-report-info">
                                        <h3>{teacher.name}</h3>
                                        <p>{teacher.subject} Teacher</p>
                                        <span>{teacher.students} Students</span>
                                    </div>
                                </div>

                                <div className="teacher-report-right">
                                    <h3>
                                        ₹{Number(teacher.salary).toLocaleString("en-IN")}
                                    </h3>

                                    <p>Per Month</p>

                                    <span className="efficiency-badge">
                                        {Math.round(teacher.efficiency * 100)}% Efficiency
                                    </span>
                                </div>

                            </div>
                        ))
                    ) : (
                        <div className="reports-empty">
                            No teacher records found.
                        </div>
                    )}

                </div>

            </div>

            {isOpen && (
                <div className="report-modal-overlay">
                    <div className="report-modal">

                        <div className="modal-heading">
                            <div>
                                <h3>Add Salary Record</h3>
                                <p>Enter new teacher salary details</p>
                            </div>

                            <button
                                className="modal-close-btn"
                                onClick={handleClose}
                            >
                                ×
                            </button>
                        </div>

                        <div className="modal-form">

                            <div className="modal-input-group">
                                <label>Teacher Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter teacher name"
                                    value={tName}
                                    onChange={(e) => setTName(e.target.value)}
                                />
                            </div>

                            <div className="modal-input-group">
                                <label>Monthly Salary (₹)</label>
                                <input
                                    type="number"
                                    min="1"
                                    placeholder="Enter salary"
                                    value={tSalary}
                                    onChange={(e) => setTSalary(e.target.value)}
                                />
                            </div>

                            <div className="modal-input-group">
                                <label>Students Count</label>
                                <input
                                    type="number"
                                    min="0"
                                    step="1"
                                    placeholder="Enter students count"
                                    value={tStudent}
                                    onChange={(e) => setTStudent(e.target.value)}
                                />
                            </div>

                            <div className="modal-buttons">
                                <button
                                    className="modal-cancel-btn"
                                    onClick={handleClose}
                                >
                                    Cancel
                                </button>

                                <button
                                    className="modal-save-btn"
                                    onClick={handleAddReport}
                                >
                                    Save Record
                                </button>
                            </div>

                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}

export default Reports;
