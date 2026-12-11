/* 
=====================================================
MASTER REVISION: Sab Kuch Ek Hi Code Me!
=====================================================
1. Toggle (Dark/Light Mode) -> if-else
2. Input Typing              -> e.target.value
3. Add Item with Limit       -> if-else + [...list]
4. Delete Item               -> .filter() + if-else
=====================================================
*/

import { useState } from "react";

function MasterApp() {
  // 1. STATES
  const [students, setStudents] = useState(["Amit", "Rahul"]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // 👉 1. TOGGLE LOGIC (Dark/Light mode)
  function handleThemeToggle() {
    if (darkMode === false) {
      setDarkMode(true);
    } else {
      setDarkMode(false);
    }
  }

  // 👉 2. INPUT TYPING LOGIC
  function handleInputChange(e) {
    setText(e.target.value);
  }

  // 👉 3. ADD LOGIC WITH LIMIT (if-else)
  function handleAddStudent() {
    // Check 1: Khali toh nahi hai?
    if (text === "") {
      setError("Naam likhna zaroori hai!");
    } 
    // Check 2: Class full toh nahi hai (Max 4)?
    else if (students.length >= 4) {
      setError("Class Full ho chuki hai (Max 4)!");
    } 
    // Sab sahi hai toh Add karo:
    else {
      setStudents([text, ...students]); // Naya aage joda, purana piche
      setText("");                      // Input khali kiya
      setError("");                     // Error hataya
    }
  }

  // 👉 4. DELETE LOGIC (.filter + if-else)
  function handleDeleteStudent(studentName) {
    const result = students.filter((item) => {
      if (item === studentName) {
        return false; // Jisko hatana hai -> false
      } else {
        return true;  // Baki sab ko rakhna hai -> true
      }
    });

    setStudents(result); // State update!
  }

  // UI (HTML RETURN)
  return (
    <div style={{
      padding: "20px",
      minHeight: "100vh",
      backgroundColor: darkMode ? "#111827" : "#f3f4f6",
      color: darkMode ? "#ffffff" : "#000000",
      fontFamily: "sans-serif"
    }}>
      {/* 1. Theme Button */}
      <button onClick={handleThemeToggle} style={{ marginBottom: "15px" }}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <h2>🎓 Student Manager (Total: {students.length} / 4)</h2>

      {/* 2. Input Box & Add Button */}
      <input 
        type="text" 
        placeholder="Student ka naam likho"
        value={text}
        onChange={handleInputChange}
        style={{ padding: "6px 10px" }}
      />
      <button onClick={handleAddStudent} style={{ marginLeft: "8px", padding: "6px 12px" }}>
        Add Student
      </button>

      {/* Error Message */}
      {error && <p style={{ color: "red", marginTop: "8px" }}>{error}</p>}

      {/* 3. List with Delete Button */}
      <ul style={{ marginTop: "15px" }}>
        {students.map((name, index) => (
          <li key={index} style={{ margin: "8px 0" }}>
            <span style={{ fontSize: "16px", fontWeight: "bold" }}>{name}</span>
            <button 
              onClick={() => handleDeleteStudent(name)} 
              style={{ marginLeft: "15px", color: "red", cursor: "pointer" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MasterApp;