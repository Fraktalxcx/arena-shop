![Marketplace Banner](https://img.shields.io/badge/🎮%20ARENA%20SHOP-Legendary%20Marketplace-FF6B35?style=for-the-badge&logo=gamepad)

# ⚔️ ARENA SHOP

Легендарный маркетплейс для героев. Торгуй, покупай, побеждай!

## 🎯 Миссия

- Овладеть магией `MobX` на боевом React-приложении
- Раскрыть силу `SQL` через живые таблицы и запросы
- Создать мощный backend на `FastAPI` с AI-рекомендациями
- Защитить приложение `Playwright` e2e-тестами

## Live demo

- **GitHub Pages:** https://fraktalxcx.github.io/arena-shop/
- **Репозиторий:** https://github.com/Fraktalxcx/arena-shop

На Pages деплоится только `frontend` (статика). Backend и e2e — в планах, на работу сайта сейчас не влияют.

## Структура

- `frontend` — клиентское приложение (деploy на GitHub Pages).
- `backend` — API, бизнес-логика, работа с БД и AI (пока только README).
- `tests-e2e` — end-to-end тесты (пока только README).
- `docs` — документация по архитектуре, SQL и собеседованию.

## Деплой на GitHub Pages

1. Push в ветку `main` — workflow `.github/workflows/deploy-pages.yml` собирает `frontend` и публикует `dist`.
2. В GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions** (один раз).
3. Локальная проверка production-сборки:

```bash
cd frontend
npm install
npm run build
npm run preview
```

Открой http://localhost:4173/arena-shop/ — так же будет на GitHub Pages.

## 🗺️ Этапы боевой подготовки

1. ⚙️ Базовый каркас и конфигурация
2. 🎨 Frontend с MobX (`observable/action/computed`)
3. 🔧 Backend API + SQL-слой
4. 🤖 AI endpoint и обработка ошибок
5. 🧪 E2E тесты на Playwright
6. 🏆 Финальная упаковка для собеседования

---

<div align="center">

### 🌟 Добро пожаловать в ARENA SHOP 🌟

![MLBB Style](https://img.shields.io/badge/⚡%20Powered%20by%20Magic-React%20%7C%20FastAPI%20%7C%20MobX-9C27B0?style=flat-square)

*Где каждый товар — легендарный артефакт, а каждый покупатель — герой!*

</div>
