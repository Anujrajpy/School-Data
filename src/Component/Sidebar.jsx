import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar({ onLogout }) {
    return (
        <aside className="sidebar">

            <div className="sidebar-top">
                <h2 className="sidebar-logo">
                    🎓 EduCRM
                </h2>

                <nav className="sidebar-links">

                    <NavLink to="/" end>
                        <span>📊</span> Dashboard
                    </NavLink>

                    <NavLink to="/staff">
                        <span>👨‍🏫</span> Staff
                    </NavLink>

                    <NavLink to="/students">
                        <span>👨‍🎓</span> Students
                    </NavLink>

                    <NavLink to="/fees">
                        <span>💰</span> Fees
                    </NavLink>

                    <NavLink to="/reports">
                        <span>📈</span> Reports
                    </NavLink>

                </nav>
            </div>

            <div className="sidebar-bottom">

                <div className="sidebar-signature">
                    <p>Developed by</p>
                    <h4>⚡ Anuj Rana</h4>
                </div>

                <button
                    className="sidebar-logout"
                    onClick={onLogout}
                >
                    <span>↪</span> Log Out
                </button>

            </div>

        </aside>
    );
}

export default Sidebar;