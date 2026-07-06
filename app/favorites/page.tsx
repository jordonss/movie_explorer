'use client';

import MovieGrid from '@/components/movies/MovieGrid';
import { useFavorites } from '@/hooks/useFavorites';

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">My Favorite Movies</h1>
      <MovieGrid movies={favorites} />
    </div>
  );
}