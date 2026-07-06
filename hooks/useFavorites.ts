import { Movie } from "@/types/tmdb";
import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "movie-explorer-favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<Movie[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = useCallback((movie: Movie) => {
    setFavorites((prev) => [...prev, movie]);
  }, []);

  const removeFavorite = useCallback((id: number) => {
    setFavorites((prev) => prev.filter((movie) => movie.id !== id));
  }, []);

  const isFavorite = useCallback((id: number) => {
    return favorites.some((movie) => movie.id === id);
  }, [favorites]);  

  return { favorites, addFavorite, removeFavorite, isFavorite };
}
