# Backend (FastAPI + SQL + AI)

## Назначение

API-слой проекта: отдает товары, принимает действия корзины и обрабатывает AI-запросы.

## Целевые endpoint'ы MVP

- `GET /products`
- `GET /products/{id}`
- `POST /orders`
- `POST /ai/recommend`

## Что важно реализовать

- Четкие request/response схемы через Pydantic.
- Работа с SQL (SELECT, WHERE, JOIN, GROUP BY на проектных таблицах).
- Надежная обработка ошибок AI API (fallback ответ).
