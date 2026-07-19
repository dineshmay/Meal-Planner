import { useState, useRef, useEffect } from 'react'
import { Salad, ChevronDown } from 'lucide-react'
import { dietaryOptions } from '../data/filters.js'

export default function DietaryFilter({ selected, onChange }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const toggle = (item) => {
    if (selected.includes(item)) {
      onChange(selected.filter((s) => s !== item))
    } else {
      onChange([...selected, item])
    }
  }

  const label =
    selected.length > 0
      ? `${selected.length} selected`
      : 'Any Preference'

  return (
    <div className="filter" ref={ref}>
      <label className="filter__label">Dietary Preferences</label>
      <button
        type="button"
        className="filter__control"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Salad size={16} className="filter__icon" />
        <span className={selected.length ? '' : 'muted'}>{label}</span>
        <ChevronDown size={16} className="filter__caret" />
      </button>

      {open && (
        <div className="dropdown">
          <ul className="dropdown__list" role="listbox" aria-multiselectable="true">
            {dietaryOptions.map((item) => (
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
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
