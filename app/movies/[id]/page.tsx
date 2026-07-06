'use client';

import NoteForm from '@/components/movies/NoteForm';
import ErrorMessage from '@/components/ui/ErrorMessage';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { useFavorites } from '@/hooks/useFavorites';
import { useMovie } from '@/hooks/useMovie';
import Image from 'next/image';
import { useParams } from 'next/navigation';

export default function MovieDetailPage() {
  const { id } = useParams();
  const { data: movie, isLoading, isError } = useMovie(Number(id));
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  const favorite = isFavorite(movie?.id ?? 0);

  const handleFavoriteClick = () => {
    if (!movie) return;
    if (favorite) {
      removeFavorite(movie.id);
    } else {
      addFavorite(movie);
    }
  };

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorMessage />;
  if (!movie) return null;

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Backdrop */}
      {movie.backdrop_path && (
        <div className="relative h-72 w-full">
          <Image
            src={`https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`}
            alt={movie.title}
            fill
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-linear-to-t from-zinc-950 to-transparent" />
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 py-8 flex gap-8">
        {/* Постер */}
        <div className="shrink-0 w-48 h-72 relative rounded-lg overflow-hidden bg-zinc-800">
          {posterUrl ? (
            <Image src={posterUrl} alt={movie.title} fill className="object-cover" />
          ) : (
            <div className="flex items-center justify-center h-full text-zinc-500 text-sm">
              Нет постера
            </div>
          )}
        </div>

        {/* Инфо */}
        <div className="flex flex-col gap-4">
          <div>
            <h1 className="text-3xl font-bold">{movie.title}</h1>
            {movie.tagline && (
              <p className="text-zinc-400 italic mt-1">{movie.tagline}</p>
            )}
          </div>

          <div className="flex gap-4 text-sm text-zinc-400">
            <span>📅 {movie.release_date?.slice(0, 4)}</span>
            <span>⭐ {movie.vote_average.toFixed(1)}</span>
            {movie.runtime && <span>🕐 {movie.runtime} мин</span>}
          </div>

          <div className="flex gap-2 flex-wrap">
            {movie.genres.map((genre) => (
              <span
                key={genre.id}
                className="px-3 py-1 bg-zinc-800 rounded-full text-xs text-zinc-300"
              >
                {genre.name}
              </span>
            ))}
          </div>

          <p className="text-zinc-300 leading-relaxed">{movie.overview}</p>

          <button
            onClick={handleFavoriteClick}
            className={`self-start px-6 py-2 rounded-lg font-medium transition-colors ${
              favorite
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-zinc-800 hover:bg-zinc-700 text-white'
            }`}
          >
            {favorite ? '❤️ В избранном' : '🤍 Добавить в избранное'}
          </button>
          <NoteForm movieId={movie.id} />
        </div>
      </div>
    </div>
  );
}