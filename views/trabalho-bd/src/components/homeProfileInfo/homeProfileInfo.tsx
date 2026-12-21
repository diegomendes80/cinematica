import "./homeProfileInfo.scss";
import { Box, Typography } from "@mui/material";
import { HomeProfileAvatar } from "../UI/homeProfileAvatar/homeProfileAvatar";
import type { User } from "../../types/user";
import StarBorderOutlinedIcon from "@mui/icons-material/StarBorderOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import BookmarkBorderOutlinedIcon from "@mui/icons-material/BookmarkBorderOutlined";
import MovieOutlinedIcon from "@mui/icons-material/MovieOutlined";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface HomeProfileInfoProps {
  user: User;
}

export const HomeProfileInfo = ({ user }: HomeProfileInfoProps) => {
  const root = useRef<HTMLDivElement>(null);

  const averageRate = user.reviews.length
    ? Number(
        (
          user.reviews.reduce((a, r) => a + r.rate, 0) / user.reviews.length
        ).toFixed(1),
      )
    : 0;

  const totalMovies = user.reviews.filter(
    (r) => r.media.type === "movies",
  ).length;

  const totalSeries = user.reviews.filter(
    (r) => r.media.type === "series",
  ).length;

  useGSAP(
    () => {
      const targets: [string, number][] = [
        [".reviews", user.reviews.length],
        [".average", averageRate],
        [".movies", totalMovies],
        [".series", totalSeries],
      ];

      targets.forEach(([card, target]) => {
        const node = root.current?.querySelector(
          `${card} .card__value`,
        )?.firstChild;
        if (!node) return;

        const decimals = Number.isInteger(target) ? 0 : 1;
        const counter = { v: 0 };
        node.nodeValue = (0).toFixed(decimals);

        gsap.to(counter, {
          v: target,
          duration: 1,
          ease: "power2.out",
          onUpdate: () => {
            node.nodeValue = counter.v.toFixed(decimals);
          },
          onComplete: () => {
            node.nodeValue = String(target);
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <Box component="div" className="home-profile-info-root" ref={root}>
      <Box component={"div"} className="home-profile-info__presentation">
        <HomeProfileAvatar username={user.name} />

        <Box component={"div"} className="presentation__bio">
          <Typography variant="h3" className="bio__name">
            {user.name}
          </Typography>
          <Typography
            variant="body1"
            className="bio__usercode"
          >{`@${user.usercode}`}</Typography>
          <Typography variant="body1" className="bio__phrase">
            {user.bioPhrase}
          </Typography>
          <Typography
            variant="body1"
            className="bio__since"
          >{`Ativo desde ${user.registerDate.getFullYear()}`}</Typography>
        </Box>
      </Box>

      <Box component="div" className="home-profile-info__cards">
        <Box component={"div"} className="cards__card reviews">
          <StarBorderOutlinedIcon className="card__icon" />
          <Typography variant="body1" className="card__value">
            {user.reviews.length.toString()}
          </Typography>
          <Typography variant="body1" className="card__text">
            Resenhas
          </Typography>
        </Box>

        <Box component={"div"} className="cards__card saveds">
          <BookmarkBorderOutlinedIcon className="card__icon" />
          <Typography variant="body1" className="card__value">
            {user.savedMedias.length.toString()}
          </Typography>
          <Typography variant="body1" className="card__text">
            Salvos
          </Typography>
        </Box>

        <Box component={"div"} className="cards__card average">
          <WorkspacePremiumOutlinedIcon className="card__icon" />
          <Typography variant="body1" className="card__value">
            {averageRate.toString()}
          </Typography>
          <Typography variant="body1" className="card__text">
            Nota Média
          </Typography>
        </Box>

        <Box component={"div"} className="cards__card movies">
          <MovieOutlinedIcon className="card__icon" />
          <Typography variant="body1" className="card__value">
            {totalMovies.toString()}
          </Typography>
          <Typography variant="body1" className="card__text">
            Filmes
          </Typography>
        </Box>

        <Box component={"div"} className="cards__card series">
          <MovieOutlinedIcon className="card__icon" />
          <Typography variant="body1" className="card__value">
            {totalSeries.toString()}
          </Typography>
          <Typography variant="body1" className="card__text">
            Séries
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
