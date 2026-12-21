import "./savedList.scss";
import { Box, Typography } from "@mui/material";
import type { Media } from "../../types/media";
import { MediaResult } from "../UI/mediaResult/mediaResult";
import BookmarkBorderOutlinedIcon from "@mui/icons-material/BookmarkBorderOutlined";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface SavedListProps {
  savedMedias: Media[];
}

export const SavedList = ({ savedMedias }: SavedListProps) => {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".saved-list__medias > *");
      if (!items.length) return;

      gsap.set(items, { opacity: 0, y: 16 });

      ScrollTrigger.batch(items, {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power3.out",
            stagger: 0.08,
            clearProps: "opacity,transform",
          }),
      });
    },
    { scope: root },
  );

  return (
    <Box component={"div"} className="saved-list-root" ref={root}>
      <Typography variant="h3" className="saved-list__title">
        <BookmarkBorderOutlinedIcon className="saved-list__icon" />
        Minha Lista
      </Typography>

      <Box component={"div"} className="saved-list__medias">
        {savedMedias.map((m) => {
          return <MediaResult media={m} />;
        })}
      </Box>
    </Box>
  );
};
