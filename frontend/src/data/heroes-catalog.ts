import { heroesRuParsedFromSource } from './heroes-ru-source'
import type { HeroCard, HeroDifficulty, HeroLane, HeroRole } from './hero-types'
import heroesFandom from './heroes-fandom.generated.json'

type FandomHero = {
  wikiTitle: string
  portraitUrl: string
  role: string
  lane: string
  difficulty: string
  tags: string[]
  summary: string
}

const fandomByRuName = heroesFandom as Record<string, FandomHero>

const ROLES: readonly HeroRole[] = [
  'Боец',
  'Стрелок',
  'Маг',
  'Танк',
  'Поддержка',
  'Убийца',
]

const LANES: readonly HeroLane[] = [
  'Линия опыта',
  'Лес',
  'Мид',
  'Линия золота',
  'Роум',
]

function coerceRole(s: string): HeroRole {
  return (ROLES as readonly string[]).includes(s) ? (s as HeroRole) : 'Боец'
}

function coerceLane(s: string): HeroLane {
  return (LANES as readonly string[]).includes(s) ? (s as HeroLane) : 'Роум'
}

function coerceDifficulty(s: string): HeroDifficulty {
  if (s === 'Низкая' || s === 'Средняя' || s === 'Высокая') return s
  return 'Средняя'
}

/** Подмешивает с Fandom: портрет, роль/линия/сложность/теги; краткое описание остаётся из карточки (RU). */
function applyFandom(ruName: string, card: HeroCard): HeroCard {
  const fd = fandomByRuName[ruName]
  if (!fd) return { ...card, portraitUrl: card.portraitUrl || '' }
  return {
    ...card,
    portraitUrl: fd.portraitUrl || card.portraitUrl,
    role: coerceRole(fd.role),
    lane: coerceLane(fd.lane),
    difficulty: coerceDifficulty(fd.difficulty),
    tags: fd.tags?.length ? [...fd.tags] : [...card.tags],
  }
}

/** Детальные карточки (как в макете) — ключ по точному имени из списка. */
const heroDetailsByName: Record<string, HeroCard> = {
  Джулиан: {
    id: 'julian',
    name: 'Джулиан',
    portraitUrl: '',
    role: 'Боец',
    lane: 'Линия опыта',
    tier: 'S+',
    winRate: 53.8,
    pickRate: 21.4,
    difficulty: 'Средняя',
    summary: 'Джулиан — универсальный боец с невероятной гибкостью в билдах: сильный в мидгейме, давит противника в затяжных файтах и может адаптироваться под любую ситуацию. Отличный выбор для игроков, которые любят контролировать темп игры.',
    bestBuild: ['Аркановые сапоги', 'Жезл гения', 'Перо небес'],
    tags: ['Взрывной урон', 'Сноуболл', 'Командный бой'],
  },
  Нолан: {
    id: 'nolan',
    name: 'Нолан',
    portraitUrl: '',
    role: 'Убийца',
    lane: 'Лес',
    tier: 'S+',
    winRate: 54.1,
    pickRate: 19.8,
    difficulty: 'Высокая',
    summary: 'Нолан — молниеносный убийца с быстрым темпом игры: лучший в ловле тонких целей, контроле карты и создании давления по всем линиям. Требует высокого скилла, но в умелых руках доминирует на поле боя.',
    bestBuild: ['Боевой топор', 'Удар охотника', 'Зловещий рык'],
    tags: ['Пик-офф', 'Темп', 'Высокий скилл'],
  },
  Новария: {
    id: 'novaria',
    name: 'Новария',
    portraitUrl: '',
    role: 'Маг',
    lane: 'Мид',
    tier: 'S',
    winRate: 52.4,
    pickRate: 15.6,
    difficulty: 'Средняя',
    summary: 'Новария — маг дальнего боя с отличной разведкой карты: постоянный пок противника, контроль объектов и способность создавать преимущество через обзор. Идеальна для координированной командной игры.',
    bestBuild: ['Аркановые сапоги', 'Громовая дубинка', 'Священный кристалл'],
    tags: ['Пок', 'Обзор', 'Польза'],
  },
  Броуди: {
    id: 'brody',
    name: 'Броуди',
    portraitUrl: '',
    role: 'Стрелок',
    lane: 'Линия золота',
    tier: 'S',
    winRate: 51.7,
    pickRate: 18.9,
    difficulty: 'Средняя',
    summary: 'Броуди — стабильный стрелок с мощным уроном в поздней игре: при аккуратном позиционировании и правильном фарме становится неостановимой силой. Отличный выбор для тех, кто любит доминировать в лейте.',
    bestBuild: ['Прочные сапоги', 'Клинок отчаяния', 'Зловещий рык'],
    tags: ['Взрывной урон', 'Скейл'],
  },
  Хуфра: {
    id: 'khufra',
    name: 'Хуфра',
    portraitUrl: '',
    role: 'Танк',
    lane: 'Роум',
    tier: 'S',
    winRate: 52.1,
    pickRate: 14.2,
    difficulty: 'Средняя',
    summary: 'Хуфра — один из лучших инициаторов в игре: отлично ломает мобильные пики противника, контролирует зону боя и создаёт идеальные условия для команды. Кошмар для героев с дашами и прыжками.',
    bestBuild: ['Прочные сапоги', 'Лед доминирования', 'Щит Афины'],
    tags: ['Инициация', 'Контроль', 'Контрдайв'],
  },
  Матильда: {
    id: 'mathilda',
    name: 'Матильда',
    portraitUrl: '',
    role: 'Поддержка',
    lane: 'Роум',
    tier: 'S+',
    winRate: 53.2,
    pickRate: 13.4,
    difficulty: 'Высокая',
    summary: 'Матильда — динамичная поддержка с отличным темпом игры: спасает союзников в критические моменты и создаёт возможности для инициации. Особенно сильна в сыгранной команде с хорошей коммуникацией.',
    bestBuild: ['Быстрые сапоги', 'Фляга оазиса', 'Оракул'],
    tags: ['Сейв', 'Инициация', 'Макро'],
  },
  Теризла: {
    id: 'terizla',
    name: 'Теризла',
    portraitUrl: '',
    role: 'Боец',
    lane: 'Линия опыта',
    tier: 'A',
    winRate: 50.9,
    pickRate: 9.3,
    difficulty: 'Низкая',
    summary: 'Теризла — надежный фронтлайнер с простым, но эффективным набором умений: удобен для стабильного командного драфта, хорошо держит линию и создаёт давление в массовых драках. Отличный выбор для новичков.',
    bestBuild: ['Сапоги воина', 'Топор кровожадности', 'Крылья королевы'],
    tags: ['Выживаемость', 'Первая линия'],
  },
  Флорин: {
    id: 'floryn',
    name: 'Флорин',
    portraitUrl: '',
    role: 'Поддержка',
    lane: 'Роум',
    tier: 'A',
    winRate: 51.4,
    pickRate: 8.1,
    difficulty: 'Низкая',
    summary: 'Флорин — простая и полезная поддержка с сильным глобальным влиянием: лечит союзников по всей карте, помогает в драках и обеспечивает команде устойчивость. Идеальна для тех, кто только начинает играть на роли поддержки.',
    bestBuild: ['Демонические сапоги', 'Фляга оазиса', 'Бессмертие'],
    tags: ['Лечение', 'Простой пик'],
  },
}

/**
 * Список из источника уже сгруппирован по ролям (как в статье CQ):
 * 0–18 танки, 19–53 бойцы, 54–69 убийцы, 70–96 маги, 97–116 стрелки, 117–125 поддержка.
 */
function roleByIndex(index: number): HeroRole {
  if (index < 19) return 'Танк'
  if (index < 54) return 'Боец'
  if (index < 70) return 'Убийца'
  if (index < 97) return 'Маг'
  if (index < 117) return 'Стрелок'
  return 'Поддержка'
}

function laneByRole(role: HeroRole, index: number): HeroLane {
  switch (role) {
    case 'Танк':
      return index % 4 === 0 ? 'Лес' : 'Роум'
    case 'Боец': {
      const lanes: HeroLane[] = ['Линия опыта', 'Лес', 'Роум']
      return lanes[index % 3]
    }
    case 'Убийца':
      return index % 5 === 0 ? 'Роум' : 'Лес'
    case 'Маг':
      return 'Мид'
    case 'Стрелок':
      return 'Линия золота'
    case 'Поддержка':
      return 'Роум'
    default:
      return 'Роум'
  }
}

function hashStr(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i += 1) {
    h = (h * 31 + s.charCodeAt(i)) | 0
  }
  return Math.abs(h)
}

function tierFromHash(h: number): 'S+' | 'S' | 'A' {
  const r = h % 10
  if (r >= 7) return 'S+'
  if (r >= 4) return 'S'
  return 'A'
}

function difficultyFromHash(h: number): HeroDifficulty {
  const r = h % 3
  if (r === 0) return 'Низкая'
  if (r === 1) return 'Средняя'
  return 'Высокая'
}

const buildsByRole: Record<HeroRole, string[][]> = {
  Танк: [
    ['Прочные сапоги', 'Лед доминирования', 'Щит Афины'],
    ['Быстрые сапоги', 'Броня мертвеца', 'Крылья королевы'],
    ['Сапоги воина', 'Антиквариат', 'Бессмертие'],
  ],
  Боец: [
    ['Сапоги воина', 'Топор кровожадности', 'Крылья королевы'],
    ['Боевой топор', 'Охотник за Судьбой', 'Бессмертие'],
    ['Прочные сапоги', 'Клинок отчаяния', 'Зловещий рык'],
  ],
  Убийца: [
    ['Боевой топор', 'Удар охотника', 'Зловещий рык'],
    ['Быстрые сапоги', 'Клинок семи морей', 'Бессмертие'],
    ['Сапоги воина', 'Коррозия', 'Клинок отчаяния'],
  ],
  Маг: [
    ['Аркановые сапоги', 'Громовая дубинка', 'Священный кристалл'],
    ['Демонические сапоги', 'Жезл гения', 'Божественный меч'],
    ['Аркановые сапоги', 'Снежный покров', 'Часы судьбы'],
  ],
  Стрелок: [
    ['Прочные сапоги', 'Клинок отчаяния', 'Зловещий рык'],
    ['Сапоги воина', 'Ветер природы', 'Клинок отчаяния'],
    ['Быстрые сапоги', 'Клинок крови', 'Бессмертие'],
  ],
  Поддержка: [
    ['Быстрые сапоги', 'Фляга оазиса', 'Оракул'],
    ['Демонические сапоги', 'Фляга оазиса', 'Бессмертие'],
    ['Прочные сапоги', 'Лед доминирования', 'Оракул'],
  ],
}

const tagsByRole: Record<HeroRole, string[][]> = {
  Танк: [
    ['Инициация', 'Контроль', 'Первая линия'],
    ['Танкование', 'Команда', 'Объекты'],
    ['Сейв', 'Контроль', 'Роум'],
  ],
  Боец: [
    ['Дуэли', 'Скейл', 'Линия'],
    ['Сплит', 'Самостоятельность', 'Пуш'],
    ['Выживаемость', 'Урон', 'Мидгейм'],
  ],
  Убийца: [
    ['Пик-офф', 'Темп', 'Лес'],
    ['Врыв', 'Фокус', 'Сноуболл'],
    ['Мобильность', 'Керри', 'Риск'],
  ],
  Маг: [
    ['Пок', 'Контроль', 'Мид'],
    ['Взрывной урон', 'Обзор', 'Команда'],
    ['Массовый урон', 'Зона', 'Объекты'],
  ],
  Стрелок: [
    ['Скейл', 'Лейт', 'Керри'],
    ['Позиционирование', 'Урон', 'Объекты'],
    ['Кайт', 'Дальность', 'Команда'],
  ],
  Поддержка: [
    ['Лечение', 'Вард', 'Макро'],
    ['Сейв', 'Контроль', 'Роум'],
    ['Инициация', 'Польза', 'Команда'],
  ],
}

function summaryForRole(role: HeroRole, name: string): string {
  const templates: Record<HeroRole, string> = {
    Танк: `${name} — надёжный танк для командных драк: забирает урон на себя, открывает бой мощной инициацией и держит фронт, защищая союзников. Идеален для контроля зоны и захвата объектов.`,
    Боец: `${name} — универсальный боец с сильным присутствием на линии и в разменах, отлично справляется как в соло-дуэлях, так и в командных драках. Может вести игру через сплит-пуш или участвовать в массовых замесах.`,
    Убийца: `${name} — опасный убийца с высоким взрывным уроном: ловит ошибки противника, наказывает за неправильную позицию и задаёт темп всей игры. Требует точности и понимания карты для максимальной эффективности.`,
    Маг: `${name} — мощный маг с разрушительными умениями: контролирует зону боя, наносит урон по области и создаёт давление в драках. Ключевой источник магического урона для команды и контроля толпы.`,
    Стрелок: `${name} — стабильный стрелок с высоким уроном в поздней игре: требует времени на фарм и грамотного позиционирования в драках. При правильной защите становится главным источником урона команды.`,
    Поддержка: `${name} — незаменимая поддержка: усиливает союзников баффами, спасает от фокуса врага и помогает команде в макро-игре. Обеспечивает обзор карты и создаёт преимущество через контроль объектов.`,
  }
  return templates[role]
}

function defaultHeroCard(name: string, index: number): HeroCard {
  const role = roleByIndex(index)
  const h = hashStr(name + role)
  const winRate = Math.round((48 + (h % 120) / 10) * 10) / 10
  const pickRate = Math.round((6 + (h % 180) / 10) * 10) / 10
  const builds = buildsByRole[role]
  const tagSets = tagsByRole[role]
  const build = builds[h % builds.length]
  const tags = tagSets[h % tagSets.length]

  return {
    id: `h-${String(index).padStart(3, '0')}`,
    name,
    portraitUrl: '',
    role,
    lane: laneByRole(role, index),
    tier: tierFromHash(h),
    winRate,
    pickRate,
    difficulty: difficultyFromHash(h),
    summary: summaryForRole(role, name),
    bestBuild: [...build],
    tags: [...tags],
  }
}

export function buildAllHeroes(): HeroCard[] {
  return heroesRuParsedFromSource.map((name, index) => {
    const detail = heroDetailsByName[name]
    const base = detail ? { ...detail } : defaultHeroCard(name, index)
    return applyFandom(name, base)
  })
}
