import "./homeInfoMedia.scss";
import { Typography, Box } from "@mui/material";
import type { Media } from "../../../types/media";
import { MediaRate } from "../mediaRate/mediaRate";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface HomeInfoMediaProps {
  media: Media;
  nota: number;
}

export const HomeInfoMedia = ({ media, nota }: HomeInfoMediaProps) => {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".title-media",
        { clipPath: "inset(0 0 100% 0)", y: 28 },
        {
          clipPath: "inset(0 0 0% 0)",
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "clipPath,transform",
        },
      );
      gsap.from([".about-media", ".sinopse"], {
        opacity: 0,
        y: 14,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.15,
        clearProps: "opacity,transform",
      });
    },
    { scope: root, dependencies: [media.name] },
  );

  return (
    <Box component="div" className="info-media-root" ref={root}>
      <Box component="div" className="info-media__content">
        <Typography variant="h2" className="title-media">
          {media.name}
        </Typography>

        <Box component="div" className="about-media">
          <MediaRate rate={nota} />

          <Typography variant="body1" className="media__p">
            {" "}
            {media.releaseYear}{" "}
          </Typography>
          {media.type == "movies" ? (
            <Typography variant="body1" className="media__p">
              {media.minuteDuration} min
            </Typography>
          ) : (
            <Typography variant="body1" className="media__p">
              {media.qtdSeasons} temp
            </Typography>
          )}

          {media.type == "movies" ? (
            <Typography variant="body1" className="media__p">
              {media.director}
            </Typography>
          ) : (
            <Typography variant="body1" className="media__p">
              {media.qtdEpisodes} eps
            </Typography>
          )}
        </Box>

        <Box component="div" className="sinopse">
          {media.sinopse}
        </Box>
      </Box>
    </Box>
  );
};
