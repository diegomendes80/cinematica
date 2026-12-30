import db from "../db.js";

export const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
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
};

export const createUser = async (req, res, next) => {
  try {
    const { name, usercode, email, password, bio, birthdate } = req.body;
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
      const err = new Error("Email ou usercode já cadastrado");
      err.status = 409;
      return next(err);
    }

    console.log(e);
    next(e);
  }
};
