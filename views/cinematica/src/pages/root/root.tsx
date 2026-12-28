import { Box } from "@mui/material";
import { useState, useEffect } from "react";
import { Header } from "../../components/header/header";
import { Home } from "../../components/home/home";
import { ModalSearch } from "../../components/modalSearch/modalSearch";
import { MainContent } from "../../components/mainContent/mainContent";
import { DashboardSection } from "../../components/dashboardSection/dashboardSection";
import { ModalLogSearch } from "../../components/modalLogSearch/modalLogSearch";
import { ModalReview } from "../../components/modalReview/modalReview";
import { ModalLogin } from "../../components/modalLogin/modalLogin";
import type { Media } from "../../types/media";

import * as modalActions from "../../redux/modal/actions";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../redux/root-reducer";

export const Root = () => {
  const [mediaTypeExibition, setMediaTypeExibition] = useState("movies");
  const [searchValue, setSearchValue] = useState("");

  const openReview = useSelector(
    (state: RootState) => state.modalReducer.modalReview.openReview,
  );
  const openSearch = useSelector(
    (state: RootState) => state.modalReducer.modalSearch.openSearch,
  );
  const openLogSearch = useSelector(
    (state: RootState) => state.modalReducer.modalLogSearch.openLogSearch,
  );
 const openLogin = useSelector(
    (state: RootState) => state.modalReducer.modalLogin.openLogin,
  );
  const [mediaToReview, setMediaToReview] = useState<Media | null>(null);

  const dispatch = useDispatch();

  const handleClickReview = () => {
    dispatch(modalActions.openModalReview());
  };

  const handleClickLogSearch = () => {
    dispatch(modalActions.openModalLogSearch());
  } 

  const handleSelectMedia = (media: Media) => {
    setMediaToReview(media);
    handleClickLogSearch();
    handleClickReview();
  };

  useEffect(() => {
    if (openReview || openLogSearch || openSearch || openLogin) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [openReview, openLogSearch, openSearch, openLogin]);

  const toggleMediaTypeExibition = (type: "movies" | "series") => {
    setMediaTypeExibition(type);
    console.log(type);
  };

  return (
    <Box component="div" className="root">
      <Header
        onToggleMediaType={toggleMediaTypeExibition}
        searchValue={searchValue}
        onChangeSearch={setSearchValue}
      ></Header>

      <Home typeMedia={mediaTypeExibition}></Home>

      <ModalLogSearch
        onSelectMedia={handleSelectMedia}
      />

      {mediaToReview && <ModalReview media={mediaToReview} isEditing={false} />}

      <ModalSearch searchValue={searchValue} onChangeSearch={setSearchValue} />

      <ModalLogin/>

      <Box component="div" className="main">
        <MainContent mediaTypeExibition={mediaTypeExibition} />
        <DashboardSection />
      </Box>
    </Box>
  );
};
