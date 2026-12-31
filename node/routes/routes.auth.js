import express from "express";
import { authLogin } from "../controllers/controller.auth.js";

const router = express.Router();

router.post('/login', authLogin);

export default router