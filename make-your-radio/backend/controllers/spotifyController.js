const SpotifyWebApi = require('spotify-web-api-node');

// Helper: estrai ID da link Spotify o ritorna l'ID se già passato
function extractSpotifyId(url) {
  const match = url.match(/(?:playlist|episode)\/([a-zA-Z0-9]+)/);
  return match ? match[1] : url;
}

// Helper: crea oggetto SpotifyWebApi con token dalla sessione
function getApi(req) {
  const spotifyApi = new SpotifyWebApi({
    clientId: process.env.SPOTIFY_CLIENT_ID,
    clientSecret: process.env.SPOTIFY_CLIENT_SECRET
  });
  spotifyApi.setAccessToken(req.session.access_token);
  spotifyApi.setRefreshToken(req.session.refresh_token);
  return spotifyApi;
}

// Controlla se il token è scaduto e lo rinfresca se necessario
async function refreshIfNeeded(req, spotifyApi) {
  try {
    await spotifyApi.getMe(); // chiamata dummy per testare token
  } catch (err) {
    if (err.statusCode === 401) {
      const data = await spotifyApi.refreshAccessToken();
      req.session.access_token = data.body['access_token'];
      spotifyApi.setAccessToken(data.body['access_token']);
      console.log('✅ Token rinfrescato');
    } else {
      throw err;
    }
  }
}

// -------------------- CONTROLLER --------------------

// Playlist
exports.getPlaylist = async (req, res) => {
  try {
    const spotifyApi = getApi(req);
    await refreshIfNeeded(req, spotifyApi);

    const id = extractSpotifyId(req.params.id);
    const playlist = await spotifyApi.getPlaylist(id);
    res.json(playlist.body);
  } catch (err) {
    console.error(err);
    res.status(err.statusCode || 500).json({ error: err.message });
  }
};

// Episodio
exports.getEpisode = async (req, res) => {
  try {
    const spotifyApi = getApi(req);
    await refreshIfNeeded(req, spotifyApi);

    const id = extractSpotifyId(req.params.id);
    const episode = await spotifyApi.getEpisode(id);
    res.json(episode.body);
  } catch (err) {
    console.error(err);
    res.status(err.statusCode || 500).json({ error: err.message });
  }
};

// Player controls
exports.play = async (req, res) => {
  try {
    const spotifyApi = getApi(req);
    await refreshIfNeeded(req, spotifyApi);

    await spotifyApi.play(req.body);
    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.status(err.statusCode || 500).json({ error: err.message });
  }
};

exports.pause = async (req, res) => {
  try {
    const spotifyApi = getApi(req);
    await refreshIfNeeded(req, spotifyApi);

    await spotifyApi.pause();
    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.status(err.statusCode || 500).json({ error: err.message });
  }
};

exports.seek = async (req, res) => {
  try {
    const spotifyApi = getApi(req);
    await refreshIfNeeded(req, spotifyApi);

    await spotifyApi.seek(req.body.position_ms);
    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.status(err.statusCode || 500).json({ error: err.message });
  }
};

exports.queue = async (req, res) => {
  try {
    const spotifyApi = getApi(req);
    await refreshIfNeeded(req, spotifyApi);

    await spotifyApi.addToQueue(req.body.uri);
    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.status(err.statusCode || 500).json({ error: err.message });
  }
};
