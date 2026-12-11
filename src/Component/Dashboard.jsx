
import { useState } from "react";
import "./Dashboard.css";

function Dashboard() {
    const [totalStudent] = useState(10);
    const [totalStaff] = useState(3);
    const [presentCount] = useState(0);
    const [absentCount] = useState(10);

    const activities = [
        {
            icon: "🎓",
            title: "Student Management",
            description: "Student records are available.",
            time: "Recently"
        },
        {
            icon: "👨‍🏫",
            title: "Staff Management",
            description: "Staff information is updated.",
            time: "Recently"
        },
        {
            icon: "💰",
            title: "Fee Management",
            description: "Fee records are available.",
            time: "Recently"
        }
    ];

    return (
        <div className="dashboard">

            {/* Dashboard Heading */}
            <div className="dashboard-heading">
                <div>
                    <p className="dashboard-subtitle">OVERVIEW</p>
                    <h1>Dashboard</h1>
                    <p>Welcome back! Here is your school overview.</p>
                </div>

                <div className="dashboard-date">
                    📅 School Overview
                </div>
            </div>

            {/* Statistics Cards */}
            <div className="dashboard-cards">

                <div className="dashboard-card blue">
                    <div className="card-top">
                        <span>Total Students</span>
                        <span className="card-icon">🎓</span>
                    </div>
                    <h2>{totalStudent}</h2>
                    <p>Registered students</p>
                </div>

                <div className="dashboard-card purple">
                    <div className="card-top">
                        <span>Total Staff</span>
                        <span className="card-icon">👨‍🏫</span>
                    </div>
                    <h2>{totalStaff}</h2>
                    <p>School staff members</p>
                </div>

                <div className="dashboard-card green">
                    <div className="card-top">
                        <span>Present Today</span>
                        <span className="card-icon">✅</span>
                    </div>
                    <h2>{presentCount}</h2>
                    <p>Students present</p>
                </div>

                <div className="dashboard-card orange">
                    <div className="card-top">
                        <span>Absent Today</span>
                        <span className="card-icon">📋</span>
                    </div>
                    <h2>{absentCount}</h2>
                    <p>Students absent</p>
                </div>

            </div>

            {/* Bottom Section */}
            <div className="dashboard-bottom">

                {/* Recent Activity */}
                <div className="activity-panel">

                    <div className="panel-heading">
                        <div>
                            <h2>Recent Activity</h2>
                            <p>Latest school management updates</p>
                        </div>

                        <span>School Updates</span>
                    </div>

                    <div className="activity-list">
                        {activities.map((activity, index) => (
                            <div className="activity-item" key={index}>

                                <div className="activity-icon">
                                    {activity.icon}
                                </div>

                                <div className="activity-info">
                                    <h4>{activity.title}</h4>
                                    <p>{activity.description}</p>
                                </div>

                                <span className="activity-time">
                                    {activity.time}
                                </span>

                            </div>
                        ))}
                    </div>

                </div>

                {/* Welcome Panel */}
                <div className="welcome-panel">

                    <div className="welcome-icon">
                        🏫
                    </div>

                    <h2>Welcome to EduCRM</h2>

                    <p>
                        Manage students, staff, attendance and fees
                        from one simple dashboard.
                    </p>

                    <div className="welcome-footer">
                        <span>⚡</span>
                        Smart School Management
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;
