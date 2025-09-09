// server.js

import Koa from "koa";
import Router from "@koa/router";
import bodyParser from "koa-bodyparser";
import cors from "@koa/cors";


const app = new Koa();

// Разрешаем CORS
app.use(cors({ origin: "http://localhost:3000" }));

// Middleware для парсинга JSON
app.use(bodyParser());

const router = new Router();

// Простой маршрут
router.get("/", (ctx) => {
  ctx.body = "Привет! Это Koa сервер 🚀";
});

// API пример: вернуть список пользователей
router.get("/users", (ctx) => {
  ctx.body = [
    { id: 1, name: "Дмитрий" },
    { id: 2, name: "Илья" },
  ];
});

// API пример: добавить пользователя
router.post("/users", (ctx) => {
  const user = ctx.request.body;
  ctx.status = 201;
  ctx.body = { message: "Пользователь добавлен", user };
});

// Подключаем маршруты
app.use(router.routes()).use(router.allowedMethods());

// Запуск
app.listen(7000, () => {
  console.log("Сервер запущен на http://localhost:7000");
});
