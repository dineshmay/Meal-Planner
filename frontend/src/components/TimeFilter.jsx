import { useState, useRef, useEffect } from 'react'
import { Clock, ChevronDown, Check } from 'lucide-react'

export const TIME_OPTIONS = [
  { value: 'under15', label: 'Under 15 Minutes' },
  { value: 'under30', label: 'Under 30 Minutes' },
  { value: 'under45', label: 'Under 45 Minutes' },
  { value: 'over45', label: '45+ Minutes' },
  { value: 'any', label: 'Any Time' },
]

export default function TimeFilter({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const current = TIME_OPTIONS.find((o) => o.value === value) || TIME_OPTIONS[4]

  return (
    <div className="filter" ref={ref}>
      <label className="filter__label">Cooking Time</label>
      <button
        type="button"
        className="filter__control"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Clock size={16} className="filter__icon" />
        <span>{current.label}</span>
        <ChevronDown size={16} className="filter__caret" />
      </button>

      {open && (
        <div className="dropdown">
          <ul className="dropdown__list" role="listbox">
            {TIME_OPTIONS.map((o) => (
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
