import "./header.scss";
import Box from "@mui/material/Box";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import LoginOutlinedIcon from "@mui/icons-material/LoginOutlined";
import { SwitchButton } from "../UI/toggleButton/togglebutton.tsx";
import { ActionButton } from "../UI/actionButton/actionButton.tsx";
import { ProfileIcon } from "../UI/profileIcon/profileIcon.tsx";
import { Logo } from "../UI/logo/logo.tsx";
import { SearchInput } from "../UI/searchInput/searchInput.tsx";
import { useNavigate } from "react-router-dom";

import * as modalActions from "../../redux/modal/actions";
import { useDispatch } from "react-redux";

interface HeaderProps {
  onToggleMediaType?: (type: "movies" | "series") => void;
  searchValue?: string;
  onChangeSearch?: (type: string) => void;
}

export const Header = ({
  onToggleMediaType,
  searchValue,
  onChangeSearch,
}: HeaderProps) => {
  
  const userIsLogged = false; //parametro temporario para mostrar ou nao botão de login

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleClickSearch = () => {
    dispatch(modalActions.openModalSearch());
  };

  const handleClickLogSearch = () => {
    dispatch(modalActions.openModalLogSearch());
  };

  const handleClickLogin = () => {
    dispatch(modalActions.openModalLogin());
  };

  return (
    <Box component="header" className="header">
      <Box
        component="div"
        className="header__logo"
        onClick={() => navigate("/")}
      >
        <Logo />
      </Box>

      <Box component="div" className="header__search">
        <SearchInput
          placeholder="Buscar no catálogo..."
          value={searchValue}
          onChange={(e) => onChangeSearch?.(e.target.value)}
          onFocus={() => {
            handleClickSearch();
          }}
        />
      </Box>

      <Box component="div" className="header__actions">
        <Box component="div" className="header__theme-switch">
          <SwitchButton onToggleMediaType={(t) => onToggleMediaType?.(t)} />
        </Box>

        <Box component="div" className="header__action-review">
          <ActionButton
            onClick={() => handleClickLogSearch()}
            icon={<AddOutlinedIcon />}
          >
            Log Resenha
          </ActionButton>
        </Box>

        <Box component="div" className="header__profile">
          {userIsLogged ? (
            <ProfileIcon name="Sherlock" />
          ) : (
            <ActionButton
              icon={<LoginOutlinedIcon />}
              onClick={() => {
                handleClickLogin();
              }}
            >
              {" "}
              Entrar{" "}
            </ActionButton>
          )}
        </Box>
      </Box>
    </Box>
  );
};
