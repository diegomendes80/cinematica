import type { Media, Movie, Serie } from "../types/media";

const img = (seed: string) => ({
  srcBanner: `https://picsum.photos/seed/${seed}/1920/1080`,
  srcBannerMobile: `https://picsum.photos/seed/${seed}/500/750`,
});

// ---------- Filmes ----------

export const interestelar: Movie = {
  id: 157336,
  name: "Interestelar",
  type: "movies",
  sinopse:
    "Um grupo de astronautas viaja por um buraco de minhoca em busca de um novo lar para a humanidade, enquanto a Terra enfrenta o colapso.",
  genders: ["Ficção Científica", "Drama", "Aventura"],
  ...img("interestelar"),
  director: "Christopher Nolan",
  releaseYear: 2014,
  minuteDuration: 169,
  producer: { name: "Paramount Pictures", country: "US" },
  rating: 8.6,
  saved: true,
};

export const cidadeDeDeus: Movie = {
  id: 598,
  name: "Cidade de Deus",
  type: "movies",
  sinopse:
    "Dois jovens crescem em uma comunidade do Rio de Janeiro e seguem caminhos opostos em meio ao tráfico de drogas.",
  genders: ["Crime", "Drama"],
  ...img("cidadededeus"),
  director: "Fernando Meirelles",
  releaseYear: 2002,
  minuteDuration: 130,
  producer: { name: "O2 Filmes", country: "BR" },
  rating: 8.4,
  saved: false,
};

export const parasita: Movie = {
  id: 496243,
  name: "Parasita",
  type: "movies",
  sinopse:
    "Uma família pobre se infiltra aos poucos na casa de uma família rica, com consequências inesperadas.",
  genders: ["Suspense", "Drama", "Comédia"],
  ...img("parasita"),
  director: "Bong Joon-ho",
  releaseYear: 2019,
  minuteDuration: 132,
  producer: { name: "CJ Entertainment", country: "KR" },
  rating: 8.5,
  saved: true,
};

export const aOrigem: Movie = {
  id: 27205,
  name: "A Origem",
  type: "movies",
  sinopse:
    "Um ladrão especializado em invadir sonhos recebe a missão de implantar uma ideia na mente de um herdeiro.",
  genders: ["Ficção Científica", "Ação", "Suspense"],
  ...img("aorigem"),
  director: "Christopher Nolan",
  releaseYear: 2010,
  minuteDuration: 148,
  producer: { name: "Warner Bros.", country: "US" },
  rating: 8.4,
  saved: false,
};

export const chihiro: Movie = {
  id: 129,
  name: "A Viagem de Chihiro",
  type: "movies",
  sinopse:
    "Uma menina de dez anos fica presa em um mundo de espíritos e precisa trabalhar numa casa de banho para salvar os pais.",
  genders: ["Animação", "Fantasia", "Aventura"],
  ...img("chihiro"),
  director: "Hayao Miyazaki",
  releaseYear: 2001,
  minuteDuration: 125,
  producer: { name: "Studio Ghibli", country: "JP" },
  rating: 8.5,
  saved: false,
};

export const titanic: Movie = {
  id: 597,
  name: "Titanic",
  type: "movies",
  sinopse:
    "Jack e Rose vivem um romance a bordo do transatlântico em sua viagem inaugural, em 1912.",
  genders: ["Romance", "Drama"],
  ...img("titanic"),
  director: "James Cameron",
  releaseYear: 1997,
  minuteDuration: 194,
  producer: { name: "20th Century Fox", country: "US" },
  rating: 7.9,
  saved: false,
};

// ---------- Séries ----------

export const breakingBad: Serie = {
  id: 1396,
  name: "Breaking Bad",
  type: "series",
  sinopse:
    "Um professor de química diagnosticado com câncer passa a fabricar metanfetamina para garantir o futuro da família.",
  genders: ["Crime", "Drama", "Suspense"],
  ...img("breakingbad"),
  director: "Vince Gilligan",
  releaseYear: 2008,
  qtdEpisodes: 62,
  qtdSeasons: 5,
  producer: { name: "Sony Pictures Television", country: "US" },
  rating: 8.9,
  saved: true,
};

export const dark: Serie = {
  id: 70523,
  name: "Dark",
  type: "series",
  sinopse:
    "O desaparecimento de crianças em uma cidade alemã revela segredos de quatro famílias e uma conspiração entre gerações.",
  genders: ["Ficção Científica", "Mistério", "Suspense"],
  ...img("dark"),
  director: "Baran bo Odar",
  releaseYear: 2017,
  qtdEpisodes: 26,
  qtdSeasons: 3,
  producer: { name: "Wiedemann & Berg", country: "DE" },
  rating: 8.4,
  saved: false,
};

export const theBear: Serie = {
  id: 136315,
  name: "O Urso",
  type: "series",
  sinopse:
    "Um jovem chef de alta gastronomia volta para Chicago para cuidar do restaurante da família, em plena crise.",
  genders: ["Drama", "Comédia"],
  ...img("theurso"),
  director: "Christopher Storer",
  releaseYear: 2022,
  qtdEpisodes: 28,
  qtdSeasons: 3,
  producer: { name: "FX Productions", country: "US" },
  rating: 8.3,
  saved: true,
};

export const strangerThings: Serie = {
  id: 66732,
  name: "Stranger Things",
  type: "series",
  sinopse:
    "Em uma cidadezinha dos anos 80, o desaparecimento de um garoto revela experimentos secretos e forças sobrenaturais.",
  genders: ["Ficção Científica", "Mistério", "Fantasia"],
  ...img("strangerthings"),
  director: "Irmãos Duffer",
  releaseYear: 2016,
  qtdEpisodes: 34,
  qtdSeasons: 4,
  producer: { name: "21 Laps Entertainment", country: "US" },
  rating: 8.6,
  saved: false,
};

// ---------- Listas ----------

export const mockMovies: Movie[] = [
  interestelar,
  cidadeDeDeus,
  parasita,
  aOrigem,
  chihiro,
  titanic,
];

export const mockSeries: Serie[] = [breakingBad, dark, theBear, strangerThings];

export const mockMedias: Media[] = [...mockMovies, ...mockSeries];