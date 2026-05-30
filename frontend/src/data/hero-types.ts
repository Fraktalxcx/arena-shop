/** Роль героя — на русском (и в данных, и в фильтрах UI). */
export type HeroRole = 'Боец' | 'Стрелок' | 'Маг' | 'Танк' | 'Поддержка' | 'Убийца'

export type HeroLane = 'Линия опыта' | 'Лес' | 'Мид' | 'Линия золота' | 'Роум'

export type HeroDifficulty = 'Низкая' | 'Средняя' | 'Высокая'

export type HeroCard = {
  /** Латиница/ключ для URL и логики (например nolan). */
  id: string
  /** Имя для отображения (русское). */
  name: string
  /** Портрет (URL с Fandom / CDN, подставляется скриптом `scripts/scrape-fandom-heroes.mjs`). */
  portraitUrl: string
  role: HeroRole
  lane: HeroLane
  tier: 'S+' | 'S' | 'A'
  winRate: number
  pickRate: number
  difficulty: HeroDifficulty
  summary: string
  bestBuild: string[]
  tags: string[]
}
