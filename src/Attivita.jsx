import { useEffect, useState } from "react";
import "./Attivita.css";

export default function Attivita() {
    const [lista, setLista] = useState([]);
    const [titolo, setTitolo] = useState("");
    const [priorita, setPriorita] = useState("media");
    const [descrizione, setDescrizione] = useState("");
    const [scadenza, setScadenza] = useState("");
    const [errore, setErrore] = useState("");

    const token = localStorage.getItem("token");

    const load = async () => {
        const res = await fetch("http://localhost:3000/api/attivita", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (!res.ok)
            return;

        const data = await res.json();
        setLista(data);
    };

    useEffect(() => { load(); }, []);

    async function add() {

        if (!titolo.trim()) {
            setErrore("Il titolo è obbligatorio");
            return;
        }
        setErrore("");

        const res = await fetch("http://localhost:3000/api/attivita", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ titolo, priorita, descrizione, scadenza })
        });

        if (!res.ok) {
            setErrore("Errore durante l'aggiunta");
            return;
        }

        setTitolo("");
        setDescrizione("");
        setPriorita("media");
        setScadenza("");
        load();
    }

    /*async function termina(id) {
        await fetch(`http://localhost:3000/api/attivita/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        });
        load(); // ricarica lista dopo aver terminato
    }*/

    async function elimina(id) {
        await fetch(`http://localhost:3000/api/attivita/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        load();
    }

    return (
        <div>
            <h2>attività</h2>

            <div className="box">
                <label htmlFor="Titolo">Titolo dell'attività</label>
                <br></br>
                <input value={titolo} onChange={(e) => setTitolo(e.target.value)} placeholder="titolo"/>
                <br />
                <label htmlFor="priorita">Priorità</label>
                <br />
                <select id="priorita" value={priorita} onChange={(e) => setPriorita(e.target.value)}>
                    <option value="alta">alta</option>
                    <option value="media">media</option>
                    <option value="bassa">bassa</option>
                </select>

                <br />

                <textarea value={descrizione} onChange={(e) => setDescrizione(e.target.value)} placeholder="Descrizione" rows="3" />
                <br></br>
                <label htmlFor="scadenza">Scadenza</label>
                <input id="scadenza" type="date" value={scadenza} onChange={(e) => setScadenza(e.target.value)} />

                <br />
                {errore && <p style={{ color: "red" }}>{errore}</p>}
                <button onClick={add}>aggiungi</button>
            </div>

            <ul>
                {lista.map((a) => (
                    <li key={a.id} className={`priorita-${a.priorita} ${a.completata ? "done" : ""}`}>
                        <div>
                            <strong>{a.titolo}</strong> <br></br>
                            {a.descrizione && <p>{a.descrizione}</p>}
                            {a.scadenza && <small>scadenza: {a.scadenza}</small>}
                           
                        </div>
                        <div>
                            <button onClick={() => elimina(a.id)}>termina</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
