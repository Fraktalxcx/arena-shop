import { Link, useParams } from 'react-router-dom'
import { HashNavLink } from '../components/HashNavLink'
import { getHeroById } from '../data/heroes'
import { publicAsset } from '../utils/publicAsset'
import './HeroDetailPage.css'

export function HeroDetailPage() {
  const { heroId } = useParams<{ heroId: string }>()
  const hero = heroId ? getHeroById(heroId) : undefined

  if (!hero) {
    return (
      <section className="hero-detail section">
        <p className="hero-detail-muted">Герой не найден.</p>
        <Link to="/" className="hero-detail-back">
          ← На главную
        </Link>
      </section>
    )
  }

  return (
    <article className="hero-detail">
      <div className="hero-detail-breadcrumb">
        <Link to="/">Главная</Link>
        <span aria-hidden="true"> / </span>
        <span>{hero.name}</span>
      </div>

      <header className="hero-detail-header">
        <div className="hero-detail-header-content">
          <div className="hero-detail-badges">
            <span className="tier">{hero.tier}</span>
            <span className="hero-detail-diff">{hero.difficulty}</span>
          </div>
          <h1 className="hero-detail-title">{hero.name}</h1>
          <p className="hero-detail-sub">
            {hero.role} · {hero.lane}
          </p>
          <div className="hero-detail-stats">
            <span className="pill">ВР {hero.winRate}%</span>
            <span className="pill">ПР {hero.pickRate}%</span>
          </div>
          <p className="hero-detail-lead">{hero.summary}</p>
        </div>
        {hero.portraitUrl ? (
          <div className="hero-detail-portrait">
            <img
              src={publicAsset(hero.portraitUrl)}
              alt={hero.name}
              loading="eager"
              decoding="async"
              onError={(e) => {
                e.currentTarget.closest('.hero-detail-portrait')?.classList.add('is-hidden')
              }}
            />
          </div>
        ) : null}
      </header>

      <div className="hero-detail-grid">
        <section className="hero-detail-panel">
          <h2>Основная сборка</h2>
          <ol className="hero-detail-list">
            {hero.bestBuild.map((item, i) => (
              <li key={item}>
                <span className="hero-detail-slot">{i + 1}</span>
                {item}
              </li>
            ))}
          </ol>
        </section>

        <section className="hero-detail-panel">
          <h2>Стиль игры</h2>
          <div className="hero-detail-tags">
            {hero.tags.map((tag) => (
              <span key={tag} className="tag-pill">
                {tag}
              </span>
            ))}
          </div>
        </section>

        <section className="hero-detail-panel wide">
          <h2>Мини-гайд (заготовка)</h2>
          <ul className="hero-detail-bullets">
            <li>
              <strong>Ранний гейм:</strong> фарм и безопасные размены, не
              форсируйте убийства без информации по карте.
            </li>
            <li>
              <strong>Мидгейм:</strong> работа вокруг объектов и видения —
              сильная сторона роли «{hero.role}» в типовом драфте.
            </li>
            <li>
              <strong>Лейт:</strong> держите позицию по роли; сборка выше —
              ориентир для соло-ранга, подстройте предметы под врага.
            </li>
          </ul>
        </section>
      </div>

      <footer className="hero-detail-footer">
        <HashNavLink id="heroes" className="hero-detail-back">
          ← К списку героев
        </HashNavLink>
      </footer>
    </article>
  )
}
