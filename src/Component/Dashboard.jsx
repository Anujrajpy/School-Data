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
            time: "Recently",
            color: "blue"
        },
        {
            icon: "👨‍🏫",
            title: "Staff Management",
            description: "Staff information is updated.",
            time: "Recently",
            color: "purple"
        },
        {
            icon: "💰",
            title: "Fee Management",
            description: "Fee records are available.",
            time: "Recently",
            color: "green"
        }
    ];

    return (
        <div className="dashboard">

            {/* Page Heading */}
            <div className="dashboard-heading">
                <div>
                    <p className="dashboard-subtitle">SCHOOL OVERVIEW</p>
                    <h1>Dashboard</h1>
                    <p>Welcome back! Here's what's happening in your school today.</p>
                </div>

                <div className="dashboard-date">
                    <span>📅</span>
                    <div>
                        <small>OVERVIEW</small>
                        <strong>School Dashboard</strong>
                    </div>
                </div>
            </div>

            {/* Statistics */}
            <div className="dashboard-cards">

                <div className="dashboard-card blue">
                    <div className="card-top">
                        <div>
                            <p>Total Students</p>
                            <h2>{totalStudent}</h2>
                        </div>
                        <div className="card-icon">🎓</div>
                    </div>
                    <div className="card-footer">
                        <span>↗</span> Registered students
                    </div>
                </div>

                <div className="dashboard-card purple">
                    <div className="card-top">
                        <div>
                            <p>Total Staff</p>
                            <h2>{totalStaff}</h2>
                        </div>
                        <div className="card-icon">👨‍🏫</div>
                    </div>
                    <div className="card-footer">
                        <span>↗</span> School staff members
                    </div>
                </div>

                <div className="dashboard-card green">
                    <div className="card-top">
                        <div>
                            <p>Present Today</p>
                            <h2>{presentCount}</h2>
                        </div>
                        <div className="card-icon">✓</div>
                    </div>
                    <div className="card-footer">
                        <span>●</span> Students present
                    </div>
                </div>

                <div className="dashboard-card orange">
                    <div className="card-top">
                        <div>
                            <p>Absent Today</p>
                            <h2>{absentCount}</h2>
                        </div>
                        <div className="card-icon">📋</div>
                    </div>
                    <div className="card-footer">
                        <span>●</span> Students absent
                    </div>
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

                        <span className="activity-label">Activity</span>
                    </div>

                    <div className="activity-list">
                        {activities.map((activity, index) => (
                            <div className="activity-item" key={index}>

                                <div className={`activity-icon ${activity.color}`}>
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

                    <div className="welcome-top">
                        <span className="welcome-icon">🏫</span>
                        <span className="welcome-badge">EDUCRM</span>
                    </div>

                    <h2>Welcome to EduCRM</h2>

                    <p>
                        Manage students, staff, attendance and fees
                        from one simple school management dashboard.
                    </p>

                    <div className="welcome-divider"></div>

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