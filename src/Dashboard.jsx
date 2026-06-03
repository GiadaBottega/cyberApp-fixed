import { useEffect, useState } from "react";
import "./Dashboard.css";

export default function Dashboard({ setPage }) {
    const [user, setUser] = useState("");
    const [inScadenza, setInScadenza] = useState([]);
    const [girato, setGirato] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            return;
        }

        fetch("http://localhost:3000/api/me", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(r => r.json())
            .then(d => setUser(d.user.username))
            .catch(err => console.error(err));

        const oggi = new Date().toISOString().split("T")[0];

        fetch("http://localhost:3000/api/attivita", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(r => r.json())
            .then(data => {
                const scadenti = data.filter(a => a.scadenza === oggi && !a.completata);
                setInScadenza(scadenti);
            });
    }, []);

    return (
        <div className="dashboard">
            <h1>Benvenuto {user || "utente"}</h1>
            <br></br><br></br><br></br><br></br>
            <div className={`card ${girato ? "girata" : ""}`} onClick={() => setGirato(!girato)}>

                <div className="faccia fronte">
                    <div className="widget-header">
                        <h3 style={{ fontWeight: "bold", color: "black" }}>in scadenza oggi</h3>
                    </div>
                    <div className="widget-lista">
                        {inScadenza.length === 0 ? (
                            <p className="nessuna">nessuna attività in scadenza</p>
                        ) : (
                            inScadenza.map(a => (
                                <div key={a.id} className={`widget-item priorita-${a.priorita}`}>
                                    <span className="widget-titolo">{a.titolo}</span>
                                    <span className={`tag tag-${a.priorita}`}>{a.priorita}</span>
                                </div>
                            ))
                        )}
                    </div>
                    <p className="hint">tocca per girare</p>
                </div>

                <div className="faccia retro">
                    <p>Vuoi gestire le tue attività?</p>
                    <button className="widget-btn" onClick={(e) => {e.stopPropagation(); setPage("attivita");}}> vai alle attività </button>
                    <p className="hint">tocca per ritornare</p>
                </div>


            </div>

        </div>

    ); 
}