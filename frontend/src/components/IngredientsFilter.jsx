import { useState, useRef, useEffect, useMemo } from 'react'
import { Utensils, ChevronDown, Search } from 'lucide-react'
import { ingredients as ALL_INGREDIENTS } from '../data/ingredients.js'

export default function IngredientsFilter({ selected, onChange }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const ref = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return ALL_INGREDIENTS
    return ALL_INGREDIENTS.filter((i) => i.toLowerCase().includes(q))
  }, [query])

  const toggle = (item) => {
    if (selected.includes(item)) {
      onChange(selected.filter((s) => s !== item))
    } else {
      onChange([...selected, item])
    }
  }

  const label =
    selected.length > 0
      ? `${selected.length} ingredient${selected.length > 1 ? 's' : ''} selected`
      : 'Select Ingredients...'

  return (
    <div className="filter filter--ingredients" ref={ref}>
      <label className="filter__label">Available Ingredients</label>
      <button
        type="button"
        className="filter__control"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Utensils size={16} className="filter__icon" />
        <span className={selected.length ? '' : 'muted'}>{label}</span>
        <ChevronDown size={16} className="filter__caret" />
      </button>

      {open && (
        <div className="dropdown">
          <div className="dropdown__search">
            <Search size={15} />
            <input
              autoFocus
              type="text"
              placeholder="Search ingredients..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <ul className="dropdown__list" role="listbox" aria-multiselectable="true">
            {filtered.length === 0 ? (
              <li className="dropdown__empty">No ingredients found</li>
            ) : (
              filtered.map((item) => (
                <li key={item}>
                  <label className="checkbox">
                    <input
                      type="checkbox"
                      checked={selected.includes(item)}
                      onChange={() => toggle(item)}
                    />
                    <span>{item}</span>
                  </label>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  )
}
