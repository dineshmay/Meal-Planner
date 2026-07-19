import { useState } from 'react'
import { ShoppingCart, Plus, Check, Loader2 } from 'lucide-react'

export default function ExtraIngredients({ items }) {
  const [cart, setCart] = useState([])
  // status: 'idle' | 'placing' | 'placed'
  const [status, setStatus] = useState('idle')

  const inCart = (item) => cart.includes(item)

  const toggle = (item) => {
    if (status === 'placing') return
    setCart((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    )
    // If we already placed an order, adding new items resets the flow.
    if (status === 'placed') setStatus('idle')
  }

  const addAll = () => {
    if (status === 'placing') return
    setCart(items)
    if (status === 'placed') setStatus('idle')
  }

  const buy = () => {
    if (cart.length === 0 || status === 'placing') return
    setStatus('placing')
    setTimeout(() => {
      setStatus('placed')
    }, 5000)
  }

  return (
    <section className="extras-card">
      <div className="extras-card__head">
        <h2 className="recipe__heading extras-card__title">
          <ShoppingCart size={18} /> Extra Ingredients
        </h2>
        <button
          type="button"
          className="extras-card__addall"
          onClick={addAll}
          disabled={status === 'placing' || cart.length === items.length}
        >
          Add all
        </button>
      </div>

      <ul className="extras-list">
        {items.map((item) => {
          const added = inCart(item)
          return (
            <li key={item} className="extras-item">
              <span className="extras-item__name">{item}</span>
              <button
                type="button"
                className={`extras-item__btn ${added ? 'extras-item__btn--added' : ''}`}
                onClick={() => toggle(item)}
                disabled={status === 'placing'}
              >
                {added ? (
                  <>
                    <Check size={14} /> Added
                  </>
                ) : (
                  <>
                    <Plus size={14} /> Add to Cart
                  </>
                )}
              </button>
            </li>
          )
        })}
      </ul>

      <div className="extras-card__footer">
        <span className="extras-card__count">
          <ShoppingCart size={15} />
          {cart.length} item{cart.length === 1 ? '' : 's'} in cart
        </span>
        <button
          type="button"
          className="buy-btn"
          onClick={buy}
          disabled={cart.length === 0 || status === 'placing'}
        >
          {status === 'placing' ? (
            <>
              <Loader2 size={16} className="spin" /> Placing order...
            </>
          ) : (
            'Buy'
          )}
        </button>
      </div>

      {status === 'placing' && (
        <div className="order-status">
          <Loader2 size={16} className="spin" /> Placing your order...
        </div>
      )}
      {status === 'placed' && (
        <div className="order-status order-status--done">
          <Check size={16} /> Order placed! Your ingredients are on the way. 🎉
        </div>
      )}
    </section>
  )
}
