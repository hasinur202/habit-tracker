const express = require('express');
const authRoutes = require('./routes/auth');
const habitRoutes = require('./routes/habits');
const logRoutes = require('./routes/logs');

const app = express();
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/habits', habitRoutes);
app.use('/api/logs', logRoutes);

app.get('/', (req, res) => res.send({ ok: true, message: 'Habit Tracker API' }));

module.exports = app;
