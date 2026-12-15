import "./header.scss";
import Box from "@mui/material/Box";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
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
  onClickLog?: (type: boolean) => void;
}

export const Header = ({
  onToggleMediaType,
  searchValue,
  onChangeSearch,
  onClickLog,
}: HeaderProps) => {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleClickSearch= () => {
    dispatch(modalActions.openModalSearch());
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
            onClick={() => onClickLog?.(true)}
            icon={<AddOutlinedIcon />}
          >
            Log Resenha
          </ActionButton>
        </Box>

        <Box component="div" className="header__profile">
          <ProfileIcon name="Sherlock" />
        </Box>
      </Box>
    </Box>
  );
};
