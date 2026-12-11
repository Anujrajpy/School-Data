
import React from "react";
import "./Dashboard.css";

function Dashboard({
    totalStudent = 10,
    totatalStaff = 3,
    presentCount = 0,
    absentCount = 10
}) {
    const totalAttendance = presentCount + absentCount;

    const attendancePercentage = totalAttendance > 0
        ? Math.round((presentCount / totalAttendance) * 100)
        : 0;

    return (
        <div className="dashboard">

            <div className="dashboard-header">
                <div>
                    <span className="dashboard-label">OVERVIEW</span>
                    <h2 className="dashboard-title">Dashboard Overview</h2>
                    <p>Welcome to your School Management Dashboard</p>
                </div>

                <div className="dashboard-badge">
                    <span className="status-dot"></span>
                    School Overview
                </div>
            </div>

            <div className="section-heading">
                <h3>School Statistics</h3>
                <p>Quick overview of your school data</p>
            </div>

            <div className="dashboard-cards">

                <div className="dashboard-card student-card">
                    <div className="card-top">
                        <div>
                            <p>Total Students</p>
                            <h3>{totalStudent}</h3>
                        </div>
                        <span className="card-icon">🎓</span>
                    </div>
                    <div className="card-footer">
                        <span>↗ +2</span>
                        <p>From last month</p>
                    </div>
                </div>

                <div className="dashboard-card staff-card">
                    <div className="card-top">
                        <div>
                            <p>Total Staff</p>
                            <h3>{totatalStaff}</h3>
                        </div>
                        <span className="card-icon">👨‍🏫</span>
                    </div>
                    <div className="card-footer">
                        <span>↗ +1</span>
                        <p>From last month</p>
                    </div>
                </div>

                <div className="dashboard-card present-card">
                    <div className="card-top">
                        <div>
                            <p>Present Today</p>
                            <h3>{presentCount}</h3>
                        </div>
                        <span className="card-icon">✅</span>
                    </div>
                    <div className="card-footer">
                        <span>● Today</span>
                        <p>Present students</p>
                    </div>
                </div>

                <div className="dashboard-card absent-card">
                    <div className="card-top">
                        <div>
                            <p>Absent Today</p>
                            <h3>{absentCount}</h3>
                        </div>
                        <span className="card-icon">📋</span>
                    </div>
                    <div className="card-footer">
                        <span>● Today</span>
                        <p>Absent students</p>
                    </div>
                </div>

            </div>

            <div className="dashboard-details">

                <div className="dashboard-panel activity-panel">
                    <div className="panel-heading">
                        <div>
                            <h3>Recent Activity</h3>
                            <p>Latest school updates</p>
                        </div>
                        <span className="panel-icon">📌</span>
                    </div>

                    <div className="activity-list">

                        <div className="activity-item">
                            <span className="activity-dot blue"></span>
                            <div>
                                <h4>Principal Information</h4>
                                <p>Dr. Suchi Sharma</p>
                            </div>
                        </div>

                        <div className="activity-item">
                            <span className="activity-dot green"></span>
                            <div>
                                <h4>Student Records</h4>
                                <p>Class 10th: 10 Students Loaded</p>
                            </div>
                        </div>

                        <div className="activity-item">
                            <span className="activity-dot yellow"></span>
                            <div>
                                <h4>Fee Updates</h4>
                                <p>5 Paid | 5 Pending</p>
                            </div>
                        </div>

                        <div className="activity-item">
                            <span className="activity-dot purple"></span>
                            <div>
                                <h4>Monthly Payroll</h4>
                                <p>₹90,000</p>
                            </div>
                        </div>

                    </div>
                </div>

                <div className="dashboard-panel attendance-panel">
                    <div className="panel-heading">
                        <div>
                            <h3>Attendance Overview</h3>
                            <p>Today's attendance summary</p>
                        </div>
                        <span className="panel-icon">📊</span>
                    </div>

                    <div className="attendance-main">
                        <h2>{attendancePercentage}%</h2>
                        <p>Attendance Percentage</p>
                    </div>

                    <div className="attendance-stats">

                        <div className="attendance-stat">
                            <span className="attendance-indicator present-indicator"></span>
                            <div>
                                <p>Present</p>
                                <h4>{presentCount}</h4>
                            </div>
                        </div>

                        <div className="attendance-stat">
                            <span className="attendance-indicator absent-indicator"></span>
                            <div>
                                <p>Absent</p>
                                <h4>{absentCount}</h4>
                            </div>
                        </div>

                    </div>
                </div>

            </div>

        </div>
    );
}

export default Dashboard;
