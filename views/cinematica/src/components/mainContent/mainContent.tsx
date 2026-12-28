import "./mainContent.scss";
import { Box } from "@mui/material";
import { useEffect, useState } from "react";

import { RatedSection } from "../ratedSection/ratedSection";
import { RecomendedSection } from "../recomendedSection/recomendedSection";

import type { Media } from "../../types/media";
import {
  getPopularMovies,
  getRatedMediaByGenre,
  getPopularTvShows,
} from "../../services/media";

interface MainContentProps {
  mediaTypeExibition: string;
}

export const MainContent = ({ mediaTypeExibition }: MainContentProps) => {
  const [medias, setMedias] = useState<Media[]>([]);
  const [recomendedMedias, setRecomendedMedias] = useState<Media[]>([]);

  useEffect(() => {
    const fetch =
      mediaTypeExibition === "series" ? getPopularTvShows : getPopularMovies;
    fetch().then(setMedias);


  const genres =
    mediaTypeExibition === "series"
      ? ["Ação e Aventura", "Ficção Científica e Fantasia"]
      : ["Ação", "Aventura"];

    getRatedMediaByGenre(genres, mediaTypeExibition).then(setRecomendedMedias);
  }, [mediaTypeExibition]);



  return (
    <Box component="div" className="main-content-root">
      <RatedSection medias={medias} />
      <RecomendedSection medias={recomendedMedias} />
    </Box>
  );
};
