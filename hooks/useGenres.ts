import {fetchGenres} from "@/lib/tmdb";
import {useQuery} from "@tanstack/react-query";

export function useGenres() {
  return useQuery({
    queryKey: ['genres'],
    queryFn: fetchGenres,
    staleTime: Infinity,
  })
}