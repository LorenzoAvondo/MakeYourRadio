require('dotenv').config();
const express = require('express');
const cors = require('cors');
const session = require('express-session');

const authRoutes = require('./routes/authRoutes');
const spotifyRoutes = require('./routes/spotifyRoutes');

const app = express();
app.use(cors({
  origin: process.env.FRONTEND_BASE || 'http://127.0.0.1:3000',
  credentials: true
}));
app.use(express.json());

// session (dev only: MemoryStore). In prod usa Redis / DB store.
app.use(session({
  secret: process.env.SESSION_SECRET || 'change_this_secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, // true only with HTTPS
    httpOnly: true
  }
}));

// routes
app.use('/', authRoutes);
app.use('/api', spotifyRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
