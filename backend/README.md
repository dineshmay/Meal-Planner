# 🍽️ AI Meal Recommendation Backend

A simple, production-ready REST API for an AI-powered meal recommendation app.
Given a list of ingredients and a maximum cooking time, it uses the Google
Gemini API to suggest 3–5 practical home recipes and returns them as JSON.

> No database required — this is a purely AI-powered backend.

---

## 🧱 Tech Stack

- **Node.js**
- **Express.js**
- **Google Gemini API** (via the OpenAI-compatible endpoint)
- **dotenv**
- **cors**
- **nodemon** (dev)

---

## 📂 Folder Structure

```
backend/
│
├── routes/
│   └── meal.routes.js          # Route definitions
│
├── controllers/
│   └── meal.controller.js      # Request validation + response handling
│
├── services/
│   └── openai.service.js       # OpenAI client, prompt builder, JSON parsing
│
├── .env                        # Your local secrets (not committed)
├── .env.example                # Template for environment variables
├── .gitignore
├── package.json
├── server.js                   # App entry point
└── README.md
```

---

## ⚙️ Installation

1. **Move into the backend folder**

   ```bash
   cd backend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create your `.env` file** (copy from the example)

   ```bash
   cp .env.example .env
   ```

   Then open `.env` and add your Gemini API key:

   ```env
   PORT=5000
   GEMINI_API_KEY=your-real-gemini-key-here
   GEMINI_MODEL=gemini-2.5-flash
   ```

4. **Run the server (development, auto-reload)**

   ```bash
   npm run dev
   ```

   Or run in production mode:

   ```bash
   npm start
   ```

The API will be available at `http://localhost:5000`.

---

## 🔌 API Reference

### `POST /api/meals/suggest`

Suggests 3–5 meals based on the provided ingredients and cooking time.

#### Request Body

| Field         | Type       | Required | Description                        |
| ------------- | ---------- | -------- | ---------------------------------- |
| `ingredients` | `string[]` | ✅       | Non-empty array of ingredient names |
| `time`        | `number`   | ✅       | Maximum cooking time in minutes    |

#### Sample Request

```bash
curl -X POST http://localhost:5000/api/meals/suggest \
  -H "Content-Type: application/json" \
  -d '{
    "ingredients": ["rice", "egg", "onion", "tomato"],
    "time": 30
  }'
```

#### Sample Response `200 OK`

```json
{
  "meals": [
    {
      "name": "Egg Fried Rice",
      "description": "Quick fried rice with eggs and vegetables.",
      "cookTime": "25 minutes",
      "difficulty": "Easy",
      "ingredientsUsed": ["Rice", "Egg", "Onion", "Tomato"],
      "extraIngredients": ["Soy Sauce", "Oil"],
      "instructions": [
        "Heat oil.",
        "Cook onions.",
        "Add eggs.",
        "Add rice.",
        "Season.",
        "Serve."
      ]
    }
  ]
}
```

---

## ⚠️ Error Handling

| Status | When                                             |
| ------ | ------------------------------------------------ |
| `400`  | `ingredients` is missing or an empty array       |
| `400`  | `time` is missing, not a number, or not positive |
| `404`  | Unknown route                                    |
| `500`  | Gemini request fails or returns invalid data     |

#### Example error `400`

```json
{ "error": "`ingredients` must be a non-empty array of strings." }
```

---

## 🔗 Connecting to the React Frontend

CORS is enabled, so you can call the API directly from your React app:

```js
const res = await fetch("http://localhost:5000/api/meals/suggest", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ ingredients: ["rice", "egg"], time: 30 }),
});
const data = await res.json();
console.log(data.meals);
```

---

## 📜 Scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start with nodemon (auto-reload)     |
| `npm start`     | Start in production mode             |

---

## 📄 License

MIT
