
import { useState } from "react";
import "./App.css";

import Login from "./Component/Login";
import Header from "./Component/Header";
import Sidebar from "./Component/Sidebar";
import Main from "./Component/Main";
import Footer from "./Component/Footer";

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleLogin = () => {
        setIsLoggedIn(true);
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
    };

    if (!isLoggedIn) {
        return <Login onLogin={handleLogin} />;
    }

    return (
        <div className="app-container">
            <Sidebar onLogout={handleLogout} />

            <div className="app-content">
                <Header />

                <main className="app-main">
                    <Main />
                </main>

                <Footer />
            </div>
        </div>
    );
}

export default App;
