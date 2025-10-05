const API_URL = "http://www.omdbapi.com/";

export interface Film {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

export interface FilmSearchResult {
  Search: Film[];
  totalResults: string;
  Response: string;
  Error?: string;
}

export async function fetchFilms(searchTerm: string): Promise<FilmSearchResult> {
  const res = await fetch(
    `${API_URL}?s=${searchTerm}&apikey=${"2efa7949"}`
  );
  
  if (!res.ok) {
    throw new Error('Failed to fetch films');
  }
  
  return await res.json();
}