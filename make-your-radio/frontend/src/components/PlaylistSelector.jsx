import { useState } from "react";
import api from "../api/backend";
import { extractSpotifyId } from "../utils/spotify";

export default function PlaylistSelector({ onSelect }) {
  const [input, setInput] = useState("");
  const [playlist, setPlaylist] = useState(null);

  const loadPlaylist = async () => {
    try {
      const id = extractSpotifyId(input);
      const res = await api.getPlaylist(id);
      setPlaylist(res);
      onSelect(res);
    } catch (err) {
      console.error(err);
      alert("Errore nel recupero playlist. Hai fatto login?");
    }
  };

  return (
    <div className="box">
      <h3>Seleziona Playlist</h3>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Incolla link Spotify playlist"
      />
      <button onClick={loadPlaylist} className="btn">Carica Playlist</button>

      {playlist && (
        <div className="info">
          <p><strong>{playlist.name}</strong></p>
          <p>{playlist.tracks?.length || 0} tracce</p>
        </div>
      )}
    </div>
  );
}
