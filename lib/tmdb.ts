import { GenresResponse, MovieDetails, MoviesResponse } from '@/types/tmdb';
import { TMDB_BASE_URL } from './constants';

const TOKEN = process.env.NEXT_PUBLIC_TMDB_TOKEN;
console.log('TOKEN:', TOKEN);

const headers = {
  Authorization: `Bearer ${TOKEN}`,
  'Content-Type': 'application/json',
};

// базовая функция — все запросы идут через неё
async function tmdbFetch<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);

  // язык по умолчанию — русский
  url.searchParams.set('language', 'ru-RU');

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });
  }

  const res = await fetch(url.toString(), { headers });

  if (!res.ok) {
    throw new Error(`TMDB API error: ${res.status}`);
  }

  return res.json();
}

export async function fetchMovies(params?: Record<string, string>): Promise<MoviesResponse> {
  return tmdbFetch<MoviesResponse>('/discover/movie', params);
}

export async function searchMovies(query: string, params?: Record<string, string>): Promise<MoviesResponse> {
  return tmdbFetch<MoviesResponse>('/search/movie', { query, ...params });
}

export async function fetchMovieById(id: number): Promise<MovieDetails> {
  return tmdbFetch<MovieDetails>(`/movie/${id}`);
}

export async function fetchGenres(): Promise<GenresResponse> {
  return tmdbFetch<GenresResponse>('/genre/movie/list');
}