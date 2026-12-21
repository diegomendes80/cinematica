import "./modalLogSearch.scss";
import { Box, Typography } from "@mui/material";
import { useState, useRef, useEffect } from "react";
import { SearchInput } from "../UI/searchInput/searchInput";
import CloseIcon from "@mui/icons-material/Close";
import type { Media } from "../../types/media";
import { getMovie } from "../../services/media";
import { MediaResult } from "../UI/mediaResult/mediaResult";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import * as modalActions from "../../redux/modal/actions";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../redux/root-reducer";

interface ModalLogSearchProps {
  onSelectMedia: (media: Media) => void;
}

export const ModalLogSearch = ({ onSelectMedia }: ModalLogSearchProps) => {
  const [medias, setMedias] = useState<Media[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const [searchValue, setSearchValue] = useState("");

  const root = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);

  const dispatch = useDispatch();
  const openLogSearch = useSelector(
    (state: RootState) => state.modalReducer.modalLogSearch.openLogSearch,
  );

  const handleClickClose = () => {
    dispatch(modalActions.closeModalLogSearch());
  };

  useEffect(() => {
    if (!openLogSearch) return;

    const el = inputRef.current;
    el?.focus();
    el?.setSelectionRange(el.value.length, el.value.length);
  }, [openLogSearch]);

  useEffect(() => {
    if (searchValue.trim().length == 0) {
      setMedias([]);
      return;
    }

    const timer = setTimeout(async () => {
      const results = await getMovie(searchValue);
      setMedias(results);
    }, 50);

    return () => clearTimeout(timer);
  }, [searchValue]);

  useGSAP(
    () => {
      const overlay = root.current;
      const panel = overlay?.querySelector(".modal-log-search-root");
      if (!overlay || !panel) return;

      gsap.killTweensOf([overlay, panel]);

      if (openLogSearch) {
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
    { scope: root, dependencies: [openLogSearch] },
  );

  return (
    <Box
      component={"div"}
      className={"modal-log-search-container"} 
      ref={root}
    >
      <Box component={"div"} className="modal-log-search-root">
        <Box component="div" className="log-search__close">
          <CloseIcon
            className="close-icon"
            fontSize="small"
            onClick={() => handleClickClose()}
          />
        </Box>

        <Box component={"div"} className="log-search__header">
          <Typography variant="h3" className="header__title">
            Nova resenha
          </Typography>
          <Typography variant="body1" className="header__subtitle">
            Escolha o título que você quer resenhar
          </Typography>
        </Box>

        <SearchInput
          placeholder="Qual título você quer resenhar?"
          inputRef={inputRef}
          onChange={(e) => {
            setSearchValue(e.target.value);
          }}
        />

        <Box component={"div"} className="log-search__media-results">
          {medias.map((m, i) => {
            return (
              <MediaResult
                key={i}
                media={m}
                onClick={() => {
                  onSelectMedia(m);
                }}
              />
            );
          })}
        </Box>
      </Box>
    </Box>
  );
};
