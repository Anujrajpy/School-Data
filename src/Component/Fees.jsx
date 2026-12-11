
import { useState } from "react";
import "./Fees.css";

function Fees() {
    const [feesData, setFeesData] = useState([
        { id: 1, name: "Amit Tiyagi", class: "10th", amount: "15000", status: "Paid" },
        { id: 2, name: "Anmol Rana", class: "7th", amount: "10000", status: "Pending" },
        { id: 3, name: "Pankaj Kumar", class: "7th", amount: "10000", status: "Paid" },
        { id: 4, name: "Amit Pandit", class: "10th", amount: "15000", status: "Pending" },
        { id: 5, name: "Vikash Kumar", class: "8th", amount: "12000", status: "Pending" },
        { id: 6, name: "Mohan", class: "8th", amount: "12000", status: "Paid" },
        { id: 7, name: "Ram Sharma", class: "9th", amount: "14000", status: "Pending" },
        { id: 8, name: "Vinit", class: "9th", amount: "14000", status: "Pending" },
        { id: 9, name: "Om Sharma", class: "10th", amount: "15000", status: "Paid" },
        { id: 10, name: "Sagar Malik", class: "10th", amount: "15000", status: "Paid" }
    ]);

    const [searchText, setSearchText] = useState("");

    const toggleFeesStatus = (id) => {
        const update = feesData.map((s) => {
            if (s.id === id) {
                const newState = s.status === "Paid" ? "Pending" : "Paid";
                return { ...s, status: newState };
            }

            return s;
        });

        setFeesData(update);
    };

    const paidCount = feesData.filter((f) => f.status === "Paid").length;
    const pendingCount = feesData.length - paidCount;

    const totalFees = feesData.reduce(
        (total, s) => total + Number(s.amount),
        0
    );

    const collectedFees = feesData
        .filter((s) => s.status === "Paid")
        .reduce((total, s) => total + Number(s.amount), 0);

    const pendingFees = totalFees - collectedFees;

    const filteredFees = feesData.filter((s) =>
        `${s.name} ${s.class}`.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
        <div className="fees-page">

            <div className="fees-header">
                <div>
                    <span className="fees-label">FINANCE MANAGEMENT</span>
                    <h2>Fees Management</h2>
                    <p>Manage student fees and payment records</p>
                </div>

                <div className="fees-total-badge">
                    <span>Total Records</span>
                    <strong>{feesData.length}</strong>
                </div>
            </div>

            <div className="fees-stats">

                <div className="fees-stat-card total-fees">
                    <div>
                        <p>Total Fees</p>
                        <h3>₹{totalFees.toLocaleString("en-IN")}</h3>
                    </div>
                    <span>💰</span>
                </div>

                <div className="fees-stat-card collected-fees">
                    <div>
                        <p>Collected Fees</p>
                        <h3>₹{collectedFees.toLocaleString("en-IN")}</h3>
                    </div>
                    <span>✅</span>
                </div>

                <div className="fees-stat-card pending-fees">
                    <div>
                        <p>Pending Fees</p>
                        <h3>₹{pendingFees.toLocaleString("en-IN")}</h3>
                    </div>
                    <span>⌛</span>
                </div>

                <div className="fees-stat-card paid-students">
                    <div>
                        <p>Paid Students</p>
                        <h3>{paidCount} / {feesData.length}</h3>
                    </div>
                    <span>🎓</span>
                </div>

            </div>

            <div className="fees-summary">
                <div className="summary-item">
                    <span className="summary-dot paid-dot"></span>
                    <p>Paid Students</p>
                    <strong>{paidCount}</strong>
                </div>

                <div className="summary-item">
                    <span className="summary-dot pending-dot"></span>
                    <p>Pending Students</p>
                    <strong>{pendingCount}</strong>
                </div>
            </div>

            <div className="fees-table-panel">

                <div className="fees-table-heading">
                    <div>
                        <h3>Student Fee Records</h3>
                        <p>View and update student payment status</p>
                    </div>

                    <span>{filteredFees.length} Records</span>
                </div>

                <div className="fees-search">
                    <span>🔍</span>
                    <input
                        type="text"
                        placeholder="Search by student name or class..."
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />
                </div>

                <div className="fees-table-wrapper">
                    <table className="fees-table">

                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Student Name</th>
                                <th>Class</th>
                                <th>Fee Amount</th>
                                <th>Payment Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredFees.length > 0 ? (
                                filteredFees.map((s, index) => (
                                    <tr key={s.id}>
                                        <td>{index + 1}</td>

                                        <td>
                                            <div className="fee-student-name">
                                                <span className="fee-avatar">
                                                    {s.name.charAt(0)}
                                                </span>
                                                <strong>{s.name}</strong>
                                            </div>
                                        </td>

                                        <td>
                                            <span className="fee-class">
                                                Class {s.class}
                                            </span>
                                        </td>

                                        <td className="fee-amount">
                                            ₹{Number(s.amount).toLocaleString("en-IN")}
                                        </td>

                                        <td>
                                            <span className={`fee-status ${s.status === "Paid" ? "fee-paid" : "fee-pending"}`}>
                                                {s.status}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className={`fee-action-btn ${s.status === "Paid" ? "make-pending" : "make-paid"}`}
                                                onClick={() => toggleFeesStatus(s.id)}
                                            >
                                                {s.status === "Paid" ? "Mark Pending" : "Mark Paid"}
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="fees-empty">
                                        No fee records found.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>

            </div>

        </div>
    );
}

export default Fees;
