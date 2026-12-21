import "./modalReview.scss";
import { Box, Typography, TextField } from "@mui/material";
import type { Media } from "../../types/media";
import CloseIcon from "@mui/icons-material/Close";
import { CardMedia } from "../UI/cardMedia/cardMedia";
import Rating from "@mui/material/Rating";
import { useState, useEffect, useRef } from "react";
import { ActionButton } from "../UI/actionButton/actionButton";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import * as modalActions from "../../redux/modal/actions";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../redux/root-reducer";

interface ModalReviewProps {
  media: Media;
  isEditing: Boolean;
}

export const ModalReview = ({ media, isEditing }: ModalReviewProps) => {
  const [rating, setRating] = useState<number | null>(0.0);
  const [review, setReview] = useState("");

  const dispatch = useDispatch();
  const openReview = useSelector(
    (state: RootState) => state.modalReducer.modalReview.openReview,
  );
  const root = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);

  const handleCloseReview = () => {
    dispatch(modalActions.closeModalReview());
  };

  useEffect(() => {
    if (!openReview) {
      setReview("");
      setRating(0);
    }
  }, [openReview]);

  useGSAP(
    () => {
      const overlay = root.current;
      const panel = overlay?.querySelector(".modal-review__result");
      if (!overlay || !panel) return;

      gsap.killTweensOf([overlay, panel]);

      if (openReview) {
        gsap.set(overlay, { display: "flex" });
        gsap.fromTo(
          overlay,
          { opacity: 0 },
          { opacity: 1, duration: 0.25, ease: "power2.out" },
        );
        gsap.fromTo(
          panel,
          { opacity: 0, scale: 0.96, y: 8 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: "power3.out",
            clearProps: "transform",
          },
        );
      } else if (mounted.current) {
        gsap.to(overlay, {
          opacity: 0,
          duration: 0.15,
          ease: "power1.in",
          onComplete: () => {
            gsap.set(overlay, { display: "none" });
          },
        });
        gsap.to(panel, {
          opacity: 0,
          scale: 0.98,
          duration: 0.15,
          ease: "power1.in",
        });
      }

      mounted.current = true;
    },
    { scope: root, dependencies: [openReview] },
  );

  return (
    <Box component="div" className={"modal-review-root"} ref={root}>
      <Box component={"div"} className="modal-review__result">
        <Box component={"div"} className="modal-review__header">
          <Typography variant="h3" className="header__title">
            {isEditing ? "Editar resenha" : "Nova resenha"}
          </Typography>

          <Box component="div" className="header__close">
            <CloseIcon
              className="close-icon"
              fontSize="small"
              onClick={() => {
                handleCloseReview();
              }}
            />
          </Box>
        </Box>

        <Box component={"div"} className="modal-review__media">
          <CardMedia
            media={media}
            onMouseEnter={() => {}}
            onMouseLeave={() => {}}
            onClick={() => () => {}}
            onBlur={() => () => {}}
          />
          <Box component={"div"} className="media-info">
            <Typography variant="body1" className="media-info__title">
              {media.name}
            </Typography>
            <Typography
              variant="body1"
              className="media-info__details"
            >{`${media.releaseYear} - ${media.genders.map((g) => g)}`}</Typography>
          </Box>
        </Box>

        <Box component={"div"} className="modal-review__rate">
          <Typography variant="body1" className="rate__title">
            Sua nota
          </Typography>
          <Rating
            className="rate__stars"
            name="media-rating"
            value={rating}
            precision={0.5}
            onChange={(_, newValue: number | null) => {
              setRating(newValue);
            }}
          />
        </Box>

        <Box component={"div"} className="modal-review__review">
          <Typography variant="body1" className="review__title">
            Resenha
          </Typography>

          <TextField
            value={review}
            onChange={(e) => setReview(e.target.value)}
            className="review__textfield"
            multiline
            minRows={3}
            maxRows={5}
            fullWidth
            placeholder="O que você achou?"
            required
          />
        </Box>

        <ActionButton
          icon={<SendOutlinedIcon />}
          className="modal-review__send-button"
        >
          Enviar
        </ActionButton>
      </Box>
    </Box>
  );
};
