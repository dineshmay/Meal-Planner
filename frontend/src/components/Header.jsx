import { Link } from 'react-router-dom'
import { Search, User, LogOut } from 'lucide-react'

export default function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="logo">Tasty Vitality</Link>

        <div className="header__search">
          <Search size={16} className="header__search-icon" />
          <input type="text" placeholder="Search recipes..." />
        </div>

        <div className="header__actions">
          <button className="icon-btn" aria-label="Account">
            <User size={18} />
          </button>
          <button className="icon-btn" aria-label="Log out">
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </header>
  )
}
