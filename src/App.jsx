
import { Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import "./App.css";

import StaffList from "./Component/StaffList";
import Student from "./Component/Student";
import Login from "./Component/Login";
import Dashboard from "./Component/Dashboard/Dashboard";
import Fees from "./Component/Fees";
import Report from "./Component/Reports";
import Reports from "./Component/Reports";

function App() {

  const [isLoggendIn, setLoggendIn] = useState(false);

  if (!isLoggendIn) {
    return <Login onLogin={() => setLoggendIn(true)} />;
  }

  const principal = {
    name: "Dr.Suchi Sharma",
    Qualification: "M.Ed",
    Experience: 20,
  };

  return (

    <div style={{
      position: "relative",
      width: "100%",
      height: "100vh",
      overflow: "hidden",
      display: "flex",
      background: "#0b1329",
      color: "white",
      fontFamily: "sans-serif"
    }}>

      <nav style={{
        width: "200px",
        height: "100vh",
        background: "#030712",
        borderRight: "1px solid #1f2937",
        padding: "24px 16px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxSizing: "border-box",
        position: "sticky",
        top: 0,
        flexShrink: 0,
      }}>

        <div>
          <h2 style={{
            fontSize: "18px",
            fontWeight: "bold",
            color: "#60a5fa",
            margin: "0 0 24px 8px"
          }}>
            🎓 EduCRM
          </h2>

          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}>

            <Link to="/" style={{
              background: "linear-gradient(135deg, #0f172a 0%, #020617 100%)",
              color: "#d1d5db",
              textDecoration: "none",
              padding: "8px 12px",
              borderRadius: "6px",
              fontSize: "14px",
              fontWeight: "500",
              display: "block"
            }}>
              📊 Dashboard
            </Link>

            <Link to="/staff" style={{
              background: "linear-gradient(135deg, #0f172a 0%, #020617 100%)",
              color: "#d1d5db",
              textDecoration: "none",
              padding: "8px 12px",
              borderRadius: "6px",
              fontSize: "14px",
              fontWeight: "500",
              display: "block"
            }}>
              👨‍🏫 Staff
            </Link>

            <Link to="/students" style={{
              background: "linear-gradient(135deg, #0f172a 0%, #020617 100%)",
              color: "#d1d5db",
              textDecoration: "none",
              padding: "8px 12px",
              borderRadius: "6px",
              fontSize: "14px",
              fontWeight: "500",
              display: "block"
            }}>
              👨‍🎓 Student
            </Link>

            <Link to="/fees" style={{
              background: "linear-gradient(135deg, #0f172a 0%, #020617 100%)",
              color: "#d1d5db",
              textDecoration: "none",
              padding: "8px 12px",
              borderRadius: "6px",
              fontSize: "14px",
              fontWeight: "500",
              display: "block"
            }}>
              💰 Fees
            </Link>

            <Link to="/reports" style={{
              background: "linear-gradient(135deg, #0f172a 0%, #020617 100%)",
              color: "#d1d5db",
              textDecoration: "none",
              padding: "8px 12px",
              borderRadius: "6px",
              fontSize: "14px",
              fontWeight: "500",
              display: "block"
            }}>
              📈 Reports
            </Link>

          </div>
        </div>

        {/* Signature */}
        <div style={{
          background: "linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)",
          border: "1px solid #3b82f6",
          borderRadius: "8px",
          padding: "10px",
          marginBottom: "12px",
          marginTop: "14px",
          textAlign: "center",
          boxShadow: "0 0 10px rgba(59, 130, 246, 0.2)"
        }}>

          <p style={{
            margin: 0,
            fontSize: "7px",
            color: "#93c5fd",
            textTransform: "uppercase",
            letterSpacing: "1px",
            fontWeight: "600"
          }}>
            Developed by
          </p>

          <h4 style={{
            margin: "3px 0 0 0",
            fontSize: "14px",
            color: "#ffffff",
            fontWeight: "bold"
          }}>
            ⚡ Anuj Rana
          </h4>

        </div>

        <button
          onClick={() => setLoggendIn(false)}
          style={{
            width: "100%",
            background: "#ef4444",
            color: "white",
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "13px"
          }}
        >
          Log Out
        </button>

      </nav>

      <div style={{
        flex: "1",
        height: "100vh",
        overflow: "auto",
        padding: "24px",
        boxSizing: "border-box",
        colorScheme: "dark"
      }}>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/staff" element={<StaffList />} />
          <Route path="/students" element={<Student />} />
          <Route path="/fees" element={<Fees />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>

      </div>

    </div>
  );
}

export default App;
