import { useParams, useLocation } from "react-router-dom";
import { useEffect } from "react";
import type { Media } from "../../types/media";
import "./mediaPage.scss";
import { Box } from "@mui/material";
import { Header } from "../../components/header/header";
import { HomeMediaPage } from "../../components/homeMediaPage/homeMediaPage";
import { ReviewsMediaPage } from "../../components/reviewsMediaPage/reviewsMediaPage";
import { TechnicalSheet } from "../../components/UI/technicalSheet/technicalSheet";
import { MediaProducer } from "../../components/UI/mediaProducer/mediaProducer";

import { useSelector } from "react-redux";
import type { RootState } from "../../redux/root-reducer";


export const MediaPage = () => {
  const { name } = useParams();
  const location = useLocation();
  const media = (location.state as { media?: Media } | null)?.media;

  useEffect(() => {
    if (media) return;
  }, [media, name]);

  if (!media) return null;

  const openReview = useSelector(
    (state: RootState) => state.modalReducer.modalReview.openReview,
  );
  const openSearch = useSelector(
    (state: RootState) => state.modalReducer.modalSearch.openSearch,
  );
  const openLogSearch = useSelector(
    (state: RootState) => state.modalReducer.modalLogSearch.openLogSearch,
  );

  useEffect(() => {
    if (openReview || openLogSearch || openSearch) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [openReview, openLogSearch, openSearch]);

  return (
    <Box component={"div"} className="media-root">
      <Header />
      <HomeMediaPage
        media={media}
        isEditing={false} //mudar depois, se o filme ja tiver uma resenha do mesmo usuario
      />
      <Box component={"div"} className="media__stash">
        <ReviewsMediaPage mediaId={media.id} />
        <Box component={"div"} className="stash__techinical">
          <TechnicalSheet media={media} />
          <MediaProducer media={media} />
        </Box>
      </Box>
    </Box>
  );
};
