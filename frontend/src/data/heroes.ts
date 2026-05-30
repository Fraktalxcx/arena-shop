import type { HeroCard } from './hero-types'
import { buildAllHeroes } from './heroes-catalog'

export type { HeroCard, HeroDifficulty, HeroLane, HeroRole } from './hero-types'

/** Полный каталог: детальные карточки для ключевых героев + шаблон для остальных из `heroes-ru-source`. */
export const heroes = buildAllHeroes()

const heroById = new Map<string, HeroCard>(heroes.map((h) => [h.id, h]))

export function getHeroById(id: string): HeroCard | undefined {
  return heroById.get(id)
}
