# 1/8 Earth Landing

Статический лендинг под событие:
`1/8 Земли: Визионеры России. Промышленность, которую невозможно (было) представить`.

## Локальный запуск

В папке проекта:

```bash
python -m http.server 8080
```

Открыть: `http://localhost:8080`

## Структура

- `index.html` - разметка 6 блоков лендинга
- `styles.css` - стили, адаптив и анимации
- `script.js` - интерактив коллажа и reveal-анимации
- `assets/cover.jpg` - изображение для блока "Визионеры"

## Деплой

### Vercel

- Импортируйте репозиторий в Vercel
- Framework Preset: `Other`
- Build Command: пусто
- Output Directory: `.`
- Файл `vercel.json` уже добавлен

### Netlify

- New site from Git -> выбрать репозиторий
- Build command: пусто
- Publish directory: `.`
- Файл `netlify.toml` уже добавлен

### GitHub Pages

- Запушьте содержимое проекта в репозиторий
- Включите Pages: Source `Deploy from a branch`, Branch `main` (`/root`)
- Файл `.nojekyll` уже добавлен
