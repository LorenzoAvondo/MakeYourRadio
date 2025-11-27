import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:5000", // backend
  withCredentials: true,            // invia cookie/session
});

export default {
  getEpisode: (id) => api.get(`/api/episodes/${id}`).then(res => res.data),
  getPlaylist: (id) => api.get(`/api/playlists/${id}`).then(res => res.data),
  play: (data) => api.post(`/api/player/play`, data),
  pause: () => api.post(`/api/player/pause`),
  seek: (position_ms) => api.post(`/api/player/seek`, { position_ms }),
  queue: (uri) => api.post(`/api/player/queue`, { uri })
};
