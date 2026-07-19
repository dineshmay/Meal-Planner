import { useState, useEffect } from 'react'
import Hero from '../components/Hero.jsx'
import SuggestedMeals from '../components/SuggestedMeals.jsx'
import { meals as allMeals } from '../data/meals.js'
import { suggestMeals } from '../api/mealApi.js'

// Maps each time-filter option to a predicate on a meal's cooking time.
const TIME_MATCHERS = {
  any: () => true,
  under15: (t) => t < 15,
  under30: (t) => t < 30,
  under45: (t) => t < 45,
  over45: (t) => t >= 45,
}

// Maps each time-filter option to a max cooking time (minutes) sent to the API.
const TIME_TO_MINUTES = {
  any: 120,
  under15: 15,
  under30: 30,
  under45: 45,
  over45: 90,
}

function filterMeals(timeValue, selectedIngredients) {
  const matchesTime = TIME_MATCHERS[timeValue] || TIME_MATCHERS.any
  const wanted = selectedIngredients.map((i) => i.toLowerCase())

  return allMeals.filter((meal) => {
    if (!matchesTime(meal.timeMinutes)) return false

    if (wanted.length > 0) {
      const mealIngredients = meal.ingredients.map((i) => i.toLowerCase())
      // A meal matches if it uses at least one of the selected ingredients.
      const hasIngredient = wanted.some((ing) => mealIngredients.includes(ing))
      if (!hasIngredient) return false
    }

    return true
  })
}

export default function Home() {
  // Filters
  const [timeFilter, setTimeFilter] = useState('any')
  const [ingredientFilter, setIngredientFilter] = useState([])
  const [dietaryFilter, setDietaryFilter] = useState([])
  const [budgetFilter, setBudgetFilter] = useState('any')

  // Local curated grid
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState(allMeals)

  // AI search results (from the backend API), mapped to the card format.
  // Rehydrated from sessionStorage so results survive navigation (e.g. Back
  // from a recipe detail page).
  const [searched, setSearched] = useState(
    () => sessionStorage.getItem('aiSearched') === '1'
  )
  const [searching, setSearching] = useState(false)
  const [aiCards, setAiCards] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem('aiCards') || '[]')
    } catch {
      return []
    }
  })
  const [aiError, setAiError] = useState(null)

  // Keep the curated grid in sync with the local time/ingredient filters.
  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => {
      setResults(filterMeals(timeFilter, ingredientFilter))
      setLoading(false)
    }, 400)
    return () => clearTimeout(timer)
  }, [timeFilter, ingredientFilter])

  const hasFilters =
    timeFilter !== 'any' ||
    ingredientFilter.length > 0 ||
    dietaryFilter.length > 0 ||
    budgetFilter !== 'any' ||
    searched

  // Calls the backend API to get AI meal recommendations.
  async function handleSearch() {
    setSearched(true)
    setAiError(null)

    if (ingredientFilter.length === 0) {
      setAiCards([])
      setAiError('Please select at least one ingredient, then search.')
      return
    }

    setSearching(true)
    try {
      const minutes = TIME_TO_MINUTES[timeFilter] || 120
      const budget = budgetFilter === 'any' ? null : budgetFilter
      const data = await suggestMeals({
        ingredients: ingredientFilter,
        time: minutes,
        dietary: dietaryFilter,
        budget,
      })

      const meals = Array.isArray(data?.meals) ? data.meals : []

      // Persist full recipe details so the Recipe page can render them.
      const detailStore = {}
      meals.forEach((m, i) => {
        detailStore[`ai-${i}`] = m
      })
      sessionStorage.setItem('aiMeals', JSON.stringify(detailStore))

      // Map each AI meal to the same shape the meal cards expect.
      const cards = meals.map((m, i) => ({
        id: `ai-${i}`,
        name: m.name,
        type: m.type === 'Non-Veg' ? 'Non-Veg' : 'Veg',
        price: m.price || m.stats?.budget?.match(/\${1,3}/)?.[0] || '$',
        rating: typeof m.rating === 'number' ? m.rating : 4.7,
        time: m.stats?.cookTime || '',
        calories: m.stats?.calories || '',
        emoji: m.emoji || '🍽️',
        ingredients: Array.isArray(m.ingredients) ? m.ingredients : [],
      }))

      setAiCards(cards)
      // Persist so results survive navigation to/from the recipe page.
      sessionStorage.setItem('aiSearched', '1')
      sessionStorage.setItem('aiCards', JSON.stringify(cards))
    } catch (err) {
      setAiCards([])
      setAiError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setSearching(false)
    }
  }

  const clearFilters = () => {
    setTimeFilter('any')
    setIngredientFilter([])
    setDietaryFilter([])
    setBudgetFilter('any')
    setSearched(false)
    setSearching(false)
    setAiCards([])
    setAiError(null)
    sessionStorage.removeItem('aiSearched')
    sessionStorage.removeItem('aiCards')
    sessionStorage.removeItem('aiMeals')
  }

  return (
    <>
      <Hero
        timeFilter={timeFilter}
        onTimeChange={setTimeFilter}
        ingredientFilter={ingredientFilter}
        onIngredientChange={setIngredientFilter}
        dietaryFilter={dietaryFilter}
        onDietaryChange={setDietaryFilter}
        budgetFilter={budgetFilter}
        onBudgetChange={setBudgetFilter}
        onSearch={handleSearch}
        onClear={clearFilters}
        hasFilters={hasFilters}
        searching={searching}
      />
      {searched ? (
        <SuggestedMeals
          mode="ai"
          meals={aiCards}
          loading={searching}
          error={aiError}
        />
      ) : (
        <SuggestedMeals mode="curated" meals={results} loading={loading} />
      )}
    </>
  )
}
