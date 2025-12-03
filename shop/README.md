# Интернет-магазин изделий из дерева

Интернет-магазин для продажи деревянных изделий, созданный с использованием Vue.js, Express.js и MongoDB.

## Технологии

- **Frontend**: Vue 3, Vue Router, Axios
- **Backend**: Express.js, MongoDB (Mongoose), JWT для аутентификации
- **База данных**: MongoDB

## Функциональность

- ✅ Регистрация и авторизация пользователей
- ✅ Каталог товаров с изображениями, ценами и названиями
- ✅ Фильтрация товаров по цене
- ✅ Добавление товаров в корзину (только для авторизованных пользователей)
- ✅ Управление корзиной (изменение количества, удаление товаров)

## Установка и запуск

### Требования

- Node.js (v14 или выше)
- MongoDB (локально или MongoDB Atlas)

### Backend

1. Перейдите в директорию backend:
```bash
cd backend
```

2. Установите зависимости:
```bash
npm install
```

3. Создайте файл `.env` на основе `.env.example`:
```bash
cp .env.example .env
```

4. Отредактируйте `.env` и укажите настройки MongoDB:
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/shop
JWT_SECRET=your-secret-key-change-this-in-production
```

5. Запустите сервер:
```bash
npm run dev
```

6. (Опционально) Заполните базу данных тестовыми товарами:
```bash
node seed.js
```

### Frontend

1. Перейдите в директорию frontend:
```bash
cd frontend
```

2. Установите зависимости:
```bash
npm install
```

3. Запустите dev-сервер:
```bash
npm run dev
```

Приложение будет доступно по адресу `http://localhost:5173`

## Структура проекта

```
shop/
├── backend/
│   ├── models/          # Модели MongoDB (User, Product, Cart)
│   ├── routes/          # API маршруты
│   ├── middleware/      # Middleware (auth)
│   ├── server.js        # Главный файл сервера
│   └── seed.js          # Скрипт для заполнения БД
├── frontend/
│   ├── src/
│   │   ├── views/       # Компоненты страниц
│   │   ├── router/      # Конфигурация роутера
│   │   ├── App.vue      # Главный компонент
│   │   └── api.js       # Настройка Axios
│   └── index.html
└── README.md
```

## API Endpoints

### Авторизация
- `POST /api/auth/register` - Регистрация
- `POST /api/auth/login` - Вход
- `GET /api/auth/me` - Получить текущего пользователя

### Товары
- `GET /api/products` - Получить все товары (с фильтрами по цене)
- `GET /api/products/:id` - Получить товар по ID

### Корзина
- `GET /api/cart` - Получить корзину пользователя
- `POST /api/cart/add` - Добавить товар в корзину
- `PUT /api/cart/update/:itemId` - Обновить количество товара
- `DELETE /api/cart/remove/:itemId` - Удалить товар из корзины
- `DELETE /api/cart/clear` - Очистить корзину

## Страницы

- **Главная** (`/`) - Описание магазина и кнопка перехода в каталог
- **Каталог** (`/catalog`) - Список всех товаров с возможностью фильтрации и добавления в корзину
- **Корзина** (`/cart`) - Товары в корзине с возможностью управления

