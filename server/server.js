const path = require('path');
const express = require('express');

const app = express();
const PORT = 3000;

// Локальний каталог книг (Варіант 9 — Трекер прочитаних книг)
const books = [
  {
    id: 101,
    title: 'Елегантний всесвіт',
    author: 'Браян Грін',
    pages: 400,
    currentPage: 140,
    finished: false,
    status: 'reading'
  },
  {
    id: 102,
    title: 'Таємна історія',
    author: 'Донна Тарт',
    pages: 560,
    currentPage: 560,
    finished: true,
    status: 'completed'
  },
  {
    id: 103,
    title: 'Ніби ми злодії',
    author: 'М.Л. Ріо',
    pages: 430,
    currentPage: 430,
    finished: true,
    status: 'completed'
  },
  {
    id: 104,
    title: 'Оповідь про мистецтво',
    author: 'Ернст Гомбріх',
    pages: 990,
    currentPage: 210,
    finished: false,
    status: 'gaveup'
  },
  {
    id: 105,
    title: 'Орландо',
    author: 'Вірджинія Вульф',
    pages: 270,
    currentPage: 0,
    finished: false,
    status: 'planned'
  }
];

// Роздаємо статичні файли з кореня проєкту (index.html, css/, js/, assets/)
app.use(express.static(path.join(__dirname, '..')));

// GET /api/books — повертає масив книг у JSON
app.get('/api/books', (req, res) => {
  res.status(200).json(books);
});

// GET /api/books/:id — повертає одну книгу або 404
app.get('/api/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const foundBook = books.find((b) => b.id === id);

  if (!foundBook) {
    return res.status(404).json({ error: 'Книгу не знайдено' });
  }

  return res.status(200).json(foundBook);
});

// Будь-який неіснуючий /api/... маршрут — 404 у JSON
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Маршрут API не знайдено' });
});

app.listen(PORT, () => {
  console.log(`Сервер запущено: http://localhost:${PORT}`);
});