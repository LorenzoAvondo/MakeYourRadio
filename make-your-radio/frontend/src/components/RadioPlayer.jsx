import { useState } from "react";
import api from "../api/backend";

export default function RadioPlayer({ episode, playlist }) {
  const [running, setRunning] = useState(false);
  const [log, setLog] = useState([]);

  const addLog = (msg) => setLog((prev) => [...prev, msg]);

  const startRadio = async () => {
    if (!episode || !playlist) {
      alert("Serve sia episodio che playlist!");
      return;
    }

    setRunning(true);
    addLog("▶️ Inizio radio...");

    try {
      // Avvia episodio
      await api.play({ uris: [episode.uri], position_ms: 0 });
      addLog("🎙️ Podcast in riproduzione...");

      // Timer di 10 minuti (per test: 10s)
      setTimeout(async () => {
        if (!running) return;

        // Pausa podcast
        await api.pause();
        addLog("⏸ Pausa podcast...");

        // Traccia random dalla playlist
        const tracks = playlist.tracks;
        const random = tracks[Math.floor(Math.random() * tracks.length)];
        await api.queue(random.uri);
        addLog(`🎵 Metto in coda: ${random.name}`);

        await api.play({});
        addLog("🎶 Musica in riproduzione...");

        // Torna al podcast dopo 20s (solo test)
        setTimeout(async () => {
          if (!running) return;
          await api.play({ uris: [episode.uri] });
          addLog("🔁 Torno al podcast...");
        }, 20000);

      }, 10000); // test 10s, poi cambia a 600000 per 10min
    } catch (err) {
      console.error(err);
      addLog("❌ Errore nella radio: " + err.message);
    }
  };

  const stopRadio = () => {
    setRunning(false);
    addLog("⏹ Radio fermata");
  };

  return (
    <div className="box">
      <h3>Radio Player</h3>
      {!running ? (
        <button className="btn" onClick={startRadio}>Avvia Radio</button>
      ) : (
        <button className="btn red" onClick={stopRadio}>Stop</button>
      )}

      <div className="log">
        {log.map((l, i) => (<p key={i}>{l}</p>))}
      </div>
    </div>
  );
}
