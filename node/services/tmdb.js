import "dotenv/config";
const API_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p";
const API_KEY = process.env.VITE_TMDB_API_KEY;
const LANGUAGE = "language=pt-BR";

export async function fetchMedia(type, tmdb_id) {
  const res = await fetch(
    `${API_URL}/${type}/${tmdb_id}?api_key=${API_KEY}&language=${LANGUAGE}`,
  );

  if (!res.ok) {
    const err = new Error("Mídia não encontrada no TMDB");
    err.status = res.status == 404 ? 404 : 502;
    throw err;
  }

  const data = await res.json();
  const date = data.release_date || data.first_air_date;

  return {
    title: data.title || data.name,
    release_year: date ? Number(date.slice(0, 4)) : null,
    poster_path: data.poster_path,
    backdrop_path: data.backdrop_path,
    popularity: data.popularity,
    genres: data.genres.map((genre) => genre.id),
  };
}
