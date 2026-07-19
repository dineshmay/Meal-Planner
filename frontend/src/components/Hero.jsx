import { X, RotateCcw, Search } from 'lucide-react'
import TimeFilter from './TimeFilter.jsx'
import IngredientsFilter from './IngredientsFilter.jsx'
import DietaryFilter from './DietaryFilter.jsx'
import BudgetFilter from './BudgetFilter.jsx'

export default function Hero({
  timeFilter,
  onTimeChange,
  ingredientFilter,
  onIngredientChange,
  dietaryFilter,
  onDietaryChange,
  budgetFilter,
  onBudgetChange,
  onSearch,
  onClear,
  hasFilters,
  searching,
}) {
  const removeIngredient = (item) =>
    onIngredientChange(ingredientFilter.filter((i) => i !== item))

  return (
    <section className="hero">
      <div className="hero__overlay" />
      <div className="hero__content">
        <h1 className="hero__title">
          Fuel Your Body with <span className="accent">Precision</span>
        </h1>
        <p className="hero__subtitle">
          Discover nutritionist-curated recipes tailored to your fitness goals,
          budget, and dietary needs. Your journey to vitality starts with one search.
        </p>

        <div className="hero__search">
          <TimeFilter value={timeFilter} onChange={onTimeChange} />
          <IngredientsFilter selected={ingredientFilter} onChange={onIngredientChange} />
          <DietaryFilter selected={dietaryFilter} onChange={onDietaryChange} />
          <BudgetFilter value={budgetFilter} onChange={onBudgetChange} />
        </div>

        <div className="hero__actions">
          <button
            type="button"
            className="search-btn"
            onClick={onSearch}
            disabled={searching}
          >
            <Search size={16} />
            {searching ? 'Searching...' : 'Search Recipes'}
          </button>
          {hasFilters && (
            <button type="button" className="clear-btn" onClick={onClear}>
              <RotateCcw size={15} />
              Clear Filters
            </button>
          )}
        </div>

        {ingredientFilter.length > 0 && (
          <div className="chips chips--hero">
            {ingredientFilter.map((item) => (
              <span key={item} className="chip">
                {item}
                <button
                  type="button"
                  onClick={() => removeIngredient(item)}
                  aria-label={`Remove ${item}`}
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
