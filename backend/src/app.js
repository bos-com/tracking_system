const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const trackingRoutes = require('./routes/trackingRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/tracks', trackingRoutes);

app.get('/', (req, res) => res.send({ ok: true, message: 'Tracking API' }));

module.exports = app;
