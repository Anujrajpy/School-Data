import React, { useState } from 'react'

function Reports({ totalSalary = "90000", AveregeSalary = "30000", HightstSalary = "40000" }) {
    const [isOpen, setIsOpen] = useState(false)
    const [tName, setTName] = useState("")
    const [tSalary, setTSalary] = useState("")
    const [tStudent, setTStudent] = useState("")


    const [teachers, setTeacher] = useState([
        { id: 1, name: "Amit Tiyagi", subject: "Maths", students: 12, salary: 40000, efficiency: 0.5 },
        { id: 2, name: "Neha Singh", subject: "Hindi", students: 15, salary: 30000, efficiency: 0.5 },
        { id: 3, name: "Raj Sir", subject: "Biology", students: 8, salary: 20000, efficiency: 0.4 },
    ])

    function handleAddReport() {
        if (!tName.trim()) return;
        const newTeacher = { id: Date.now(), name: tName, salary: tSalary, students: tStudent, subject: "Genral", efficiency: 0.5 };

        setTeacher([newTeacher, ...teachers]);
        setIsOpen(false);
        setTName("");
        setTStudent("");
        setTSalary("");
    };
    return (
        <div style={{ padding: 30, minHeight: "100vh", fontFamily: "Arial" }}>
            <div style={{ marginBottom: 30 }}>
                <h1 style={{ background: "linear-gradient(135deg, #0f172a 0%, #020617 100%)", fontSize: 32, margin: 0, color: "#111", backgroundColor: "", color: "white", fontWeight: "bold" }}>Teachers Salaries
                    <button style={{
                        backgroundColor: "#1e293b",
                        color: "#60a5fa",
                        border: "1px solid #3b82f6",
                        padding: "8px 16px",
                        marginLeft: "30vw", marginBottom: "12px",
                        borderRadius: "8px",
                        fontSize: "13px",
                        fontWeight: "bold",
                        cursor: "pointer",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
                    }} onClick={() => setIsOpen(true)}>Export</button>
                </h1>

                <h2 style={{ fontSize: 16, backgroundColor: "white", fontWeight: "normal", background: "linear-gradient(135deg, #0f172a 0%, #020617 100%)", color: "white", marginTop: 5 }}>
                    Calculate And Manage Teacher Compensation
                </h2>
            </div>

            <div style={{ display: "flex", gap: 20 }}>

                <div style={{ flex: 1, border: "1px solid #ddd", borderRadius: 10, padding: 20 }}>
                    <h3 style={{ margin: 0, fontSize: 16, color: "white" }}>Total Salary</h3>
                    <p style={{ fontSize: 30, fontWeight: "bold", margin: "10px 0 5px 0", color: "white" }}>{totalSalary}</p>
                    <span style={{ fontSize: 14, color: "#aaa" }}>Monthly payroll</span>
                </div>

                <div style={{ flex: 1, border: "1px solid #ddd", borderRadius: 10, padding: 20 }}>
                    <h3 style={{ margin: 0, fontSize: 16, color: "white" }}>Average Salary</h3>
                    <p style={{ fontSize: 30, fontWeight: "bold", margin: "10px 0 5px 0", color: "white" }}>{AveregeSalary}</p>
                    <span style={{ fontSize: 14, color: "#aaa" }}>Per teacher</span>
                </div>

                <div style={{ flex: 1, border: "1px solid #ddd", borderRadius: 10, padding: 20 }}>
                    <h3 style={{ margin: 0, fontSize: 16, color: "white" }}>Highest Salary</h3>
                    <p style={{ fontSize: 30, fontWeight: "bold", margin: "10px 0 5px 0", color: "white" }}>{HightstSalary}</p>
                    <span style={{ fontSize: 14, color: "#aaa" }}>Top earner</span>
                </div>

            </div>

            <br />
            <div style={{ border: "2px solid #d1d5db", color: "black", padding: 20 }}>
                <h2 style={{ background: "linear-gradient(135deg, #0f172a 0%, #020617 100%)", margin: "0 0 20px 0", color: "white" }}>Teacher Salary Detail</h2>
                {teachers.map((teacher) => (
                    <div
                        key={teacher.id}
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            border: "1px solid #ddd",
                            borderRadius: 10,
                            padding: 20,
                            marginBottom: 15,
                        }}
                    >
                        <div style={{ display: "flex", alignItems: "center", gap: 15 }}>
                            <div
                                style={{
                                    width: 56,
                                    height: 56,
                                    borderRadius: "50%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: 24,
                                }}
                            >
                                👨‍🏫
                            </div>

                            <div>
                                <h3 style={{ margin: 0, fontSize: 20, color: "white" }}>{teacher.name}</h3>
                                <p style={{ margin: "4px 0", color: "#ddd", fontSize: 17 }}>{teacher.subject}</p>
                                <span style={{ color: "#aaa", fontSize: 14 }}>{teacher.students} students</span>
                            </div>
                        </div>


                        <div style={{ textAlign: "right" }}>
                            <h3 style={{ margin: 0, fontSize: 22, color: "white" }}>{teacher.salary}</h3>
                            <p style={{ margin: "4px 0 8px 0", color: "#ddd" }}>per month</p>
                            <span
                                style={{
                                    border: "1px solid #ddd",
                                    borderRadius: 20,
                                    padding: "3px 12px",
                                    fontSize: 14,
                                    fontWeight: "bold",
                                    color: "white",
                                }}
                            >
                                {teacher.efficiency} efficiency
                            </span>
                        </div>

                    </div>
                ))}
            </div>
            {isOpen && (
                <div style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100vw",
                    height: "100vh",
                    background: "rgba(0, 0, 0, 0.7)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    zIndex: 1000
                }}>
                    {<div style={{ background: "#1f2937", padding: "16px", borderRadius: "10px", width: "280px", color: "white", border: "1px solid #374151" }}>
                        <h3 style={{ margin: "0 0 12px 0", fontSize: "16px", textAlign: "center" }}>Add Salary Record</h3>
                        <input
                            style={{ width: "100%", padding: "6px 10px", marginBottom: "8px", borderRadius: "6px", border: "1px solid gray", color: "black", background: "white", outline: "none", fontSize: "13px", boxSizing: "border-box" }}
                            placeholder="Teacher Name"
                            value={tName}
                            onChange={(e) => setTName(e.target.value)}
                        />
                        <input
                            style={{ width: "100%", padding: "6px 10px", marginBottom: "8px", borderRadius: "6px", border: "1px solid gray", color: "black", background: "white", outline: "none", fontSize: "13px", boxSizing: "border-box" }}
                            placeholder="Salary (e.g. 40000)"
                            type="number"
                            value={tSalary}
                            onChange={(e) => setTSalary(e.target.value)}
                        />
                        <input
                            style={{ width: "100%", padding: "6px 10px", marginBottom: "12px", borderRadius: "6px", border: "1px solid gray", color: "black", background: "white", outline: "none", fontSize: "13px", boxSizing: "border-box" }}
                            placeholder="Students Count"
                            type="number"
                            value={tStudent}
                            onChange={(e) => setTStudent(e.target.value)}
                        />
                        <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
                            <button
                                onClick={() => setIsOpen(false)}
                                style={{ background: "#4b5563", color: "white", padding: "5px 12px", borderRadius: "4px", border: "none", cursor: "pointer", fontSize: "12px" }}
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleAddReport}
                                style={{ background: "#16a34a", color: "white", padding: "5px 14px", borderRadius: "4px", border: "none", cursor: "pointer", fontSize: "12px", fontWeight: "bold" }}
                            >
                                Save
                            </button>
                        </div>
                    </div>}
                </div>
            )}
        </div>
    )
}

export default Reports