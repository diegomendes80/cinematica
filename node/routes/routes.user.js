import express from "express";
import db from "../db.js";

const router = express.Router();

router.get("/:id", async (req, res, next) => {
  const { id } = req.params;

  try {
    const user = await db.getUserById(id);

    if (!user) {
      const err = new Error("Usuário não encontrado");
      err.status = 404;
      throw err;
    }

    res.json(user);
  } catch (err) {
    next(err);
  }
});

router.post("/create-user", async (req, res) => {
  const { name, usercode, email, password, bio, birthdate } = req.body;

  try {
    const user = await db.insertUser(
      name,
      usercode,
      email,
      password,
      bio,
      birthdate,
    );
    res.status(201).json(user); //retorna status 201 (Created) para indicar que o usuário foi criado com sucesso
  } catch (e) {
    if (e.code == "23505") {
      return res.status(409).json({ error: "Email ou usercode já cadastrado" });
    }

    console.log(e);
    res.status(500).json({ error: "Erro ao criar usuário" });
  }
});

export default router;
