
import { useState } from "react";
import "./App.css";

import Login from "./Component/Login";
import Header from "./Component/Header";
import Sidebar from "./Component/Sidebar";
import Main from "./Component/Main";
import Footer from "./Component/Footer";

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    if (!isLoggedIn) {
        return (
            <Login
                onLogin={() => setIsLoggedIn(true)}
            />
        );
    }

    return (
        <div className="app-container">
            <Sidebar
                onLogout={() => setIsLoggedIn(false)}
            />

            <div className="app-content">
                <Header />

                <Main />

                <Footer />
            </div>
        </div>
    );
}

export default App;
