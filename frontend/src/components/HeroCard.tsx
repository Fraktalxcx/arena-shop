import { Link } from 'react-router-dom'
import type { HeroCard as HeroCardModel } from '../data/hero-types'
import { publicAsset } from '../utils/publicAsset'
import './HeroCard.css'

type Props = {
  hero: HeroCardModel
}

export function HeroCard({ hero }: Props) {
  return (
    <Link className="hero-card-link" to={`/hero/${hero.id}`}>
      <article className="hero-card-body">
        <div className="hero-card-main">
          {hero.portraitUrl ? (
            <div className="hero-card-portrait">
              <img
                src={publicAsset(hero.portraitUrl)}
                alt={hero.name}
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.currentTarget.style.visibility = 'hidden'
                }}
              />
            </div>
          ) : null}
          <div className="hero-card-content">
            <div className="hero-card-top">
              <p className="tier">{hero.tier}</p>
              <p className="difficulty">{hero.difficulty}</p>
            </div>
            <h3 className="hero-card-title">{hero.name}</h3>
            <p className="hero-meta">
              {hero.role} / {hero.lane}
            </p>
            <p className="hero-summary">{hero.summary}</p>
          </div>
        </div>
        <div className="stats hero-card-stats">
          <span>ВР {hero.winRate}%</span>
          <span>ПР {hero.pickRate}%</span>
        </div>
      </article>
    </Link>
  )
}
