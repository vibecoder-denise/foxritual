# FoxRitual — Changelog

## v1.2 — Онбординг и PWA (май 2026)

### Добавлено
- **Экран онбординга** при первом запуске — два шага: приветствие и ввод имени
- **Favicon** — кастомная иконка лисички в стиле приложения (SVG)
- **PWA-манифест** (`manifest.json`) — приложение можно установить на главный экран телефона
- **Мета-теги** для мобильных браузеров: theme-color, apple-mobile-web-app-*
- **Модальное окно «Что нового»** — показывается один раз при каждом крупном обновлении
- **Исправление 502/блокировки хоста** — настроен `server.host: true` и `allowedHosts: true` в Vite

### Изменено
- `vite.config.ts` — добавлены `server.host`, `server.port`, `server.strictPort`, `server.allowedHosts`
- `index.html` — добавлены теги favicon, manifest, PWA meta
- `src/App.tsx` — добавлен флоу онбординга и показ «Что нового»

---

## v1.3 — Сброс прогресса (май 2026)

### Добавлено
- **Кнопка «Начать заново»** в разделе Профиль — иконка со стрелкой в правом углу карточки
- **Модальное окно подтверждения** (`ResetConfirm`) — перечисляет что будет удалено, требует явного подтверждения
- **Функция `resetProgress()`** в `storage.ts` — очищает тренировки, ритуалы, дневник и серию; сохраняет имя профиля, обновляет `createdAt`

### Что сбрасывается / что сохраняется
| Данные | Действие |
|---|---|
| Выполненные тренировки | Удаляются |
| Отметки ритуалов | Удаляются |
| Записи дневника | Удаляются |
| Серия дней подряд | Обнуляется |
| Имя профиля | Сохраняется |

---

## v1.1 — Рефакторинг и стандарты кода (апрель–май 2026)

### Рефакторинг (было → стало)

#### Хуки (вынесены из страниц)
| До | После |
|---|---|
| Логика стрика прямо в `Profile.tsx` | `src/hooks/useStreak.ts` |
| Логика дневника прямо в `Diary.tsx` | `src/hooks/useDiary.ts` |
| Статистика профиля в `Profile.tsx` | `src/hooks/useProfileStats.ts` |
| Логика тренировок в `Workout.tsx` | `src/hooks/useWorkoutLogs.ts` |

#### Компоненты (вынесены из страниц)
| До | После |
|---|---|
| DaySelector прямо в `Workout.tsx` (220+ строк) | `src/components/DaySelector.tsx` |
| VideoArea прямо в `Workout.tsx` | `src/components/VideoArea.tsx` |
| ProgressGrid прямо в `Workout.tsx` | `src/components/ProgressGrid.tsx` |

#### Библиотечные модули (вынесены в lib/)
| До | После |
|---|---|
| Логика рангов в нескольких местах | `src/lib/ranks.ts` — MILESTONES + getRank |
| Утилиты дат размазаны по файлам | `src/lib/calendarUtils.ts` |

### Добавлено: живой стандарт кода (`AGENTS.md`)
- Файл `AGENTS.md` с 7 правилами для Claude/Cursor
- Скрипт `scripts/check-agents.mjs` — автоматически проверяет 7 правил:
  1. Файл ≤ 150 строк
  2. Пропсы компонента ≤ 5
  3. Нет импортов storage в `components/` и `pages/`
  4. Не более 1 `useEffect` на файл
  5. Не-JSX функции ≤ 20 строк
  6. Нейминг: компоненты → PascalCase.tsx, хуки → usePascalCase.ts, lib → camelCase.ts
  7. Нет типа `any`
- Pre-commit git hook — блокирует коммит при нарушениях
- `package.json` — скрипт `"check": "node scripts/check-agents.mjs"`

### Результат рефакторинга
- 29 файлов — 0 нарушений
- Все файлы ≤ 150 строк
- 0 использований типа `any`

---

## v1.0 — Первая версия (апрель 2026)

### Стек
- React 19 + TypeScript + Vite 8
- Tailwind CSS с кастомной палитрой (cream, chocolate, gold, latte, khaki)
- React Router v7
- lucide-react для иконок
- localStorage (префикс `foxritual_`) — без бэкенда

### Страницы
| Страница | Описание |
|---|---|
| `/` — Home | Сводка дня: прогресс ритуалов, тренировка, быстрые ссылки |
| `/workout` — Workout | 30-дневная программа пилатеса с видео и таймером |
| `/planner` — Planner | Ежедневные ритуалы с чекбоксами и календарём |
| `/diary` — Diary | Дневник настроения с эмодзи и заметками |
| `/recipes` — Recipes | Рецепты в стиле clean eating с фильтрами |
| `/profile` — Profile | Статистика, ранги, плейлист для тренировок |

### Система рангов
```
Новичок → Начинающая (3 дня) → Любительница (7) →
Девушка дисциплины (14) → Богиня ритуалов (21) → Лисичка Фокс (30)
```

### Хранилище данных (localStorage)
| Ключ | Тип | Описание |
|---|---|---|
| `foxritual_habits` | `Record<date, Record<id, boolean>>` | Отметки ритуалов по датам |
| `foxritual_diary` | `Record<date, DiaryEntry>` | Записи дневника |
| `foxritual_workouts` | `WorkoutLog[]` | Завершённые тренировки |
| `foxritual_streak` | `number` | Текущая серия |
| `foxritual_profile` | `UserProfile` | Имя и дата начала |
| `foxritual_whats_new_seen_v` | `string` | Последняя просмотренная версия «Что нового» |
