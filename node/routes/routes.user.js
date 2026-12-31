import express from "express";
import { getUserById, createUser, updateUser, deleteUser, addSaved, removeSaved, getSavedMedias, getUserByEmail } from "../controllers/controller.user.js";

const router = express.Router();


//o router só identifica a rota e chama a função específica do controller apropriado
router.get("/:id", getUserById);

router.get("/email/:email", getUserByEmail);

router.post("/create-user", createUser);

router.patch("/update-user/:id", updateUser);

router.delete("/delete-user", deleteUser);

router.post("/save", addSaved);

router.post("/remove-saved", removeSaved);

router.get("/saved/:user_id", getSavedMedias);

export default router;
