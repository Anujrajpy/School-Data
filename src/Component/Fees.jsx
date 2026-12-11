
import { useState } from "react";
import "./Fees.css";

function Fees() {
    const [fees, setFees] = useState([
        { id: 1, name: "Rahul Kumar", className: "10th", amount: 15000, status: "Paid" },
        { id: 2, name: "Priya Sharma", className: "9th", amount: 12000, status: "Pending" },
        { id: 3, name: "Aman Singh", className: "8th", amount: 10000, status: "Paid" },
        { id: 4, name: "Neha Verma", className: "10th", amount: 15000, status: "Pending" },
        { id: 5, name: "Rohit Gupta", className: "7th", amount: 9000, status: "Paid" },
        { id: 6, name: "Anjali Raj", className: "9th", amount: 12000, status: "Pending" },
        { id: 7, name: "Vikas Kumar", className: "8th", amount: 10000, status: "Paid" },
        { id: 8, name: "Simran Kaur", className: "10th", amount: 15000, status: "Pending" },
        { id: 9, name: "Karan Malik", className: "7th", amount: 9000, status: "Paid" },
        { id: 10, name: "Pooja Yadav", className: "9th", amount: 12000, status: "Pending" }
    ]);

    const [name, setName] = useState("");
    const [className, setClassName] = useState("");
    const [amount, setAmount] = useState("");
    const [searchText, setSearchText] = useState("");
    const [editId, setEditId] = useState(null);

    function handleAdd() {
        if (!name.trim() || !className.trim() || !amount || Number(amount) <= 0) {
            alert("Please enter valid student details and fee amount.");
            return;
        }

        const newFee = {
            id: Date.now(),
            name: name.trim(),
            className: className.trim(),
            amount: Number(amount),
            status: "Pending"
        };

        setFees((prev) => [newFee, ...prev]);
        resetForm();
    }

    function handleEdit() {
        if (!name.trim() || !className.trim() || !amount || Number(amount) <= 0) {
            alert("Please enter valid student details and fee amount.");
            return;
        }

        setFees((prev) =>
            prev.map((fee) =>
                fee.id === editId
                    ? {
                        ...fee,
                        name: name.trim(),
                        className: className.trim(),
                        amount: Number(amount)
                    }
                    : fee
            )
        );

        resetForm();
    }

    function handleDelete(id) {
        setFees((prev) => prev.filter((fee) => fee.id !== id));

        if (editId === id) {
            resetForm();
        }
    }

    function toggleStatus(id) {
        setFees((prev) =>
            prev.map((fee) =>
                fee.id === id
                    ? {
                        ...fee,
                        status: fee.status === "Paid" ? "Pending" : "Paid"
                    }
                    : fee
            )
        );
    }

    function resetForm() {
        setName("");
        setClassName("");
        setAmount("");
        setEditId(null);
    }

    const filteredFees = fees.filter((fee) =>
        fee.name.toLowerCase().includes(searchText.toLowerCase())
    );

    const paidFees = fees.filter((fee) => fee.status === "Paid");
    const pendingFees = fees.filter((fee) => fee.status === "Pending");

    const totalCollected = paidFees.reduce(
        (total, fee) => total + fee.amount,
        0
    );

    const totalPending = pendingFees.reduce(
        (total, fee) => total + fee.amount,
        0
    );

    return (
        <div className="fees-page">

            <div className="fees-heading">
                <div>
                    <span>FINANCE MANAGEMENT</span>
                    <h1>Fees Management</h1>
                    <p>Track student fee payments and pending balances.</p>
                </div>

                <div className="fees-total-count">
                    Total Records
                    <strong>{fees.length}</strong>
                </div>
            </div>

            <div className="fees-stats">

                <div className="fees-stat-card">
                    <div className="fees-stat-icon blue-icon">💰</div>
                    <div>
                        <p>Total Collected</p>
                        <h2>₹{totalCollected.toLocaleString("en-IN")}</h2>
                    </div>
                </div>

                <div className="fees-stat-card">
                    <div className="fees-stat-icon green-icon">✅</div>
                    <div>
                        <p>Paid Students</p>
                        <h2>{paidFees.length}</h2>
                    </div>
                </div>

                <div className="fees-stat-card">
                    <div className="fees-stat-icon orange-icon">⏳</div>
                    <div>
                        <p>Pending Amount</p>
                        <h2>₹{totalPending.toLocaleString("en-IN")}</h2>
                    </div>
                </div>

                <div className="fees-stat-card">
                    <div className="fees-stat-icon red-icon">📋</div>
                    <div>
                        <p>Pending Students</p>
                        <h2>{pendingFees.length}</h2>
                    </div>
                </div>

            </div>

            <div className="fees-form-panel">
                <h3>{editId ? "Edit Fee Record" : "Add Fee Record"}</h3>

                <div className="fees-form">
                    <input
                        type="text"
                        placeholder="Student Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Class (e.g. 10th)"
                        value={className}
                        onChange={(e) => setClassName(e.target.value)}
                    />

                    <input
                        type="number"
                        min="1"
                        placeholder="Fee Amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                    />

                    <button
                        className="fees-add-btn"
                        onClick={editId ? handleEdit : handleAdd}
                    >
                        {editId ? "Save Changes" : "+ Add Fee"}
                    </button>

                    {editId && (
                        <button
                            className="fees-cancel-btn"
                            onClick={resetForm}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </div>

            <div className="fees-table-panel">

                <div className="fees-table-heading">
                    <div>
                        <h3>Fee Records</h3>
                        <p>Manage student fee details and payment status.</p>
                    </div>

                    <input
                        type="text"
                        placeholder="Search student..."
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
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredFees.length > 0 ? (
                                filteredFees.map((fee, index) => (
                                    <tr key={fee.id}>
                                        <td>{index + 1}</td>
                                        <td className="fees-student-name">{fee.name}</td>
                                        <td>{fee.className}</td>
                                        <td className="fees-amount">
                                            ₹{fee.amount.toLocaleString("en-IN")}
                                        </td>

                                        <td>
                                            <button
                                                className={
                                                    fee.status === "Paid"
                                                        ? "fee-status paid"
                                                        : "fee-status pending"
                                                }
                                                onClick={() => toggleStatus(fee.id)}
                                            >
                                                {fee.status}
                                            </button>
                                        </td>

                                        <td>
                                            <div className="fees-actions">
                                                <button
                                                    className="fees-edit-btn"
                                                    onClick={() => {
                                                        setEditId(fee.id);
                                                        setName(fee.name);
                                                        setClassName(fee.className);
                                                        setAmount(String(fee.amount));
                                                    }}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="fees-delete-btn"
                                                    onClick={() => handleDelete(fee.id)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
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

                <p className="fees-note">
                    Click on Paid or Pending to update payment status.
                </p>

            </div>

        </div>
    );
}

export default Fees;
