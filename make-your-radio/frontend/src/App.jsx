import { useState } from "react";
import LoginButton from "./components/LoginButton";
import PodcastSelector from "./components/PodcastSelector";
import PlaylistSelector from "./components/PlaylistSelector";
import RadioPlayer from "./components/RadioPlayer";
import "./styles.css";

export default function App() {
  const [episode, setEpisode] = useState(null);
  const [playlist, setPlaylist] = useState(null);
  const isLogged = window.location.search.includes("login=success");

  return (
    <div className="app">
      <h1>MAKE YOUR RADIO 🎧</h1>

      {!isLogged && (
        <>
          <p>Effettua il login per iniziare</p>
          <LoginButton />
        </>
      )}

      {isLogged && (
        <>
          <PodcastSelector onSelect={setEpisode} />
          <PlaylistSelector onSelect={setPlaylist} />
          {episode && playlist && (
            <RadioPlayer episode={episode} playlist={playlist} />
          )}
        </>
      )}
    </div>
  );
}
