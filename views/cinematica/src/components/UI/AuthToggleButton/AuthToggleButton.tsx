import './AuthToggleButton.scss'
import { useState } from "react";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import ToggleButton from "@mui/material/ToggleButton";

type AuthType = "login" | "register";

interface ToggleButtonProps {
  onToggle: (type: AuthType) => void;
}

export const AuthToggleButton = ({ onToggle }: ToggleButtonProps) => {
  const [alignment, setAlignment] = useState<AuthType>("login");

  const handleChange = (
    _event: React.MouseEvent<HTMLElement>,
    newAlignment: AuthType | null,
  ) => {
    if (newAlignment !== null) {
      setAlignment(newAlignment);
      onToggle(newAlignment);
    }
  };

  return (
    <ToggleButtonGroup
      className="toggle-group"
      value={alignment}
      exclusive
      onChange={handleChange}
      aria-label="authentication-type"
    >
      <ToggleButton value="login" aria-label="login" disableRipple>
        Entrar
      </ToggleButton>

      <ToggleButton value="register" aria-label="register" disableRipple>
        Criar conta
      </ToggleButton>
    </ToggleButtonGroup>
  );
};