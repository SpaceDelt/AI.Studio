# AI Creative Studio — Portfolio Site

## Деплой на Vercel (3 минуты)

### Вариант 1: Через GitHub (рекомендую)

1. Создай репозиторий на GitHub
2. Загрузи туда все файлы из этой папки
3. Зайди на [vercel.com](https://vercel.com) → Sign Up с GitHub
4. Нажми **"Add New Project"**
5. Выбери свой репозиторий
6. Vercel сам определит Vite — просто нажми **Deploy**
7. Через ~60 секунд сайт будет жить на `your-project.vercel.app`

### Вариант 2: Через Vercel CLI

```bash
npm install -g vercel
cd ai-creative-studio
npm install
vercel
```

Следуй инструкциям в терминале. Готово.

### Вариант 3: Drag & Drop

1. Локально выполни:
```bash
npm install
npm run build
```
2. Зайди на [vercel.com](https://vercel.com) → New Project
3. Перетащи папку `dist/` в окно браузера
4. Done

## Кастомный домен

После деплоя: Settings → Domains → добавь свой домен.
Vercel автоматически настроит SSL.

## Структура проекта

```
├── index.html          # Entry point
├── package.json        # Dependencies
├── vite.config.js      # Vite config
├── vercel.json         # Vercel settings
└── src/
    ├── main.jsx        # React bootstrap
    └── Portfolio.jsx   # Main component (весь сайт)
```
