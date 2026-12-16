import type { Review } from "../types/review";
import {
  interestelar,
  cidadeDeDeus,
  parasita,
  aOrigem,
  chihiro,
  titanic,
  breakingBad,
  dark,
  theBear,
} from "./media";

export const mockReviews: Review[] = [
  {
    id: 1,
    text: "Um dos melhores filmes de ficção científica que já vi. A trilha sonora é incrível.",
    username: "Sherlock",
    date: "2026-10-12",
    rate: 5,
    media: interestelar,
  },
  {
    id: 2,
    text: "Retrato intenso e inesquecível da realidade brasileira. Montagem impecável.",
    username: "Watson",
    date: "2026-10-15",
    rate: 4.5,
    media: cidadeDeDeus,
  },
  {
    id: 3,
    text: "Crítica social afiada e reviravoltas surpreendentes. Merece todos os prêmios.",
    username: "Irene",
    date: "2026-10-18",
    rate: 5,
    media: parasita,
  },
  {
    id: 4,
    text: "Complexo e exige atenção, mas vale muito a pena. Ótimo para rever.",
    username: "Sherlock",
    date: "2026-10-21",
    rate: 4,
    media: aOrigem,
  },
  {
    id: 5,
    text: "Animação linda, cheia de imaginação. Boa para ver em família.",
    username: "Mycroft",
    date: "2026-10-25",
    rate: 4.5,
    media: chihiro,
  },
  {
    id: 6,
    text: "Romance bonito e produção grandiosa, mas bem longo.",
    username: "Lestrade",
    date: "2026-10-28",
    rate: 3.5,
    media: titanic,
  },
  {
    id: 7,
    text: "Começa devagar, mas a partir do quarto episódio não consegui parar.",
    username: "Watson",
    date: "2026-11-02",
    rate: 5,
    media: breakingBad,
  },
  {
    id: 8,
    text: "Estrutura temporal brilhante. Precisei de um diagrama para acompanhar.",
    username: "Irene",
    date: "2026-11-05",
    rate: 4.5,
    media: dark,
  },
  {
    id: 9,
    text: "Tenso do primeiro ao último minuto. Elenco excelente.",
    username: "Sherlock",
    date: "2026-11-09",
    rate: 4.5,
    media: theBear,
  },
];

// Resenhas de um usuário específico
export const reviewsBy = (username: string): Review[] =>
  mockReviews.filter((r) => r.username === username);

// Resenhas de uma mídia específica
export const reviewsOf = (mediaId: number): Review[] =>
  mockReviews.filter((r) => r.media.id === mediaId);