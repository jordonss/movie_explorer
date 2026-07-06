import {fetchMovieById} from "@/lib/tmdb";
import {useQuery} from "@tanstack/react-query";

export function useMovie(id: number) {
  return useQuery({
    queryKey: ['movie', id],
    queryFn: () => fetchMovieById(id),
    enabled: !!id, // запрос выполняется только если id есть
  })
}