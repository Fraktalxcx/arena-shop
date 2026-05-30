import { observer } from 'mobx-react-lite'
import { Link } from 'react-router-dom'
import { HeroCard } from '../components/HeroCard'
import { HashNavLink } from '../components/HashNavLink'
import { useScrollToHash } from '../hooks/useScrollToHash'
import { heroesStore } from '../stores/heroesStore'

export const HomePage = observer(function HomePage() {
  useScrollToHash()

  return (
    <>
      <section className="hero">
        <h1>⚔️ Легендарная База Героев</h1>
        <p className="hero-text">
          На главной странице показываем актуальную мету и карточки героев, а в
          деталях героя — лучшие сборки, мини-гайд и базовая аналитика.
        </p>
        <div className="hero-actions">
          <HashNavLink id="meta" className="btn-link primary">
            Открыть мету патча
          </HashNavLink>
          <HashNavLink id="heroes" className="btn-link ghost">
            Смотреть всех героев
          </HashNavLink>
        </div>
      </section>

      <section id="meta" className="section">
        <h2>Мета героев (топ по винрейту)</h2>
        <div className="meta-grid">
          {heroesStore.metaHeroes.map((hero) => (
            <Link key={hero.id} to={`/hero/${hero.id}`} className="meta-card-link">
              <article className="meta-card">
                <p className="tier">{hero.tier}</p>
                <h3>{hero.name}</h3>
                <p>
                  {hero.role} / {hero.lane}
                </p>
                <p>Винрейт: {hero.winRate}%</p>
                <p>Пикрейт: {hero.pickRate}%</p>
              </article>
            </Link>
          ))}
        </div>
      </section>

      <section id="heroes" className="section">
        <div className="section-head">
          <h2>Все герои</h2>
          <div className="filters">
            {heroesStore.roles.map((role) => (
              <button
                key={role}
                type="button"
                className={role === heroesStore.activeRole ? 'chip active' : 'chip'}
                onClick={() => heroesStore.setActiveRole(role)}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        <div className="heroes-grid">
          {heroesStore.filteredHeroes.map((hero) => (
            <HeroCard key={hero.id} hero={hero} />
          ))}
        </div>
      </section>

      <section id="template" className="section">
        <h2>Что будет внутри страницы героя</h2>
        <div className="grid">
          <article className="card">
            <h3>Сборки</h3>
            <p>2–3 лучших билда: стандарт, анти-танк, безопасный вариант.</p>
          </article>
          <article className="card">
            <h3>Ранг и матчапы</h3>
            <p>Ранг S/A, сильные и слабые матчапы, когда лучше не пикать.</p>
          </article>
          <article className="card">
            <h3>Мини-гайд</h3>
            <p>Ротация по минутам, пик силы, частые ошибки и советы.</p>
          </article>
        </div>
      </section>
    </>
  )
})
