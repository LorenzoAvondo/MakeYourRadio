import { useState } from "react";
import api from "../api/backend";
import { extractSpotifyId } from "../utils/spotify";

export default function PodcastSelector({ onSelect }) {
  const [input, setInput] = useState("");
  const [episode, setEpisode] = useState(null);

  const loadEpisode = async () => {
    try {
      const id = extractSpotifyId(input);
      const res = await api.getEpisode(id);
      setEpisode(res);
      onSelect(res);
    } catch (err) {
      console.error(err);
      alert("Errore nel recupero episodio. Hai fatto login?");
    }
  };

  return (
    <div className="box">
      <h3>Seleziona Episodio Podcast</h3>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Incolla link Spotify episodio"
      />
      <button onClick={loadEpisode} className="btn">Carica Episodio</button>

      {episode && (
        <div className="info">
          <p><strong>{episode.name}</strong></p>
          <p>{episode.description?.slice(0, 80)}...</p>
        </div>
      )}
    </div>
  );
}
