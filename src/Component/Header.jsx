
import React from "react";
import "./Header.css";

function Header() {
    return (
        <header className="header">
            <div className="header-left">
                <h1>EduCRM Dashboard</h1>
                <p>Welcome to your School Management System</p>
            </div>

            <div className="header-profile">
                <div className="profile-icon">👤</div>
                <div>
                    <h4>Admin</h4>
                    <p>Administrator</p>
                </div>
            </div>
        </header>
    );
}

export default Header;
