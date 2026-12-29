import express from "express";
import db from '../db.js';

const router = express.Router();


router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const user = await db.getUserById(id);
  res.json(user);
})

router.post("/create-user", async (req, res) => {
  const { name, usercode, email, password, bio, birthdate } = req.body;

  try{
    const user = await db.insertUser(name, usercode, email, password, bio, birthdate);
    res.status(201).json(user); //retorna status 201 (Created) para indicar que o usuário foi criado com sucesso

  }catch(e){
    if(e.code == "23505"){
      return res.status(409).json({error: "Email ou usercode já cadastrado"});
    }

    console.log(e);
    res.status(500).json({error: "Erro ao criar usuário"})
  }
 
});

export default router

