import { useState, useRef, useEffect } from 'react'
import { Wallet, ChevronDown, Check } from 'lucide-react'
import { budgetOptions } from '../data/filters.js'

export default function BudgetFilter({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const current = budgetOptions.find((o) => o.value === value) || budgetOptions[0]

  return (
    <div className="filter" ref={ref}>
      <label className="filter__label">Budget</label>
      <button
        type="button"
        className="filter__control"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Wallet size={16} className="filter__icon" />
        <span>{current.label}</span>
        <ChevronDown size={16} className="filter__caret" />
      </button>

      {open && (
        <div className="dropdown">
          <ul className="dropdown__list" role="listbox">
            {budgetOptions.map((o) => (
              <li key={o.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={o.value === value}
                  className={`option ${o.value === value ? 'option--active' : ''}`}
                  onClick={() => {
                    onChange(o.value)
                    setOpen(false)
                  }}
                >
                  <span>{o.label}</span>
                  {o.value === value && <Check size={15} />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
