'use client';

import { useGenres } from '@/hooks/useGenres';
import { SORT_OPTIONS } from '@/lib/constants';

interface MovieFiltersProps {
  selectedGenre: number | null;
  selectedSort: string;
  onGenreChange: (id: number | null) => void;
  onSortChange: (sort: string) => void;
}

export default function MovieFilters({ selectedGenre, selectedSort, onGenreChange, onSortChange }: MovieFiltersProps) {
  const { data, isLoading } = useGenres();

  const genreChangeHandler = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    onGenreChange(value === '' ? null : parseInt(value));
  };

  return (
    <div className="flex gap-3 flex-wrap *:mb-3 *:mt-3">
      <select
        onChange={genreChangeHandler}
        value={selectedGenre ?? ''}
        disabled={isLoading}
        className="bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-700 focus:outline-none focus:border-red-500 disabled:opacity-50 cursor-pointer"
      >
        <option value="">Все жанры</option>
        {data?.genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>

      <select
        onChange={(e) => onSortChange(e.target.value)}
        value={selectedSort}
        className="bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-700 focus:outline-none focus:border-red-500 cursor-pointer"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}