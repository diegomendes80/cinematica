import db from "../db.js";
import { fetchMedia } from "./tmdb.js";

//adiciona ou atualiza media no banco
//recebe tipo e id da midia e retorna objeto com titulo, ano lançamento, poster, banner e popularidade
//fetchMedia faz a requisiçao ao tmdbAPI
export async function cacheMedia(type, tmdb_id) {
  const media = await fetchMedia(type, tmdb_id);

  await db.upsertMedia(
    type,
    tmdb_id,
    media.title,
    media.release_year,
    media.poster_path,
    media.backdrop_path,
    media.popularity,
  );

  for(const genre_id of media.genres){
    await db.linkMediaGenre(type, tmdb_id, genre_id);
  }
}
