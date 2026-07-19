import { ArrowRight } from 'lucide-react'
import MealCard from './MealCard.jsx'

export default function SuggestedMeals({ mode = 'curated', meals, loading, error }) {
  const isAi = mode === 'ai'

  return (
    <section className="suggested">
      <div className="container">
        <div className="suggested__header">
          <div>
            <p className="eyebrow">{isAi ? 'AI POWERED' : 'CURATED FOR YOU'}</p>
            <h2 className="section-title">
              {isAi ? 'Recommended Recipes' : "Today's Suggested Meals"}
            </h2>
          </div>
          {!isAi && (
            <a href="#" className="view-all">
              View all <ArrowRight size={15} />
            </a>
          )}
        </div>

        {loading ? (
          <div className="state">
            <div className="spinner" />
            <p className="state__msg">
              {isAi ? 'Cooking up recipes with AI...' : 'Finding meals for you...'}
            </p>
          </div>
        ) : error ? (
          <div className="state">
            <p className="state__emoji" aria-hidden="true">⚠️</p>
            <p className="state__msg">{error}</p>
          </div>
        ) : meals.length === 0 ? (
          <div className="state">
            <p className="state__emoji" aria-hidden="true">🍽️</p>
            <p className="state__msg">No meals found. Try changing your filters.</p>
          </div>
        ) : (
          <div className="meal-grid">
            {meals.map((meal) => (
              <MealCard key={meal.id} meal={meal} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
