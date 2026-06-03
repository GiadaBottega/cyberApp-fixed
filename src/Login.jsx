import { useState } from "react";
import "./Login.css";

export default function Login({ onLogin }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [mode, setMode] = useState("login");
    const [errore, setErrore] = useState("");
    const [loading, setLoading] = useState(false);


    async function submit() {
        if (!username.trim() || !password.trim()) {
            setErrore("inserire tutti i cambi");
            return;
        }

        setErrore("");
        setLoading(true);

        const url =
            mode === "login"
                ? "http://localhost:3000/api/login"
                : "http://localhost:3000/api/registrazione";

        try {
            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password })
            });

            const data = await res.json();

            if (!res.ok) {
                setErrore(data.error || "Errore");
                return;
            }

            if (mode === "login") {
                localStorage.setItem("token", data.token);
                onLogin();

            } else {
                alert("Registrazione completata! effettuare il login.");
                setMode("login");
                
            }

        } catch {
            setErrore("errore");

        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login-container">
            <h1>{mode === "login" ? "Login" : "Registrazione"}</h1>

            <div className="box">
                <label>Username</label>
                <br/>
                <input value={username} onChange={(e) => setUsername(e.target.value)}  placeholder="username" autoComplete="username"/>
                <br /><br/>

                <label>Password</label>
                <br/>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password"
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    onKeyDown={(e) => e.key === "Enter" && submit()}/>
                <br /><br/>

                {errore && <p style={{ color: "red" }}>{errore}</p>}

                <button onClick={submit} disabled={loading}>
                    {loading ? "..." : mode === "login" ? "Login" : "Registrati"}
                </button>

                <p style={{
                    cursor: "pointer",
                    textDecoration: "underline",
                    marginTop: "10px"
                }}
                    onClick={() => { setMode(mode === "login" ? "register" : "login"); setErrore(""); }} >
                    {mode === "login" ? "Non hai un account? Registrati" : "Hai già un account? Login"}
                </p>
            </div>
        </div>
    );
}
