
import "./modalLogin.scss";

import { useState, useRef } from "react";
import { Box, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import { AuthToggleButton } from "../UI/AuthToggleButton/AuthToggleButton";
import { GoogleLoginButton } from "../UI/googleLoginButton/GoogleLoginButton";
import { DividerLine } from "../UI/DividerLine/DividerLine";
import { LoginForm } from "../LoginForm/LoginForm";

import * as modalActions from "../../redux/modal/actions";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../redux/root-reducer";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

type AuthType = "login" | "register";

export const ModalLogin = () => {
  const [authType, setAuthType] = useState<AuthType>("login");

  const root = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);

  const dispatch = useDispatch();

  const openLogin = useSelector(
    (state: RootState) => state.modalReducer.modalLogin.openLogin
  );

  const handleCloseLogin = () => {
    dispatch(modalActions.closeModalLogin());
  };

  useGSAP(
    () => {
      const overlay = root.current;
      const panel = overlay?.querySelector(".modal-login__result");

      if (!overlay || !panel) return;

      gsap.killTweensOf([overlay, panel]);

      if (openLogin) {
        gsap.set(overlay, { display: "flex" });

        gsap.fromTo(
          overlay,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.25,
            ease: "power2.out",
          }
        );

        gsap.fromTo(
          panel,
          {
            opacity: 0,
            scale: 0.96,
            y: 8,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: "power3.out",
            clearProps: "transform",
          }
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
    {
      scope: root,
      dependencies: [openLogin],
    }
  );

  return (
    <Box
      component="div"
      className="modal-login-container"
      ref={root}
    >
      <Box component="div" className="modal-login-root">

        <Box component="div" className="modal-login__result">

          <Box component="div" className="modal-login__header">

            <Typography variant="h3" className="header__title">
              {authType === "login" ? "Entrar" : "Criar conta"}
            </Typography>

            <Box component="div" className="header__close">
              <CloseIcon
                className="close-icon"
                fontSize="small"
                onClick={handleCloseLogin}
              />
            </Box>

          </Box>
          
          <Box component="div" className="modal-login__quick-actions">

            <AuthToggleButton onToggle={setAuthType} />

            <GoogleLoginButton />

            <DividerLine />

          </Box>

          <LoginForm authType={authType} />

        </Box>

      </Box>
    </Box>
  );
};
