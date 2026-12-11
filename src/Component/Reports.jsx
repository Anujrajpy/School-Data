
import { useState } from "react";
import "./Reports.css";

function Reports() {
    const [reportType, setReportType] = useState("All");

    const studentData = [
        { id: 1, name: "Rahul Kumar", className: "10th", attendance: "Present", fee: "Paid" },
        { id: 2, name: "Priya Sharma", className: "9th", attendance: "Absent", fee: "Pending" },
        { id: 3, name: "Aman Singh", className: "8th", attendance: "Present", fee: "Paid" },
        { id: 4, name: "Neha Verma", className: "10th", attendance: "Present", fee: "Pending" },
        { id: 5, name: "Rohit Gupta", className: "7th", attendance: "Absent", fee: "Paid" }
    ];

    const reports = [
        { id: 1, title: "Student Report", description: "Student records and class information", icon: "🎓", value: "10", label: "Students", type: "Students" },
        { id: 2, title: "Staff Report", description: "School teaching staff information", icon: "👨‍🏫", value: "3", label: "Staff Members", type: "Staff" },
        { id: 3, title: "Attendance Report", description: "Daily student attendance overview", icon: "📋", value: "0", label: "Present Today", type: "Attendance" },
        { id: 4, title: "Fees Report", description: "Student fee payment overview", icon: "💰", value: "5", label: "Paid Records", type: "Fees" }
    ];

    const filteredReports =
        reportType === "All"
            ? reports
            : reports.filter((report) => report.type === reportType);

    const presentCount = studentData.filter(
        (student) => student.attendance === "Present"
    ).length;

    const absentCount = studentData.filter(
        (student) => student.attendance === "Absent"
    ).length;

    const paidCount = studentData.filter(
        (student) => student.fee === "Paid"
    ).length;

    const pendingCount = studentData.filter(
        (student) => student.fee === "Pending"
    ).length;

    return (
        <div className="reports-page">

            {/* Heading */}
            <div className="reports-heading">
                <div>
                    <span className="reports-eyebrow">ANALYTICS & REPORTS</span>
                    <h1>Reports Overview</h1>
                    <p>View your school management reports and summaries.</p>
                </div>

                <div className="reports-date">
                    📊 School Overview
                </div>
            </div>

            {/* Filter */}
            <div className="reports-filter">
                <div>
                    <h3>Report Categories</h3>
                    <p>Select a category to filter reports.</p>
                </div>

                <select
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value)}
                >
                    <option value="All">All Reports</option>
                    <option value="Students">Student Report</option>
                    <option value="Staff">Staff Report</option>
                    <option value="Attendance">Attendance Report</option>
                    <option value="Fees">Fees Report</option>
                </select>
            </div>

            {/* Report Cards */}
            <div className="reports-grid">
                {filteredReports.map((report) => (
                    <div className="report-card" key={report.id}>

                        <div className="report-card-top">
                            <div className="report-icon">
                                {report.icon}
                            </div>

                            <span className="report-tag">
                                {report.type}
                            </span>
                        </div>

                        <h3>{report.title}</h3>
                        <p>{report.description}</p>

                        <div className="report-card-bottom">
                            <strong>{report.value}</strong>
                            <span>{report.label}</span>
                        </div>

                    </div>
                ))}
            </div>

            {/* Attendance Summary */}
            <div className="reports-summary">

                <div className="reports-section-heading">
                    <div>
                        <h2>Attendance Summary</h2>
                        <p>Sample student attendance overview</p>
                    </div>
                    <span>Today</span>
                </div>

                <div className="summary-progress">
                    <div className="summary-progress-label">
                        <span>Present Students</span>
                        <strong>{presentCount}</strong>
                    </div>

                    <div className="summary-track">
                        <div
                            className="summary-fill present-fill"
                            style={{
                                width: `${studentData.length ? (presentCount / studentData.length) * 100 : 0}%`
                            }}
                        />
                    </div>
                </div>

                <div className="summary-progress">
                    <div className="summary-progress-label">
                        <span>Absent Students</span>
                        <strong>{absentCount}</strong>
                    </div>

                    <div className="summary-track">
                        <div
                            className="summary-fill absent-fill"
                            style={{
                                width: `${studentData.length ? (absentCount / studentData.length) * 100 : 0}%`
                            }}
                        />
                    </div>
                </div>

            </div>

            {/* Fee Summary */}
            <div className="reports-summary">

                <div className="reports-section-heading">
                    <div>
                        <h2>Fee Summary</h2>
                        <p>Sample student fee payment overview</p>
                    </div>
                    <span>Overview</span>
                </div>

                <div className="fee-summary-grid">

                    <div className="fee-summary-item">
                        <span className="fee-summary-icon paid-icon">✓</span>
                        <div>
                            <p>Paid Records</p>
                            <h3>{paidCount}</h3>
                        </div>
                    </div>

                    <div className="fee-summary-item">
                        <span className="fee-summary-icon pending-icon">!</span>
                        <div>
                            <p>Pending Records</p>
                            <h3>{pendingCount}</h3>
                        </div>
                    </div>

                </div>
            </div>

            {/* Student Table */}
            <div className="reports-table-panel">

                <div className="reports-section-heading">
                    <div>
                        <h2>Student Report Details</h2>
                        <p>Sample student records</p>
                    </div>
                    <span>{studentData.length} Records</span>
                </div>

                <div className="reports-table-wrapper">
                    <table className="reports-table">

                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Student Name</th>
                                <th>Class</th>
                                <th>Attendance</th>
                                <th>Fee Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {studentData.map((student, index) => (
                                <tr key={student.id}>
                                    <td>{index + 1}</td>
                                    <td className="report-student-name">
                                        {student.name}
                                    </td>
                                    <td>{student.className}</td>

                                    <td>
                                        <span className={
                                            student.attendance === "Present"
                                                ? "report-status report-present"
                                                : "report-status report-absent"
                                        }>
                                            {student.attendance}
                                        </span>
                                    </td>

                                    <td>
                                        <span className={
                                            student.fee === "Paid"
                                                ? "report-status report-paid"
                                                : "report-status report-pending"
                                        }>
                                            {student.fee}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>
            </div>

        </div>
    );
}

export default Reports;
