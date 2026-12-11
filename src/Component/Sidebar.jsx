
import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar({ onLogout }) {
    return (
        <aside className="sidebar">
            <div>
                <div className="sidebar-brand">
                    <div className="sidebar-logo-icon">🎓</div>
                    <div>
                        <h2>EduCRM</h2>
                        <p>School Portal</p>
                    </div>
                </div>

                <p className="sidebar-menu-title">MAIN MENU</p>

                <nav className="sidebar-links">
                    <NavLink to="/" end>📊 <span>Dashboard</span></NavLink>
                    <NavLink to="/staff">👨‍🏫 <span>Staff</span></NavLink>
                    <NavLink to="/students">👨‍🎓 <span>Students</span></NavLink>
                    <NavLink to="/fees">💰 <span>Fees</span></NavLink>
                    <NavLink to="/reports">📈 <span>Reports</span></NavLink>
                </nav>
            </div>

            <div className="sidebar-bottom">
                <div className="sidebar-signature">
                    <p>Developed by</p>
                    <h4>⚡ Anuj Rana</h4>
                </div>

                <button onClick={onLogout}>
                    ↪ Log Out
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;
