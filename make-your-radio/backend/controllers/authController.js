const { v4: uuidv4 } = require('uuid');
const { createSpotifyApi } = require('../services/spotifyApiService');

const scopes = [
  'user-read-playback-state',
  'user-modify-playback-state',
  'user-read-currently-playing',
  'streaming',
  'user-read-email',
  'user-read-private'
];

exports.login = (req, res) => {
  const spotifyApi = createSpotifyApi(req);
  const state = uuidv4();
  // salviamo lo state nella sessione per verifica opzionale
  req.session.oauthState = state;
  const authorizeURL = spotifyApi.createAuthorizeURL(scopes, state);
  res.redirect(authorizeURL);
};

exports.callback = async (req, res) => {
  const spotifyApi = createSpotifyApi(req);
  const code = req.query.code || null;
  const state = req.query.state || null;

  if (!code) return res.status(400).send('No code received from Spotify');

  // opzionale: verifica stato
  if (req.session.oauthState && state !== req.session.oauthState) {
    return res.status(400).send('State mismatch');
  }

  try {
    const data = await spotifyApi.authorizationCodeGrant(code);
    const accessToken = data.body['access_token'];
    const refreshToken = data.body['refresh_token'];
    const expiresIn = data.body['expires_in']; // seconds

    // salviamo nella sessione
    req.session.spotify = {
      accessToken,
      refreshToken,
      expiresAt: Date.now() + (expiresIn * 1000) - 5000 // ms
    };

    // reindirizziamo al frontend: puoi modificare il path
    const frontend = process.env.FRONTEND_BASE || 'http://127.0.0.1:3000';
    return res.redirect(`${frontend}?login=success`);
  } catch (err) {
    console.error('Callback error', err);
    return res.status(500).send('Error during token exchange: ' + (err.message || err));
  }
};
