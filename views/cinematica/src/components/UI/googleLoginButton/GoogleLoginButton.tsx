import './GoogleLoginButton.scss'
import { Button } from '@mui/material'
import { FcGoogle } from "react-icons/fc";

export const GoogleLoginButton = () => {
    return(
        <Button className="google-login-button">
            <FcGoogle size={22}/>
            Continuar com Google
        </Button>
    )
}