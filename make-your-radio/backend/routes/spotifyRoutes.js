const express = require('express');
const router = express.Router();
const spotifyController = require('../controllers/spotifyController');

// Info
router.get('/episodes/:id', spotifyController.getEpisode);
router.get('/playlists/:id', spotifyController.getPlaylist);

// Player
router.post('/player/play', spotifyController.play);
router.post('/player/pause', spotifyController.pause);
router.post('/player/seek', spotifyController.seek);
router.post('/player/queue', spotifyController.queue);

module.exports = router;
