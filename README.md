# 🦊 FoxRitual

Персональное wellness-приложение для 30-дневной программы пилатеса, ежедневных ритуалов и дневника настроения.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-blue)](https://foxritual.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> React + TypeScript + Vite. Работает без бэкенда — все данные в localStorage.

---

## ✨ Функциональность

- **Главная** — сводка дня, прогресс ритуалов, следующая тренировка
- **Тренировка** — 30-дневная программа пилатеса с видео и таймером
- **Планер** — ежедневные ритуалы с чекбоксами и календарём
- **Дневник** — запись настроения с эмодзи и заметками
- **Рецепты** — clean eating с фильтрами по категориям
- **Профиль** — статистика, система рангов, сброс прогресса

### Дополнительно
- **PWA** — установка на телефон как нативное приложение
- **Онбординг** — приветственный экран при первом запуске
- **«Что нового»** — шторка с обновлениями при каждом релизе
- **Система рангов** — 6 уровней от «Новичок» до «Лисичка Фокс» (30 дней)

---

## 🛠 Стек

- **React 19** + **TypeScript**
- **Vite 5**
- **Tailwind CSS** (кастомная палитра: cream, chocolate, gold, latte, khaki)
- **React Router v7**
- **lucide-react** — иконки
- **localStorage** — хранение данных (префикс `foxritual_`)

---

## 🚀 Запуск

```bash
npm install
npm run dev      # http://localhost:5000
npm run build    # production build
npm run check    # проверка стандартов AGENTS.md

## История изменений

Подробный лог всех версий — в [CHANGELOG.md](./CHANGELOG.md).
