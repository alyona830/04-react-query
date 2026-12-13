# Movie Search

Застосунок пошуку фільмів на React + TypeScript + Vite, з пагінацією
(React Paginate) та керуванням станом запитів через TanStack Query.
Дані отримуються з TMDB API за допомогою axios.

## Налаштування

1. Отримайте Read Access Token на сайті TMDB (Settings → API).
2. Створіть файл `.env` у корені проєкту на основі `.env.example`:

   ```
   VITE_TMDB_TOKEN=your_tmdb_read_access_token_here
   ```

   Для production-хостингу (наприклад, Vercel) додайте цю ж змінну
   середовища `VITE_TMDB_TOKEN` у налаштуваннях проєкту на хостингу.

## Запуск

```bash
npm install
npm run dev
```

## Збірка

```bash
npm run build
```

## Структура

- `src/main.tsx` — налаштування `QueryClientProvider`
- `src/components/App/App.tsx` — хук `useQuery`, стан пошуку/сторінки/модалки,
  пагінація
- `src/services/movieService.ts` — HTTP-запит до TMDB через axios
- `src/types/movie.ts` — спільні типи (`Movie`, `FetchMoviesResponse`)
- `src/components/SearchBar`, `src/components/MovieGrid`,
  `src/components/MovieModal`, `src/components/Loader`,
  `src/components/ErrorMessage` — компоненти з CSS-модулями
