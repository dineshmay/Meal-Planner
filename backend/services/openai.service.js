const https = require('https');

// Native Gemini REST endpoint host.
const GEMINI_HOST = 'generativelanguage.googleapis.com';

// Model can be overridden via env; defaults to the latest Gemini Flash model.
const MODEL = process.env.GEMINI_MODEL || 'gemini-flash-latest';

/**
 * Builds a detailed, high-quality prompt instructing the model to return
 * ONLY valid JSON matching the required schema.
 * @param {string[]} ingredients
 * @param {number} time - maximum cooking time in minutes
 * @param {{ dietary?: string[], budget?: string|null }} [options]
 * @returns {string}
 */
function buildPrompt(ingredients, time, options = {}) {
  const { dietary = [], budget = null } = options;
  const ingredientList = ingredients.map((i) => `- ${i}`).join('\n');

  // Optional constraint lines, only included when provided.
  const dietaryLine =
    dietary.length > 0
      ? `\nDietary preferences (all meals MUST comply):\n${dietary
          .map((d) => `- ${d}`)
          .join('\n')}\n`
      : '';

  const budgetLine = budget
    ? `\nBudget preference:\nKeep the meals within a ${budget} budget (ingredient cost).\n`
    : '';

  return `You are a professional chef and recipe expert.

A user has these ingredients:
${ingredientList}

Maximum cooking time:
${time} minutes
${dietaryLine}${budgetLine}
Task:
Recommend between 3 and 5 practical home-cooked meals that:
- can be prepared primarily using the available ingredients
- may include a few additional COMMON ingredients if necessary (keep them minimal)
- can realistically be cooked within ${time} minutes
- prioritize recipes that use the MAXIMUM number of available ingredients${
    dietary.length > 0
      ? '\n- strictly respect the dietary preferences listed above'
      : ''
  }${budget ? '\n- respect the budget preference listed above' : ''}

Return ONLY valid JSON using this EXACT schema:
{
  "meals": [
    {
      "name": "string",
      "type": "Veg | Non-Veg",
      "price": "$ | $$ | $$$",
      "rating": 4.7,
      "emoji": "a single food emoji, e.g. 🍛",
      "category": "SHORT UPPERCASE TAG · e.g. LUNCH · HIGH PROTEIN",
      "description": "one appetizing sentence describing the dish",
      "ingredients": ["quantity + item, e.g. '1 cup cooked rice'"],
      "extraIngredients": ["common pantry/extra item to buy, e.g. 'Soy Sauce'"],
      "steps": [
        { "title": "short step title", "text": "clear, concise step instruction" }
      ],
      "stats": {
        "cookTime": "e.g. '25 Mins'",
        "difficulty": "Easy | Medium | Hard",
        "budget": "$ Low | $$ Mid | $$$ High",
        "calories": "e.g. '450 kcal'"
      },
      "nutrition": { "protein": 20, "carbs": 40, "fat": 15 },
      "tips": ["a helpful chef tip", "another helpful tip"]
    }
  ]
}

Rules:
- Return between 3 and 5 meals.
- "type" must be "Veg" or "Non-Veg" based on the dish.
- "rating" must be a number between 4.0 and 5.0.
- "emoji" must be exactly one food emoji that best represents the dish.
- "ingredients" must include the user's ingredients used (with quantities) plus any minimal common extras.
- "extraIngredients" must list 2 to 6 additional common ingredients the user likely needs to buy (short names, no quantities).
- "steps" must contain 3 to 6 ordered steps, each with a short "title" and a "text".
- "nutrition" values are grams (numbers only).
- "tips" must contain 1 to 2 short chef tips.
- Do NOT include markdown.
- Do NOT include explanations or any text outside the JSON.
- Return ONLY the JSON object.`;
}

/**
 * Safely parses a JSON string, stripping accidental markdown code fences.
 * @param {string} content
 * @returns {object}
 */
function safeJsonParse(content) {
  const cleaned = content
    .trim()
    .replace(/^```(?:json)?/i, '')
    .replace(/```$/i, '')
    .trim();
  return JSON.parse(cleaned);
}

/**
 * Low-level POST to the native Gemini generateContent endpoint.
 * @param {string} prompt
 * @returns {Promise<string>} raw response body
 */
function callGemini(prompt) {
  return new Promise((resolve, reject) => {
    if (!process.env.GEMINI_API_KEY) {
      reject(new Error('GEMINI_API_KEY is not set. Add it to your .env file.'));
      return;
    }

    const payload = JSON.stringify({
      systemInstruction: {
        parts: [
          {
            text: 'You are a professional chef. You always respond with valid JSON only, never markdown or prose.',
          },
        ],
      },
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        responseMimeType: 'application/json',
        maxOutputTokens: 8192,
      },
    });

    const options = {
      hostname: GEMINI_HOST,
      path: `/v1beta/models/${MODEL}:generateContent?key=${process.env.GEMINI_API_KEY}`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload),
      },
    };

    // DEV ONLY: skip TLS verification behind corporate proxies that intercept
    // HTTPS. Prefer NODE_EXTRA_CA_CERTS in production.
    if (process.env.INSECURE_TLS === 'true') {
      options.rejectUnauthorized = false;
    }

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        if (res.statusCode < 200 || res.statusCode >= 300) {
          reject(new Error(`Gemini API ${res.statusCode}: ${data.slice(0, 300)}`));
          return;
        }
        resolve(data);
      });
    });

    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

/**
 * Calls Gemini to generate meal suggestions and returns the parsed JSON.
 * @param {string[]} ingredients
 * @param {number} time - maximum cooking time in minutes
 * @param {{ dietary?: string[], budget?: string|null }} [options]
 * @returns {Promise<{ meals: object[] }>}
 */
async function generateMealSuggestions(ingredients, time, options = {}) {
  const raw = await callGemini(buildPrompt(ingredients, time, options));

  // The native API wraps the model output in a candidates structure.
  const envelope = JSON.parse(raw);
  const text = envelope?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error('Gemini returned an empty response.');
  }

  return safeJsonParse(text);
}

module.exports = {
  generateMealSuggestions,
  buildPrompt,
};

