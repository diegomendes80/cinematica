import "./userReviews.scss";
import { Box, Typography } from "@mui/material";
import type { Review } from "../../types/review";
import { ReviewCardUser } from "../UI/reviewCardUser/reviewCardUser";
import RateReviewOutlinedIcon from "@mui/icons-material/RateReviewOutlined";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface UserReviewsProps {
  userReviews: Review[];
  onEdit?: (review: Review) => void;
  onDelete?: (review: Review) => void;
}

export const UserReviews = ({
  userReviews,
  onEdit,
  onDelete,
}: UserReviewsProps) => {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(
        ".user-reviews__reviews > *",
      );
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
    <Box component={"div"} className="user-reviews-root" ref={root}>
      <Typography variant="h3" className="user-reviews__title">
        <RateReviewOutlinedIcon className="user-reviews__icon" />
        Minhas Resenhas
        <span className="user-reviews__count">{userReviews.length}</span>
      </Typography>

      <Box component="div" className="user-reviews__reviews">
        {userReviews.length === 0 && (
          <Typography variant="body1" className="user-reviews__empty">
            Você ainda não escreveu nenhuma resenha.
          </Typography>
        )}
        {userReviews.map((r, i) => (
          <ReviewCardUser
            key={r.id ?? i}
            review={r}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </Box>
    </Box>
  );
};
