import { Link, Outlet } from 'react-router-dom'

export function PageLayout() {
  return (
    <div className="page">
      <header className="topbar">
        <Link to="/" className="brand-link">
          <p className="brand">MLBB База героев</p>
        </Link>
        <nav className="nav">
          <Link to="/#meta">Мета</Link>
          <Link to="/#heroes">Герои</Link>
          <Link to="/#template">Шаблон карточки</Link>
        </nav>
      </header>
      <Outlet />
    </div>
  )
}
