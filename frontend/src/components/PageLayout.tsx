import { Link, Outlet } from 'react-router-dom'
import { HashNavLink } from './HashNavLink'

export function PageLayout() {
  return (
    <div className="page">
      <header className="topbar">
        <Link to="/" className="brand-link">
          <p className="brand">MLBB База героев</p>
        </Link>
        <nav className="nav">
          <HashNavLink id="meta">Мета</HashNavLink>
          <HashNavLink id="heroes">Герои</HashNavLink>
          <HashNavLink id="template">Шаблон карточки</HashNavLink>
        </nav>
      </header>
      <Outlet />
    </div>
  )
}
