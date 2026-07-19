import { Carrot, Timer, Salad, Wallet, ShoppingCart, CalendarDays } from 'lucide-react'

const features = [
  {
    icon: Carrot,
    title: 'Ingredients',
    text: 'Smart substitute matching and pantry management.',
  },
  {
    icon: Timer,
    title: 'Time',
    text: 'Filter by prep time for busy weekdays.',
  },
  {
    icon: Salad,
    title: 'Dietary',
    text: 'Keto, Vegan, Paleo, or Allergen-free options.',
  },
  {
    icon: Wallet,
    title: 'Budgeting',
    text: 'Cost per serving breakdown for every dish.',
  },
  {
    icon: ShoppingCart,
    title: 'Shopping List',
    text: 'Auto-generated lists synchronized with your store.',
  },
  {
    icon: CalendarDays,
    title: 'Weekly Planner',
    text: 'Drag-and-drop meal schedule for your week.',
  },
]

export default function Features() {
  return (
    <section className="features">
      <div className="container">
        <div className="features__heading">
          <h2 className="section-title center">
            Your Kitchen, <span className="accent">Optimized</span>
          </h2>
          <p className="features__subtitle">
            Everything you need to manage your nutrition and budget in one sleek interface.
          </p>
        </div>

        <div className="features__grid">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="feature-card">
              <div className="feature-card__icon">
                <Icon size={22} />
              </div>
              <h3 className="feature-card__title">{title}</h3>
              <p className="feature-card__text">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
