# Моя профессия моими глазами

React + Vite + Tailwind + Framer Motion. Слайды листаются вверх-вниз (колесо, ↑ ↓, Space, свайп, точки справа).

## Запуск
    npm install
    npm run dev

## Что поменять
- `src/config.js` — ссылка на ваш GitHub (по ней строится QR на последнем слайде)
- `src/slides.js` — все слайды: текст, цвет (`h`), фон (`bg`), стиль карточек (`cs`), переход (`en`), раскладка (`L`)
- Своё видео: положи mp4 в `public/videos/` и добавь в слайд `video: "/videos/name.mp4"`

## GitHub
    git init
    git add .
    git commit -m "init"
    git branch -M main
    git remote add origin https://github.com/ВАШ-НИК/moya-professiya.git
    git push -u origin main

## Vercel
vercel.com → Add New → Project → Import репозитория → Framework Preset: Vite (определится сам) → Deploy.
После каждого `git push` сайт обновляется сам.
