
import React from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";

function Sidebar({ onLogout }) {
    return (
        <aside className="sidebar">

            <div>
                <h2 className="sidebar-logo">🎓 EduCRM</h2>

                <nav className="sidebar-links">
                    <Link to="/">📊 Dashboard</Link>
                    <Link to="/staff">👨‍🏫 Staff</Link>
                    <Link to="/students">👨‍🎓 Student</Link>
                    <Link to="/fees">💰 Fees</Link>
                    <Link to="/reports">📈 Reports</Link>
                </nav>
            </div>

            <div className="sidebar-bottom">
                <div className="sidebar-signature">
                    <p>Developed by</p>
                    <h4>⚡ Anuj Rana</h4>
                </div>

                <button onClick={onLogout}>
                    Log Out
                </button>
            </div>

        </aside>
    );
}

export default Sidebar;
