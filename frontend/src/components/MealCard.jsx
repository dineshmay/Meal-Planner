import { Link } from 'react-router-dom'
import { Star, Clock, Flame } from 'lucide-react'

export default function MealCard({ meal }) {
  return (
    <article className="meal-card">
      <div className="meal-card__media">
        <span className={`tag ${meal.type === 'Veg' ? 'tag--veg' : 'tag--nonveg'}`}>
          {meal.type}
        </span>
        <span className="meal-card__price">{meal.price}</span>
        <span className="meal-card__emoji" aria-hidden="true">{meal.emoji}</span>
      </div>

      <div className="meal-card__body">
        <div className="meal-card__title-row">
          <h3 className="meal-card__title">{meal.name}</h3>
          <span className="meal-card__rating">
            <Star size={12} className="star" />
            {meal.rating}
          </span>
        </div>

        <div className="meal-card__meta">
          <span><Clock size={13} /> {meal.time}</span>
          <span><Flame size={13} /> {meal.calories}</span>
        </div>

        <Link to={`/recipe/${meal.id}`} className="btn btn--outline meal-card__btn">
          View Recipe
        </Link>
      </div>
    </article>
  )
}
