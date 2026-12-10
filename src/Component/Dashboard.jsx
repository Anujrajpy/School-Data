
import React from "react";
import "./Dashboard.css";

function Dashboard({
    totalStudent = 10,
    totatalStaff = 3,
    presentCount = 0,
    absentCount = 10
}) {
    return (
        <div className="dashboard">

            <div className="dashboard-header">
                <h2 className="dashboard-title">
                    Dashboard Overview
                </h2>
                <p>Welcome to your School Management Dashboard</p>
            </div>

            <div className="dashboard-cards">

                <div className="dashboard-card student-card">
                    <p>Total Students</p>
                    <h3>{totalStudent}</h3>
                    <span>+ 2 from Last month</span>
                </div>

                <div className="dashboard-card staff-card">
                    <p>Total Staff</p>
                    <h3>{totatalStaff}</h3>
                    <span>+ 1 from Last month</span>
                </div>

                <div className="dashboard-card present-card">
                    <p>Present Today</p>
                    <h3>{presentCount}</h3>
                </div>

                <div className="dashboard-card absent-card">
                    <p>Absent Today</p>
                    <h3>{absentCount}</h3>
                </div>

            </div>

            <div className="recent-activity">
                <h3>📌 Recent Activity</h3>

                <p>🔵 Principal: Dr. Suchi Sharma</p>
                <p>🟢 Class 10th: 10 Students Loaded</p>
                <p>🟡 Fees: 5 Paid | 5 Pending</p>
                <p>🟣 Monthly Payroll: ₹90,000</p>
            </div>

        </div>
    );
}

export default Dashboard;
