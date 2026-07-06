"use client";

import { useFavorites } from "@/hooks/useFavorites";
import { Movie } from "@/types/tmdb";
import Image from "next/image";
import Link from "next/link";
import { memo } from "react";

interface MovieCardProps {
  movie: Movie;
}

function MovieCard({ movie }: MovieCardProps) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorite = isFavorite(movie.id);

  const posterUrl = movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : null;

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    favorite ? removeFavorite(movie.id) : addFavorite(movie);
  };

  return (
    <Link href={`/movies/${movie.id}`}>
      <div className="relative group bg-zinc-900 rounded-lg overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-200">
        <div className="relative aspect-[2/3] bg-zinc-800">
          {posterUrl ? (
            <Image src={posterUrl} alt={movie.title} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
          ) : (
            <div className="flex items-center justify-center h-full text-zinc-500 text-sm">Нет постера</div>
          )}
        </div>

        <button
          onClick={handleFavoriteClick}
          className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          {favorite ? "❤️" : "🤍"}
        </button>

        <div className="p-3">
          <h3 className="text-white text-sm font-medium truncate">{movie.title}</h3>
          <div className="flex justify-between items-center mt-1">
            <span className="text-zinc-400 text-xs">{movie.release_date?.slice(0, 4) ?? "—"}</span>
            <span className="text-yellow-400 text-xs">★ {movie.vote_average.toFixed(1)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default memo(MovieCard);
