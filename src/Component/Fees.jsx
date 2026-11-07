import React, { useState } from "react";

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
        { id: 10, name: "Sagar Malik", class: "10th", amount: "15000", status: "Paid" },
    ]);

    const toggleFeesStatus = (id) => {
        const Update = feesData.map((s) => {
            if (s.id === id) {
                let newState = "";
                if (s.status === "Paid") {
                    newState = "Pending";
                } else {
                    newState = "Paid";
                }
                return { ...s, status: newState };
            }
            return s;
        });

        setFeesData(Update);
    };


    const paidCount = feesData.filter((f) => f.status === "Paid").length;
    const pendingCount = feesData.length - paidCount;

    return (
     <div style={{   color: "#ffffff", padding: "24px", borderRadius: "12px", boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.5)", border: "1px solid #1f2937" }}>
      <h2 style={{background: "linear-gradient(135deg, #0f172a 0%, #020617 100%)",}} className="text-xl font-bold mb-2">Fees Management</h2>
      <p   className="text-sm text-gray-300">
                Paid: <span className="text-green-500 font-bold">{paidCount}</span> |
                Pending: <span className="text-red-500 font-bold ml-1">{pendingCount}</span>
            </p>


            <table className="w-full text-left border-collapse mt-4 text-white">

                <thead>
                    <tr className="border-b border-gray-600 text-gray-300 text-sm">
                        <th className="p-2">#</th>
                        <th className="p-2">Name</th>
                        <th className="p-2">Class</th>
                        <th className="p-2">Amount</th>
                        <th className="p-2">Status</th>
                        <th className="p-2">Action</th>
                    </tr>
                </thead>

                
                <tbody>
                    {feesData.map((s, index) => (
                        <tr key={s.id} className="border-b border-gray-800">
                            <td className="p-2 text-gray-400">{index + 1}</td>
                            <td className="p-2 font-medium">{s.name}</td>
                            <td className="p-2">{s.class}</td>
                            <td className="p-2 text-yellow-400 font-semibold">₹{s.amount}</td>
                            <td className="p-2">
                                <span
                                    className={`px-2 py-0.5 rounded text-xs font-semibold ${s.status === "Paid" ? "bg-green-600 text-white" : "bg-red-500 text-white"
                                        }`}
                                >
                                    {s.status}
                                </span>
                            </td>
                            <td className="p-2">
                                <button
                                    onClick={() => toggleFeesStatus(s.id)}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded text-xs"
                                >
                                    Change Status
                                </button>
                            </td>
                        </tr>    
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Fees;