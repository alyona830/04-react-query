import type { Movie } from "../../types/movie";
import css from "./MovieGrid.module.css";

interface MovieGridProps {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
}

export default function MovieGrid({ movies, onSelect }: MovieGridProps) {
  const handleSelect = (movie: Movie): void => {
    onSelect(movie);
  };

  return (
    <ul className={css.grid}>
      {movies.map((movie: Movie) => (
        <li
          key={movie.id}
          className={css.item}
          onClick={(): void => handleSelect(movie)}
        >
          {movie.poster_path ? (
            <img
              className={css.image}
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
            />
          ) : (
            <div className={css.noPoster}>No poster</div>
          )}
          <p className={css.title}>{movie.title}</p>
        </li>
      ))}
    </ul>
  );
}
