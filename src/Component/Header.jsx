import React from "react";
import "./Header.css";

function Header() {
    return (
        <header className="header">
            <div className="header-left">
                <span className="header-tag">SCHOOL MANAGEMENT</span>
                <h1>EduCRM Dashboard</h1>
                <p>Welcome to your School Management System</p>
            </div>

            <div className="header-profile">
                <div className="profile-icon">👨‍💼</div>
                <div className="profile-info">
                    <h4>Admin</h4>
                    <p>Administrator</p>
                </div>
                <span className="profile-status"></span>
            </div>
        </header>
    );
}

export default Header;
