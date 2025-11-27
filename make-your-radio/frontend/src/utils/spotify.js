export function extractSpotifyId(url, type) {
  // esempio URL: https://open.spotify.com/episode/1bxb71sB1cpzyF5knBYB2g
  // type: "episode" o "playlist"
  const parts = url.split('/');
  const id = parts[parts.length - 1].split('?')[0];
  return id;
}
