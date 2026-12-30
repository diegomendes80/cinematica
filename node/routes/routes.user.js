import express from "express";
import { getUserById, createUser } from "../controllers/controller.user.js";

const router = express.Router();


//o router só identifica a rota e chama a função específica do controller apropriado
router.get("/:id", getUserById);

router.post("/create-user", createUser);

export default router;
