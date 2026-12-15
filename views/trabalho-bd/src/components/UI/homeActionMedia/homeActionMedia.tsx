import "./homeActionMedia.scss";
import { Box } from "@mui/material";
import { ActionButton } from "../actionButton/actionButton";
import RateReviewOutlinedIcon from "@mui/icons-material/RateReviewOutlined";
import BookmarkBorderOutlinedIcon from "@mui/icons-material/BookmarkBorderOutlined";

import * as modalActions from "../../../redux/modal/actions";
import { useDispatch } from "react-redux";

interface HomeActionMediaProps {
  id: number;
  saved: boolean;
  setMediaSaved: (id: number) => void;
}

export const HomeActionMedia = ({ id, saved, setMediaSaved }: HomeActionMediaProps) => {

  const dispatch = useDispatch();

  const handleClickReview = () => {
    dispatch(modalActions.openModalReview());
  }


  return (
    <Box component="div" className="action-media-root">
      <ActionButton icon={<RateReviewOutlinedIcon />} className="rate-button" onClick={ () => handleClickReview()}>
        Deixar Resenha
      </ActionButton>
      <ActionButton
        icon={<BookmarkBorderOutlinedIcon />}
        className={`save-button ${saved ? "saved" : ""}`}
        onClick={() => {
          setMediaSaved(id)
        }}
      >
        {saved ? "Na Minha Lista" : "Minha Lista"}
      </ActionButton>
    </Box>
  );
};
