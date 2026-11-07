import React from "react";

function Dashboard({ totalStudent = 10, totatalStaff = 3, presentCount = 0, absentCount = 10 }) {
    return (
        <div className="p-4" >
            <h2 style={{ background: "linear-gradient(135deg, #0f172a 0%, #020617 100%)", fontSize: "34px", }} className="text-xl font-bold mb-4">Dashboard Overview</h2>

            <div style={{ marginTop: "20px" }} className="grid grid-cols-2  md:grid-cols-4 gap-4">
                <div className="bg-blue-600 text-white p-4 rounded shadow">
                    <p className="text-sm">Total Students</p>
                    <h3 className="text-2xl font-bold">{totalStudent} </h3>
                    <h4 style={{ backgroundColor: "blue" }}>+ 2 from Last month</h4>
                </div>

                <div className="bg-green-600 text-white p-4 rounded shadow">
                    <p className="text-sm">Total Staff</p>
                    <h3 className="text-2xl font-bold">{totatalStaff}</h3>
                    <h4 style={{ backgroundColor: "green" }}>+ 1 from Last month</h4>
                </div>

                <div className="bg-yellow-500 text-white p-4 rounded shadow">
                    <p className="text-sm">Present Today</p>
                    <h3 className="text-2xl font-bold">{presentCount}</h3>
                </div>

                <div className="bg-red-500 text-white p-4 rounded shadow">
                    <p className="text-sm">Absent Today</p>
                    <h3 className="text-2xl font-bold">{absentCount}</h3>
                </div>

            </div>

            <div style={{ marginTop: "24px", background: "#0f172a", padding: "20px", borderRadius: "10px", border: "1px solid #1e3a8a", boxShadow: "0 0 15px rgba(30, 58, 138, 0.3)" }}>
                <h3 style={{ color: "#60a5fa", margin: "0 0 16px 0", fontSize: "20px",fontWeight:"bold" }}>📌 Recent Activity</h3>

                <p style={{ margin: "8px 0", fontSize: "17px", color: "#d1d5db" }}>🔵 Principal: Dr. Suchi Sharma</p>

                <p style={{ margin: "8px 0", color: "#d1d5db",fontSize:"17px" }}>🟢 Class 10th: 10 Students Loaded</p>

                <p style={{ margin: "8px 0", fontSize: "17px", color: "#d1d5db" }}>🟡 Fees: 5 Paid | 5 Pending</p>
                
                <p style={{ margin: "8px 0", fontSize: "17px", color: "#d1d5db" }}>🟣 Monthly payroll: ₹90,000</p>
            </div>
        </div>
    );
}

export default Dashboard;