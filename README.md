# Владимир-мебель | Интернет-магазин мебели

Современный интернет-магазин мебели, созданный с использованием монорепозитория Turborepo.

## Технологический стек

### Backend
- **Fastify** - быстрый веб-фреймворк
- **MongoDB** + Mongoose - база данных
- **JWT** - авторизация
- **Zod** - валидация
- **Swagger** - документация API

### Frontend
- **Vue 3** + Composition API
- **Vue Router** - маршрутизация
- **Pinia** - управление состоянием
- **Tailwind CSS** - стили
- **Axios** - HTTP клиент

### Общее
- **TypeScript** - типизация
- **Turborepo** - монорепозиторий
- **pnpm** - пакетный менеджер

## Структура проекта

```
vladimir-mebel/
├── apps/
│   ├── api/          # Backend API (Fastify)
│   ├── web/          # Frontend (Vue 3)
│   └── admin/        # Админ-панель (Vue 3)
├── packages/
│   ├── shared-types/ # Общие типы TypeScript
│   └── ui/           # Переиспользуемые UI компоненты
└── pnpm-workspace.yaml
```

## Установка и запуск

### Предварительные требования
- Node.js >= 18
- MongoDB (установлена локально)
- pnpm

### 1. Установка зависимостей
```bash
pnpm install
```

### 2. Настройка переменных окружения

Файл `apps/api/.env` уже настроен для локальной разработки:
```
PORT=4000
MONGODB_URI=mongodb://localhost:27017/vladimir-mebel
JWT_SECRET=vladimir-mebel-super-secret-jwt-key-2024
CORS_ORIGIN=http://localhost:3000,http://localhost:3001
```

### 3. Запуск MongoDB
Убедитесь, что MongoDB запущена на вашем компьютере.

### 4. Заполнение базы данных
```bash
pnpm seed
```

Создаст тестовых пользователей:
- **Админ**: admin@vladimir-mebel.ru / admin123456
- **Покупатель**: customer@example.com / customer123

### 5. Запуск приложения
```bash
pnpm dev
```

Запустит все приложения одновременно:
- **API**: http://localhost:4000
- **Frontend**: http://localhost:3000
- **Админ-панель**: http://localhost:3001
- **Swagger документация**: http://localhost:4000/docs

## Функциональность

### Интернет-магазин (Frontend)
- 🏠 Главная страница с популярными товарами
- 📦 Каталог товаров с фильтрацией и поиском
- 🛒 Корзина с сохранением в localStorage
- 💳 Оформление заказа (требуется авторизация)
- 👤 Регистрация и авторизация
- 📋 Профиль пользователя
- ℹ️ Статические страницы: О нас, Контакты, Доставка

### Админ-панель
- 📊 Дашборд со статистикой
- 📦 Управление товарами (CRUD)
- 📁 Управление категориями (CRUD)
- 🛍️ Управление заказами (изменение статуса)
- 👥 Управление пользователями (изменение ролей)

### API Endpoints
- `POST /api/auth/register` - Регистрация
- `POST /api/auth/login` - Авторизация
- `GET /api/products` - Список товаров
- `GET /api/categories` - Список категорий
- `POST /api/orders` - Создание заказа
- `GET /api/admin/stats` - Статистика (admin)

## Дизайн
- Современный минималистичный дизайн
- Адаптивная верстка (mobile-first)
- CSS переменные для легкой кастомизации
- Анимации и переходы
- Tailwind CSS утилиты

## Пакеты

### @vladimir-mebel/shared-types
Общие TypeScript типы для фронтенда и бэкенда:
- IUser, IUserResponse
- IProduct, IProductResponse
- ICategory, ICategoryResponse
- IOrder, IOrderResponse
- IApiResponse, IPaginatedResponse

### @vladimir-mebel/ui
Переиспользуемые UI компоненты:
- Button, Input, Card
- Modal, Badge, Spinner
- Pagination

## Лицензии
Изображения товаров используют Unsplash (лицензия Unsplash).

## Разработка

### Добавление нового товара
Через админ-панель или API:
```bash
curl -X POST http://localhost:4000/api/products \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"name":"Диван","price":50000,"categoryId":"..."}'
```

### Просмотр логов
```bash
# Логи API
pnpm --filter @vladimir-mebel/api dev

# Логи Frontend
pnpm --filter @vladimir-mebel/web dev