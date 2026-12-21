import "./modalSearch.scss";
import { useState, useEffect, useRef } from "react";
import { Box } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { SearchInput } from "../UI/searchInput/searchInput";
import { MediaResult } from "../UI/mediaResult/mediaResult";
import type { Media } from "../../types/media";
import { getMovie } from "../../services/media";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import * as modalActions from "../../redux/modal/actions";
import { useDispatch, useSelector } from "react-redux";
import type {RootState} from "../../redux/root-reducer";

interface ModalSearchProps {
  searchValue: string;
  onChangeSearch: (type: string) => void;
}

export const ModalSearch = ({
  searchValue,
  onChangeSearch,
}: ModalSearchProps) => {

  const openSearch = useSelector((state: RootState) => state.modalReducer.modalSearch.openSearch);
  const [medias, setMedias] = useState<Media[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const root = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);

  const dispatch = useDispatch();

  const handleClickClose = () => {
    dispatch(modalActions.closeModalSearch());
  };

  useEffect(() => {
    if (!openSearch) return;

    const el = inputRef.current;
    el?.focus();
    el?.setSelectionRange(el.value.length, el.value.length);
  }, [openSearch]);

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
      const panel = overlay?.querySelector(".modal-search__result");
      if (!overlay || !panel) return;

      gsap.killTweensOf([overlay, panel]);

      if (openSearch) {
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
    { scope: root, dependencies: [openSearch] },
  );

  return (
    <Box
      component="div"
      className={"modal-search-root"}
      ref={root}
    >
      <Box component="div" className="modal-search__result">
        <Box component="div" className="result__close">
          <CloseIcon
            className="close-icon"
            fontSize="small"
            onClick={() => handleClickClose()}
          />
        </Box>

        <Box component="div" className="result__search-input">
          <SearchInput
            placeholder="Buscar no catálogo..."
            value={searchValue}
            inputRef={inputRef}
            onChange={(e) => {
              onChangeSearch?.(e.target.value);
            }}
          />
        </Box>

        <Box component="div" className="result__media-container">
          {medias.map((m, i) => {
            return <MediaResult key={i} media={m} />;
          })}
        </Box>
      </Box>
    </Box>
  );
};
