
import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar({ onLogout }) {
    return (
        <aside className="sidebar">
            <div>
                <h2 className="sidebar-logo">🎓 EduCRM</h2>

                <nav className="sidebar-links">
                    <NavLink to="/" end>📊 Dashboard</NavLink>
                    <NavLink to="/staff">👨‍🏫 Staff</NavLink>
                    <NavLink to="/students">👨‍🎓 Student</NavLink>
                    <NavLink to="/fees">💰 Fees</NavLink>
                    <NavLink to="/reports">📈 Reports</NavLink>
                </nav>
            </div>

            <div className="sidebar-bottom">
                <div className="sidebar-signature">
                    <p>Developed by</p>
                    <h4>⚡ Anuj Rana</h4>
                </div>

                <button onClick={onLogout}>Log Out</button>
            </div>
        </aside>
    );
}

export default Sidebar;
