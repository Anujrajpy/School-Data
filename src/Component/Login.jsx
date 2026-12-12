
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
    } else if (
      role === "Student" &&
      email === "student@gmail.com" &&
      password === "111111"
    ) {
      onLogin(role);
    } else if (
      role === "Teacher" &&
      email === "teacher@gmail.com" &&
      password === "222222"
    ) {
      onLogin(role);
    } else {
      setError("Invalid email, password or role!");
    }
  }

  return (
    <div className="login-page">

      <div className="login-left">

        <div className="brand-logo">
          <div className="brand-icon">
            <svg viewBox="0 0 48 48" fill="none">
              <rect
                x="3"
                y="3"
                width="42"
                height="42"
                rx="12"
                fill="url(#logoGradient)"
              />
              <path
                d="M14 14H34V19H20V23H31V28H20V35H14V14Z"
                fill="white"
              />
              <defs>
                <linearGradient
                  id="logoGradient"
                  x1="3"
                  y1="3"
                  x2="45"
                  y2="45"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#35B6FF" />
                  <stop offset="1" stopColor="#0879ED" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <h1>Fresher CRM</h1>
        </div>

        <div className="hero-content">

          <h2>
           🖥️ Manage smarter. Connect better. Grow faster.
          </h2>

          <div className="feature-list">

            <div className="feature-item">
              <p>⚙️ Smart Management</p>
            </div>

            <div className="feature-item">
              <p>📊 Business Analytics</p>
            </div>

            <div className="feature-item">
              <p>🛡️ Secure Platform</p>
            </div>

          </div>

        </div>

        <p className="left-footer">
          © 2026 Fresher CRM. All rights reserved.
        </p>

      </div>

      <div className="login-right">

        <div className="login-box">

          <div className="login-logo">🎓</div>

          <h1>EduCRM</h1>

          <p className="login-subtitle">
            School Management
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
                placeholder="name@example.com"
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

    </div>
  );
}

export default Login;
