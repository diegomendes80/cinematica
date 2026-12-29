import "./LoginForm.scss";
import {
  Box,
  TextField,
  Typography,
  Button,
  InputAdornment,
} from "@mui/material";
import { MailOutlined, LockOutlined } from "@mui/icons-material";
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import AlternateEmailOutlinedIcon from '@mui/icons-material/AlternateEmailOutlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';

interface LoginFormprops {
  authType: String;
}

export const LoginForm = ({ authType }: LoginFormprops) => {
  const handleSubmit = (event: any) => {
    event.preventDefault();
  };

  return (
    <Box component={"form"} className="login-form-root" onSubmit={handleSubmit}>
      {authType === "login" ? (
        <>
          <Box component={"div"} className="login-form__field email-field">
            <Typography
              component={"label"}
              htmlFor="email"
              className="field-label"
            >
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

            <Button className="forgot-password">Esqueci minha senha</Button>
          </Box>{" "}
        </>
      ) : (
        <>
         <Box component={"div"} className="login-form__field name-field">
            <Typography
              component={"label"}
              htmlFor="name"
              className="field-label"
            >
              Nome
            </Typography>
            <TextField
              id="name"
              type="text"
              placeholder="Seu nome"
              variant="outlined"
              autoComplete="off"
              required
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutlinedIcon />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Box>

          <Box component={"div"} className="login-form__field usercode-field">
            <Typography
              component={"label"}
              htmlFor="usercode"
              className="field-label"
            >
              Usercode
            </Typography>
            <TextField
              id="usercode"
              type="text"
              placeholder="Usercode"
              variant="outlined"
              autoComplete="off"
              required
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <AlternateEmailOutlinedIcon />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Box>

          <Box component={"div"} className="login-form__field birth-field">
            <Typography
              component={"label"}
              htmlFor="birth"
              className="field-label"
            >
              Data de nascimento
            </Typography>
            <TextField
              id="birth"
              type="date"
              variant="outlined"
              autoComplete="off"
              required
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <CalendarTodayOutlinedIcon />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Box>

           <Box component={"div"} className="login-form__field email-field">
            <Typography
              component={"label"}
              htmlFor="email"
              className="field-label"
            >
              E-mail
            </Typography>
            <TextField
              id="email"
              type="email"
              placeholder="voce@exemplo.com"
              variant="outlined"
              required
              autoComplete="off"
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
              autoComplete="off"
              variant="outlined"
              required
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

          <Box component={"div"} className="login-form__field confirm-pass-field">
            <Typography
              component={"label"}
              htmlFor="confirm-password"
              className="field-label"
            >
              Senha
            </Typography>
            <TextField
              id="confirm-password"
              type="password"
              placeholder="••••••••"
              variant="outlined"
              autoComplete="off"
              required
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
        </>
      )}

      <Button className="login-submit" onClick={handleSubmit}>
        {authType === "login" ? "Entrar" : "Criar Conta"}
      </Button>
    </Box>
  );
};
