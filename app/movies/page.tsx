"use client";

import MovieFilters from "@/components/movies/MovieFilters";
import MovieGrid from "@/components/movies/MovieGrid";
import SearchBar from "@/components/ui/SearchBar";
import ErrorMessage from "@/components/ui/ErrorMessage";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { useMovies } from "@/hooks/useMovies";
import { SORT_OPTIONS } from "@/lib/constants";
import { useState } from "react";

export default function MoviesPage() {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [selectedSort, setSelectedSort] = useState<string>(SORT_OPTIONS[0].value);

  const { data, isLoading, isError } = useMovies({
    query: searchTerm,
    genreId: selectedGenre ?? undefined,
    sortBy: selectedSort,
    page,
  });

  const handlePrevPage = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  const handleNextPage = () => {
    if (data?.total_pages && page < data.total_pages) setPage((prev) => prev + 1);
  };

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorMessage message="Не удалось загрузить фильмы" />;

  return (
    <div className="container mx-auto px-4 py-6">
      <SearchBar onSearch={setSearchTerm} placeholder="Поиск фильмов..." />
      <MovieFilters
        selectedGenre={selectedGenre}
        onGenreChange={setSelectedGenre}
        selectedSort={selectedSort}
        onSortChange={setSelectedSort}
      />
      <MovieGrid movies={data?.results || []} />

      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          onClick={handlePrevPage}
          disabled={page === 1}
          className="px-5 py-2 bg-zinc-800 text-zinc-300 rounded-lg hover:bg-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          ← Назад
        </button>
        <span className="text-zinc-400 text-sm">
          {page} / {data?.total_pages ?? '—'}
        </span>
        <button
          onClick={handleNextPage}
          disabled={!data?.total_pages || page === data.total_pages}
          className="px-5 py-2 bg-zinc-800 text-zinc-300 rounded-lg hover:bg-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Вперёд →
        </button>
      </div>
    </div>
  );
}