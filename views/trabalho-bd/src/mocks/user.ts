import type { User } from "../types/user";
import { interestelar, parasita, breakingBad, theBear } from "./media";
import { reviewsBy } from "./review";

export const defaultUser: User = {
  name: "Sherlock Holmes",
  usercode: "SH001",
  email: "sherlock@email.com",
  bioPhrase:
    "Elementar, meu caro. Cinéfilo de plantão, viciado em séries de crime e em tudo que Villeneuve dirige.",
  registerDate: new Date("2024-03-18"),
  birthdate: new Date("1990-01-06"),
  savedMedias: [interestelar, parasita, breakingBad, theBear],
  reviews: reviewsBy("Sherlock"),
};

export const mockUsers: User[] = [
  defaultUser,
  {
    name: "John Watson",
    usercode: "JW002",
    email: "watson@email.com",
    bioPhrase: "Médico, blogueiro e fã de dramas policiais.",
    registerDate: new Date("2024-05-02"),
    birthdate: new Date("1988-07-07"),
    savedMedias: [breakingBad],
    reviews: reviewsBy("Watson"),
  },
  {
    name: "Irene Adler",
    usercode: "IA003",
    email: "irene@email.com",
    bioPhrase: "Cinema autoral e thrillers psicológicos.",
    registerDate: new Date("2024-08-19"),
    birthdate: new Date("1992-02-14"),
    savedMedias: [parasita],
    reviews: reviewsBy("Irene"),
  },
];