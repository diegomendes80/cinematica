import express from "express";
import { authToken } from "../middlewares/middleware.auth.js";
import { getUserById, createUser, updateUser, deleteUser, addSaved, removeSaved, getSavedMedias, getUserByEmail } from "../controllers/controller.user.js";

const router = express.Router();


//o router só identifica a rota e chama a função específica do controller apropriado
router.get("/:id", getUserById);

router.get("/email/:email", getUserByEmail);

router.post("/create-user",  createUser);

router.patch("/update-user", authToken, updateUser);

router.delete("/delete-user", authToken, deleteUser);

router.post("/save", authToken, addSaved);

router.post("/remove-saved", authToken, removeSaved);

router.get("/saved", authToken, getSavedMedias);

export default router;
