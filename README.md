## Yokai Monitoring Dashboard

SPA для центра наблюдения за духовной активностью Токио. Интерфейс построен по принципам Feature-Sliced Design, использует Next.js (App Router), TanStack Query и SCSS Modules. Все данные мокируются через Next Route Handlers, а изменение уровней угрозы транслируется через Server-Sent Events.

### Основные возможности

- Список актуальных аномалий: имя, локация, уровень угрозы, статус.
- Кнопка `Capture` для мгновенного отправления отряда с оптимистичным обновлением состояния и откатом при ошибке (30% шанс неудачи).
- Real-time обновление уровня угрозы каждые 5 секунд через SSE.
- Уведомления об успехе/ошибке операций.

### Технологии

- Next.js 14 (App Router), React 18
- TanStack Query 5
- Zod для строгой схемы данных
- SCSS Modules
- Docker + Docker Compose для запуска

### Локальный запуск

```bash
npm install
npm run dev
# приложение доступно на http://localhost:3000/monitoring
```

### Запуск через Docker Compose

```bash
docker-compose up --build
```

Контейнер поднимет dev-сервер Next.js на порту `3000`.

### Структура

- `src/app` – маршруты Next.js и провайдеры.
- `src/entities`, `src/features`, `src/widgets`, `src/pages`, `src/shared` – слои FSD.
- `src/server` – in-memory хранилище и имитация событий.

### Маршруты API

- `GET /api/anomalies` – список аномалий.
- `POST /api/anomalies/:id/capture` – попытка захвата.
- `GET /api/anomalies/stream` – SSE-поток изменений.
