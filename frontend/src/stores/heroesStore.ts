import { makeAutoObservable } from 'mobx'
import { heroes, type HeroRole } from '../data/heroes'

export type HeroFilterRole = HeroRole | 'Все'

export class HeroesStore {
  activeRole: HeroFilterRole = 'Все'

  readonly roles: HeroFilterRole[] = [
    'Все',
    'Боец',
    'Стрелок',
    'Маг',
    'Танк',
    'Поддержка',
    'Убийца',
  ]

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true })
  }

  setActiveRole(role: HeroFilterRole) {
    this.activeRole = role
  }

  get filteredHeroes() {
    if (this.activeRole === 'Все') return heroes
    return heroes.filter((hero) => hero.role === this.activeRole)
  }

  get metaHeroes() {
    return [...heroes].sort((a, b) => b.winRate - a.winRate).slice(0, 4)
  }
}

export const heroesStore = new HeroesStore()
