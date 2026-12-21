import "./carrouselControl.scss";
import { Box } from "@mui/material";
import ArrowBackIosNewOutlinedIcon from "@mui/icons-material/ArrowBackIosNewOutlined";
import ArrowForwardIosOutlinedIcon from "@mui/icons-material/ArrowForwardIosOutlined";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface CarrouselControlProps {
  qtd_medias: number;
  positionHighlited: number;
  onChangePosition: (value: number) => void;
  paused?: boolean;
}

export const CarrouselControl = ({
  qtd_medias,
  positionHighlited,
  onChangePosition,
  paused = false,
}: CarrouselControlProps) => {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const dots = gsap.utils.toArray<HTMLElement>(".dot");
      if (!dots[positionHighlited]) return;

      // anteriores cheios, atual e próximos vazios
      gsap.set(dots, { "--p": (i: number) => (i < positionHighlited ? 1 : 0) });

      // com o modal aberto, a barra fica parada no início
      if (paused) return;

      gsap.to(dots[positionHighlited], {
        "--p": 1,
        duration: 5,
        ease: "none",
      });
    },
    {
      scope: root,
      dependencies: [positionHighlited, qtd_medias, paused],
      revertOnUpdate: true,
    },
  );

  return (
    <Box component="div" className="control-root" ref={root}>
      <Box
        component="button"
        type="button"
        aria-label="Destaque anterior"
        className="control__btn previous"
        onClick={() => onChangePosition(positionHighlited - 1)}
      >
        <ArrowBackIosNewOutlinedIcon className="btn-icon" />
      </Box>

      <Box component="div" className="control__dots-display">
        {Array.from({ length: qtd_medias }, (_, i) => {
          const state =
            i < positionHighlited
              ? "done"
              : i === positionHighlited
                ? "active"
                : "";
          return (
            <Box
              key={`${i}-${i === positionHighlited ? paused : ""}`}
              component="button"
              type="button"
              aria-label={`Ir para o destaque ${i + 1} de ${qtd_medias}`}
              aria-current={i === positionHighlited}
              className={`dot ${state} ${paused ? "paused" : ""}`}
              onClick={() => onChangePosition(i)}
            >
              <span className="dot__fill" />
            </Box>
          );
        })}
      </Box>

      <Box
        component="button"
        type="button"
        aria-label="Próximo destaque"
        className="control__btn next"
        onClick={() => onChangePosition(positionHighlited + 1)}
      >
        <ArrowForwardIosOutlinedIcon className="btn-icon" />
      </Box>
    </Box>
  );
};
