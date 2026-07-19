// Frontend API helper for the meal-suggestion backend.
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'

/**
 * Calls the backend to get AI-generated meal suggestions.
 * @param {{ ingredients: string[], time: number, dietary?: string[], budget?: string|null }} payload
 * @returns {Promise<{ meals: object[] }>}
 */
export async function suggestMeals({ ingredients, time, dietary = [], budget = null }) {
  const res = await fetch(`${API_BASE}/api/meals/suggest`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ingredients, time, dietary, budget }),
  })

  let data = null
  try {
    data = await res.json()
  } catch {
    data = null
  }

  if (!res.ok) {
    const message = data?.error || `Request failed (${res.status}).`
    throw new Error(message)
  }

  return data
}
