# Архитектура MarketMind MVP

## Общая схема

```mermaid
flowchart LR
  user[User] --> front[ReactTsMobXFrontend]
  front --> api[FastAPIBackend]
  api --> db[(PostgreSQLOrSQLite)]
  api --> llm[GroqOrDeepSeekAPI]
  api --> front
```

## Слои системы

### 1) Frontend (React + MobX)

- Отвечает за UI и пользовательские действия.
- Хранит состояние в MobX store.
- Дергает backend API для данных каталога и AI-рекомендаций.

### 2) Backend (FastAPI)

- Принимает HTTP-запросы от frontend.
- Работает с базой данных (товары, категории, корзина/заказ).
- Интегрируется с Groq API (или DeepSeek API) для блока рекомендаций.

### 3) Database (PostgreSQL/SQLite)

- Хранит сущности маркетплейса.
- Позволяет тренировать SQL-запросы для собеседования.

### 4) E2E tests (Playwright)

- Проверяют пользовательские сценарии:
  - открытие каталога;
  - фильтрация;
  - добавление в корзину.

## Базовые сущности БД

- `categories`
- `products`
- `orders`
- `order_items`

## Технические принципы MVP

- Минимальный рабочий объем без перегруза.
- Прозрачная архитектура, которую легко объяснить на собеседовании.
- Стабильные простые сценарии важнее "фич ради фич".
