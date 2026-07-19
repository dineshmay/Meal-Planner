import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Bookmark,
  Share2,
  ShoppingCart,
  ChefHat,
  Clock,
  Gauge,
  Wallet,
  Flame,
  Sparkles,
  Star,
} from 'lucide-react'
import { meals } from '../data/meals.js'
import { recipes } from '../data/recipes.js'
import ExtraIngredients from '../components/ExtraIngredients.jsx'

const NUTRITION_MAX = 60 // grams, used to scale the nutrition bars

// Resolves the meal + recipe detail for a given id, from either the static
// data (numeric ids) or the AI search results stored in sessionStorage (ai-*).
function resolveRecipe(id) {
  if (typeof id === 'string' && id.startsWith('ai-')) {
    let store = {}
    try {
      store = JSON.parse(sessionStorage.getItem('aiMeals') || '{}')
    } catch {
      store = {}
    }
    const m = store[id]
    if (!m) return null

    return {
      meal: {
        name: m.name,
        emoji: m.emoji || '🍽️',
        rating: typeof m.rating === 'number' ? m.rating : 4.7,
        time: m.stats?.cookTime || '',
        calories: m.stats?.calories || '',
      },
      recipe: {
        category: m.category || 'AI RECOMMENDATION',
        description: m.description || '',
        ingredients: Array.isArray(m.ingredients) ? m.ingredients : [],
        extraIngredients: Array.isArray(m.extraIngredients) ? m.extraIngredients : [],
        steps: Array.isArray(m.steps) ? m.steps : [],
        stats: m.stats || {},
        nutrition: m.nutrition || {},
        tips: Array.isArray(m.tips) ? m.tips : [],
      },
    }
  }

  const meal = meals.find((x) => String(x.id) === String(id))
  const recipe = recipes[id]
  if (!meal || !recipe) return null
  return { meal, recipe }
}

export default function RecipePage() {
  const { id } = useParams()
  const resolved = resolveRecipe(id)

  if (!resolved) {
    return (
      <div className="container recipe-missing">
        <h2 className="section-title">Recipe not found</h2>
        <p>We couldn't find that recipe.</p>
        <Link to="/" className="btn btn--outline">Back to home</Link>
      </div>
    )
  }

  const { meal, recipe } = resolved
  const { stats, nutrition } = recipe

  return (
    <article className="recipe">
      {/* Hero */}
      <header className="recipe__hero">
        <div className="recipe__hero-bg" aria-hidden="true">
          <span className="recipe__hero-emoji">{meal.emoji}</span>
        </div>
        <div className="recipe__hero-overlay" />

        <div className="container recipe__hero-inner">
          <Link to="/" className="recipe__back">
            <ArrowLeft size={16} /> Back
          </Link>

          <div className="recipe__hero-bottom">
            <div>
              <span className="recipe__category">{recipe.category}</span>
              <h1 className="recipe__title">{meal.name}</h1>
              <p className="recipe__desc">{recipe.description}</p>
            </div>
            <div className="recipe__actions">
              <button className="btn btn--solid">
                <Bookmark size={15} /> Bookmark
              </button>
              <button className="btn btn--ghost">
                <Share2 size={15} /> Share
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="container recipe__body">
        <div className="recipe__main">
          <section className="recipe__block">
            <h2 className="recipe__heading">
              <ShoppingCart size={18} /> Ingredients
            </h2>
            <ul className="ingredient-list">
              {recipe.ingredients.map((item) => (
                <li key={item}>
                  <span className="dot" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="recipe__block">
            <h2 className="recipe__heading">
              <ChefHat size={18} /> Step-by-Step Instructions
            </h2>
            <ol className="step-list">
              {recipe.steps.map((step, i) => (
                <li key={step.title} className="step">
                  <span className="step__num">{i + 1}</span>
                  <div>
                    <h3 className="step__title">{step.title}</h3>
                    <p className="step__text">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {recipe.extraIngredients && recipe.extraIngredients.length > 0 && (
            <ExtraIngredients items={recipe.extraIngredients} />
          )}
        </div>

        {/* Sidebar */}
        <aside className="recipe__sidebar">
          <div className="stats-card">
            <h3 className="sidebar-title">Quick Stats</h3>
            <div className="stats-grid">
              <div className="stat">
                <Clock size={16} className="stat__icon" />
                <span className="stat__label">Cook Time</span>
                <span className="stat__value">{stats.cookTime}</span>
              </div>
              <div className="stat">
                <Gauge size={16} className="stat__icon" />
                <span className="stat__label">Difficulty</span>
                <span className="stat__value">{stats.difficulty}</span>
              </div>
              <div className="stat">
                <Wallet size={16} className="stat__icon" />
                <span className="stat__label">Budget</span>
                <span className="stat__value">{stats.budget}</span>
              </div>
              <div className="stat">
                <Flame size={16} className="stat__icon" />
                <span className="stat__label">Calories</span>
                <span className="stat__value">{stats.calories}</span>
              </div>
            </div>

            <div className="nutrition">
              <h4 className="nutrition__title">Nutritional Facts</h4>
              {[
                { label: 'Protein', value: nutrition.protein },
                { label: 'Carbs', value: nutrition.carbs },
                { label: 'Fat', value: nutrition.fat },
              ].map((n) => (
                <div key={n.label} className="nutrition__row">
                  <div className="nutrition__head">
                    <span>{n.label}</span>
                    <span>{n.value}g</span>
                  </div>
                  <div className="nutrition__bar">
                    <span
                      className="nutrition__fill"
                      style={{ width: `${Math.min(100, (n.value / NUTRITION_MAX) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="tips-card">
            <h3 className="tips-card__title">
              <Sparkles size={16} /> AI Chef Tips
            </h3>
            {recipe.tips.map((tip, i) => (
              <p key={i} className="tips-card__tip">"{tip}"</p>
            ))}
          </div>

          <div className="rating-card">
            <Star size={16} className="star" />
            <span>{meal.rating} rating</span>
            <span className="rating-card__meta">{meal.time} · {meal.calories}</span>
          </div>
        </aside>
      </div>
    </article>
  )
}
