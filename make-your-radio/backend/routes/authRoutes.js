const express = require('express');
const router = express.Router();
const SpotifyWebApi = require('spotify-web-api-node');

// Scope necessari per leggere info e controllare il player
const SCOPES = [
  'user-read-private',
  'user-read-email',
  'user-read-playback-state',
  'user-modify-playback-state'
];

// Login: redirige a Spotify
router.get('/login', (req, res) => {
  const spotifyApi = new SpotifyWebApi({
    clientId: process.env.SPOTIFY_CLIENT_ID,
    redirectUri: process.env.SPOTIFY_REDIRECT_URI
  });

  const authUrl = spotifyApi.createAuthorizeURL(SCOPES, null);
  res.redirect(authUrl);
});

// Callback: riceve il code e scambia per access_token + refresh_token
router.get('/callback', async (req, res) => {
  const code = req.query.code;
  if (!code) return res.send("No code received");

  const spotifyApi = new SpotifyWebApi({
    clientId: process.env.SPOTIFY_CLIENT_ID,
    clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
    redirectUri: process.env.SPOTIFY_REDIRECT_URI
  });

  try {
    const data = await spotifyApi.authorizationCodeGrant(code);

    // SALVA ENTRAMBI I TOKEN IN SESSIONE
    req.session.access_token = data.body['access_token'];
    req.session.refresh_token = data.body['refresh_token'];

    console.log("Access token:", req.session.access_token);
    console.log("Refresh token:", req.session.refresh_token);

    res.redirect(`${process.env.FRONTEND_BASE}/?login=success`);
  } catch (err) {
    console.error(err);
    res.send("Errore durante login Spotify");
  }
});

// Logout (opzionale)
router.get('/logout', (req, res) => {
  req.session.destroy();
  res.send("Logout effettuato");
});

module.exports = router;
