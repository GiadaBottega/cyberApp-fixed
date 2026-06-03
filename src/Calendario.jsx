import { useEffect, useState } from "react";
import "./Calendario.css";

export default function Calendario() {
    const [eventi, setEventi] = useState([]);
    const [titolo, setTitolo] = useState("");
    const [data, setData] = useState("");
    const [categoria, setCategoria] = useState("personale");
    const [errore, setErrore] = useState("");
    const [meseCorrente, setMeseCorrente] = useState(new Date());

    const token = localStorage.getItem("token");

    const load = async () => {
        const res = await fetch("http://localhost:3000/api/eventi", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (!res.ok) return;
        setEventi(await res.json());
    };

    useEffect(() => {
        load();
    }, []);

    async function aggiungi() {
        if (!titolo.trim() || !data) { setErrore("Titolo e data sono obbligatori"); return; }
        setErrore("");
        const res = await fetch("http://localhost:3000/api/eventi", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ titolo, data, categoria })
        });

        if (!res.ok) {
            setErrore("Errore durante l'aggiunta");
            return;
        }

        setTitolo("");
        setData("");
        setCategoria("personale");
        load();
    }

    async function elimina(id) {
        await fetch(`http://localhost:3000/api/eventi/${id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` }
        });
        load();
    }

    // giorni del mese
    const anno = meseCorrente.getFullYear();
    const mese = meseCorrente.getMonth();
    const primoGiorno = new Date(anno, mese, 1).getDay(); // 0=dom
    const giorniNelMese = new Date(anno, mese + 1, 0).getDate();
    const offsetLun = (primoGiorno + 6) % 7; // lunedì come primo giorno

    const nomiMesi = ["Gennaio","Febbraio","Marzo","Aprile","Maggio","Giugno",
                      "Luglio","Agosto","Settembre","Ottobre","Novembre","Dicembre"];
    const giorniSettimana = ["Lun","Mar","Mer","Gio","Ven","Sab","Dom"];

    const coloreCategoria = { personale: "#3b82f6", lavoro: "#f59e0b", altro: "#8b5cf6" };

    function eventiDelGiorno(giorno) {
        const dataStr = `${anno}-${String(mese + 1).padStart(2,"0")}-${String(giorno).padStart(2,"0")}`;
        return eventi.filter(e => e.data === dataStr);
    }

    const oggi = new Date();

    return (
        <div className="calendario-wrapper">
            <h2>calendario</h2>

            {/* aggiunta */}
            <div className="box">
                <input value={titolo} onChange={e => setTitolo(e.target.value)} placeholder="nome evento " />
                <input type="date" value={data} onChange={e => setData(e.target.value)} />
                <select value={categoria} onChange={e => setCategoria(e.target.value)}>
                    <option value="personale">personale</option>
                    <option value="lavoro">lavoro</option>
                    <option value="altro">compleanni</option>
                </select>
                {errore && <p className="errore">{errore}</p>}
                <button onClick={aggiungi}>aggiungi</button>
            </div>

            {/* mese */}
            <div className="nav-mese">
                <button onClick={() => setMeseCorrente(new Date(anno, mese - 1, 1))}>‹</button>
                <span>{nomiMesi[mese]} {anno}</span>
                <button onClick={() => setMeseCorrente(new Date(anno, mese + 1, 1))}>›</button>
            </div>

            {/* griglia  */}
            <div className="griglia">
                {giorniSettimana.map(g => (
                    <div key={g} className="intestazione-giorno">{g}</div>
                ))}

                {Array.from({ length: offsetLun }).map((_, i) => (
                    <div key={`vuoto-${i}`} className="cella vuota" />
                ))}

                {Array.from({ length: giorniNelMese }, (_, i) => i + 1).map(giorno => {
                    const eventiGiorno = eventiDelGiorno(giorno);
                    const isOggi = giorno === oggi.getDate() && mese === oggi.getMonth() && anno === oggi.getFullYear();

                    return (
                        <div key={giorno} className={`cella ${isOggi ? "oggi" : ""}`}>
                            <span className="numero-giorno">{giorno}</span>
                            <div className="eventi-cella">
                                {eventiGiorno.map(e => (
                                    <div
                                        key={e.id}
                                        className="evento-tag"
                                        style={{ background: coloreCategoria[e.categoria] || "#6b7280" }}
                                        title={e.titolo}
                                    >
                                        <span>{e.titolo}</span>
                                        <button className="elimina-evento" onClick={() => elimina(e.id)}>x</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            
            <div className="legenda">
                <span style={{ background: "#3b82f6" }}>personale</span>
                <span style={{ background: "#f59e0b" }}>lavoro</span>
                <span style={{ background: "#8b5cf6" }}>compleanni</span>
            </div>
        </div>
    );
}