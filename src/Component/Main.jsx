
import React from "react";
import { Routes, Route } from "react-router-dom";

import Dashboard from "./Dashboard";
import StaffList from "./StaffList";
import Student from "./Student";
import Fees from "./Fees";
import Reports from "./Reports";

import "./Main.css";

function Main() {
    return (
        <main className="main-content">
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/staff" element={<StaffList />} />
                <Route path="/students" element={<Student />} />
                <Route path="/fees" element={<Fees />} />
                <Route path="/reports" element={<Reports />} />
            </Routes>
        </main>
    );
}

export default Main;
