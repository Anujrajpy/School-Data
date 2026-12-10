import React, { useState } from 'react'

function Login({ onLogin }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [role, setRole] = useState("")


  const handleSubmit = (e) => {
    e.preventDefault()
    setError("");
    if (role === "Admin" && email === "admin@gmail.com" && password === "000000") {
      onLogin(role);
    } else if (role === "Student" && email === "student@gmail.com" && password === "111111") {
      onLogin(role);
    } else if (role === "Teacher" && email === "teacher@gmail.com" && password === "222222") {
      onLogin(role);
    } else {
      setError("Email Rong!");
    }
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", alignItems: "center", justifyContent: "center", backgroundColor: "black", color: "white", overflow: "hidden" }} >
      <h2 style={{ fontSize: "60px", marginBottom: "30px", fontWeight: "bold" }}>
        Login
      </h2>
      {error && (
        <p style={{ color: "#ef4444", fontSize: "12px", marginBottom: "12px", textAlign: "center", backgroundColor: "#fef2f2", padding: "6px", borderRadius: "4px" }}>{error}</p>
      )}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <input value={email} onChange={(e) => setEmail(e.target.value)} style={{ color: "white", borderRadius: "16px", display: "flex", flex: 1, padding: "14px", paddingLeft: "16px", fontSize: "18px", width: "300px" }} type="text" placeholder="Email.admin@school.com" />

        <input value={password} onChange={(e) => { setPassword(e.target.value) }} style={{ color: "white", borderRadius: "9999px", padding: "14px", paddingLeft: "16px", fontSize: "18px", width: "300px" }} type="Password" placeholder="012345" />

        <select value={role} onChange={(s) => setRole(s.target.value)} style={{ color: "black", backgroundColor: "white", padding: "8px", borderRadius: "24px", width: "100", outline: "none" }}>
          <option value="" disabled>...Select...</option>
          <option value="Admin">Admin</option>
          <option value="Teacher">Teacher</option>
          <option value="Student">Student</option>
        </select>

        <button
          style={{ backgroundColor: "#eff6ff", color: "black", borderLeft: "4px solid", borderRadius: "16px", paddingTop: "4px", paddingBottom: "4px", margin: "12px" }}
          onMouseEnter={(e) => { e.target.style.backgroundColor = "#60a5fa" }}
          onMouseLeave={(e) => { e.target.style.backgroundColor = "#eff6ff" }}
          type="submit ">Login</button>
      </form>
    </div>
  )
}

export default Login