import { useState, useEffect } from "react";
import "./App.css";

import Login from "./Login";
import Attivita from "./Attivita";
import Calendario from "./Calendario";
import Dashboard from "./Dashboard";

export default function App() {
    const [page, setPage] = useState("dashboard");
    const [auth, setAuth] = useState(null);
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            setChecking(false);
            return;
        }

        fetch("http://localhost:3000/api/me", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        .then((r) => {

            if (r.ok) {
                setAuth(token);
            } else {
                localStorage.removeItem("token");
            }
        })

        .catch(() => localStorage.removeItem("token"))
        .finally(() => setChecking(false));

    }, []);

    function handleLogin() {
        setAuth(localStorage.getItem("token"));
        setPage("dashboard");
    }

    function logout() {
        localStorage.removeItem("token");
        setAuth(null);
    }

    if (checking) {
        return <div style={{ padding: "20px" }}>caricamento</div>;
    }

    if (!auth) {
        return <Login onLogin={handleLogin} />;
    }

    return (
        <div className="app">
            <nav>
                <button onClick={() => setPage("dashboard")}>dashboard</button>
                <button onClick={() => setPage("attivita")}>attività</button>
                <button onClick={() => setPage("calendario")}>calendario</button>
                <button onClick={logout}>logout</button>
            </nav>
          
            <main className="content">

                {page === "dashboard" && <Dashboard setPage={setPage} />}
                {page === "attivita" && <Attivita />}
                {page === "calendario" && <Calendario />}
        
            </main>
        </div>
    );
}