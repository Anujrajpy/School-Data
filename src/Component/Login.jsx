
import React, { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");
    const [error, setError] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        setError("");

        if (
            role === "Admin" &&
            email === "admin@gmail.com" &&
            password === "000000"
        ) {
            onLogin(role);
        }
        else if (
            role === "Student" &&
            email === "student@gmail.com" &&
            password === "111111"
        ) {
            onLogin(role);
        }
        else if (
            role === "Teacher" &&
            email === "teacher@gmail.com" &&
            password === "222222"
        ) {
            onLogin(role);
        }
        else {
            setError("Invalid email, password or role!");
        }
    }

    return (
        <div className="login-page">

            <div className="login-box">

                <div className="login-logo">
                    🎓
                </div>

                <h1>EduCRM</h1>

                <p className="login-subtitle">
                    School Management System
                </p>

                <div className="login-heading">
                    <h2>Welcome Back!</h2>
                    <p>Please login to your account</p>
                </div>

                {error && (
                    <div className="login-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="login-input-group">
                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="login-input-group">
                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="login-input-group">
                        <label>Select Role</label>

                        <select
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            required
                        >
                            <option value="" disabled>
                                Select your role
                            </option>

                            <option value="Admin">Admin</option>
                            <option value="Teacher">Teacher</option>
                            <option value="Student">Student</option>
                        </select>
                    </div>

                    <button type="submit" className="login-button">
                        Login to Dashboard →
                    </button>

                </form>

                <div className="login-footer">
                    © 2026 EduCRM. All Rights Reserved.
                </div>

            </div>

        </div>
    );
}

export default Login;
