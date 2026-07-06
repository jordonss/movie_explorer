import {fetchMovies, searchMovies} from "@/lib/tmdb";
import {useQuery} from "@tanstack/react-query";

interface UseMoviesOptions {
  query?: string;
  genreId?: number;
  sortBy?: string;
  page?: number;
}

export function useMovies({ query, genreId, sortBy = 'popularity.desc', page = 1 }: UseMoviesOptions = {}) {
  return useQuery({
    queryKey: ['movies', {query, genreId, sortBy, page}],
    queryFn: () => {
      if (query) {
        return searchMovies(query, {page: String(page)});
      }
      return fetchMovies({
        sort_by: sortBy,
        ...(genreId && {with_genres: String(genreId)}),
        page: String(page),
      });
    },
  });
}

