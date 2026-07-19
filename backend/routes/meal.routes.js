const express = require('express');

const { suggestMeals } = require('../controllers/meal.controller');

const router = express.Router();

/**
 * @route   POST /api/meals/suggest
 * @desc    Suggest 3-5 meals based on available ingredients and cooking time.
 * @access  Public
 */
router.post('/suggest', suggestMeals);

module.exports = router;
