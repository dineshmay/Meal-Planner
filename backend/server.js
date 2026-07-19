// Loads environment variables from .env before anything else runs.
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const mealRoutes = require('./routes/meal.routes');

const app = express();

/* ------------------------------ Middleware ------------------------------ */
// Enable Cross-Origin Resource Sharing so the React frontend can call the API.
app.use(cors());
// Parse incoming JSON request bodies.
app.use(express.json());

/* -------------------------------- Routes -------------------------------- */
// Simple health-check / root endpoint.
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'AI Meal Recommendation API is running.',
    endpoints: {
      suggestMeals: 'POST /api/meals/suggest',
    },
  });
});

// Feature routes.
app.use('/api/meals', mealRoutes);

/* --------------------------- Error handling ----------------------------- */
// 404 handler for unknown routes.
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

// Centralized error handler (catches errors passed via next(err)).
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error.' });
});

/* -------------------------------- Server -------------------------------- */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🍽️  Meal Recommendation API listening on http://localhost:${PORT}`);
});

module.exports = app;
