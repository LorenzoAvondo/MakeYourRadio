const SpotifyWebApi = require('spotify-web-api-node');

function createSpotifyApi(req) {
  const spotifyApi = new SpotifyWebApi({
    clientId: process.env.SPOTIFY_CLIENT_ID,
    clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
    redirectUri: process.env.SPOTIFY_REDIRECT_URI
  });

  // Se abbiamo i token nella sessione, impostiamoli
  if (req.session && req.session.spotify) {
    spotifyApi.setAccessToken(req.session.spotify.accessToken);
    spotifyApi.setRefreshToken(req.session.spotify.refreshToken);
  }
  return spotifyApi;
}

// helper per refresh semplice
async function ensureAccessToken(req) {
  const spotifyApi = createSpotifyApi(req);

  // se non abbiamo access token ma abbiamo refresh token, proviamo a rinfrescarlo
  if ((!req.session?.spotify?.accessToken || Date.now() > (req.session.spotify.expiresAt || 0))
      && req.session?.spotify?.refreshToken) {
    try {
      const data = await spotifyApi.refreshAccessToken();
      const accessToken = data.body['access_token'];
      const expiresIn = data.body['expires_in']; // sec
      spotifyApi.setAccessToken(accessToken);
      req.session.spotify.accessToken = accessToken;
      req.session.spotify.expiresAt = Date.now() + (expiresIn * 1000) - 5000; // margine
      return spotifyApi;
    } catch (err) {
      throw err;
    }
  }

  return spotifyApi;
}

module.exports = {
  createSpotifyApi,
  ensureAccessToken
};
