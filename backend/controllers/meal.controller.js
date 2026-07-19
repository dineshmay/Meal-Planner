const { generateMealSuggestions } = require('../services/openai.service');

/**
 * Normalizes and validates the incoming ingredients list.
 * @param {unknown} ingredients
 * @returns {string[]} cleaned, non-empty list of ingredient strings
 */
function normalizeIngredients(ingredients) {
  if (!Array.isArray(ingredients)) return [];
  return ingredients
    .map((item) => String(item).trim())
    .filter((item) => item.length > 0);
}

/**
 * POST /api/meals/suggest
 * Validates the request body and returns AI-generated meal suggestions.
 */
async function suggestMeals(req, res) {
  try {
    const { ingredients, time, dietary, budget } = req.body || {};

    // Validate: ingredients must be a non-empty array of strings.
    const cleanedIngredients = normalizeIngredients(ingredients);
    if (cleanedIngredients.length === 0) {
      return res.status(400).json({
        error: '`ingredients` must be a non-empty array of strings.',
      });
    }

    // Validate: time must be a positive number (minutes).
    const cookTime = Number(time);
    if (!Number.isFinite(cookTime) || cookTime <= 0) {
      return res.status(400).json({
        error: '`time` must be a positive number representing minutes.',
      });
    }

    // Optional: dietary preferences (array of strings) and budget (string).
    const dietaryPreferences = normalizeIngredients(dietary); // reuse: cleans a string[]
    const budgetLevel =
      typeof budget === 'string' && budget.trim() ? budget.trim() : null;

    // Call the OpenAI service to generate suggestions.
    const result = await generateMealSuggestions(cleanedIngredients, cookTime, {
      dietary: dietaryPreferences,
      budget: budgetLevel,
    });

    return res.status(200).json(result);
  } catch (error) {
    console.error('Error generating meal suggestions:', error);
    return res.status(500).json({
      error: 'Failed to generate meal suggestions. Please try again later.',
    });
  }
}

module.exports = { suggestMeals };
