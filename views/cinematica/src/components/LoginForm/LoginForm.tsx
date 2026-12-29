import "./LoginForm.scss";
import {
  Box,
  TextField,
  Typography,
  Button,
  InputAdornment,
} from "@mui/material";
import { MailOutlined, LockOutlined } from "@mui/icons-material";

interface LoginFormprops {
  authType: String;
}

export const LoginForm = ({ authType }: LoginFormprops) => {
  const handleSubmit = (event: any) => {
    event.preventDefault();
  };

  return (
    <Box component={"form"} className="login-form-root" onSubmit={handleSubmit}>
      <Box component={"div"} className="login-form__field email-field">
        <Typography component={"label"} htmlFor="email" className="field-label">
          E-mail
        </Typography>
        <TextField
          id="email"
          type="email"
          placeholder="voce@exemplo.com"
          variant="outlined"
          required
          autoComplete="email"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <MailOutlined />
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>

      <Box component={"div"} className="login-form__field pass-field">
        <Typography
          component={"label"}
          htmlFor="password"
          className="field-label"
        >
          Senha
        </Typography>
        <TextField
          id="password"
          type="password"
          placeholder="••••••••"
          variant="outlined"
          required
          autoComplete="current-password"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <LockOutlined />
                </InputAdornment>
              ),
            },
          }}
        />

       {authType === "login" ?  <Button className="forgot-password">Esqueci minha senha</Button> : ""}
      </Box>

      {authType === "register" ? (
        <Box component={"div"} className="login-form__field confirm-pass-field">
          <Typography
            component={"label"}
            htmlFor="confirm-password"
            className="field-label"
          >
            Confirmar senha
          </Typography>
          <TextField
            id="confirm-password"
            type="password"
            placeholder="••••••••"
            variant="outlined"
            required
            autoComplete="current-password"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlined />
                  </InputAdornment>
                ),
              },
            }}
          />

        </Box>
      ) : (
        ""
      )}

      <Button className="login-submit" onClick={handleSubmit}>
        {authType === "login" ? "Entrar" : "Criar Conta"}
      </Button>
    </Box>
  );
};
