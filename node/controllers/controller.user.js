import db from "../db.js";
import { cacheMedia } from "../services/media.js";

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

export const getUserByEmail = async (req, res, next) => {
  try {
    const { email } = req.params;
    const user = await db.getUserByEmail(email);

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
    if (e.code === "23505") {
      let message = "Dado já cadastrado";

      if (e.constraint === "users_email_key") {
        message = "Este email já está cadastrado";
      } else if (e.constraint === "users_usercode_key") {
        message = "Este usercode já está em uso";
      }

      const err = new Error(message);
      err.status = 409;
      return next(err);
    }

    console.log(e);
    next(e);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const { name, usercode, email, password, bio, birthdate } = req.body;
    const { id } = req.params;

    const user = await db.getUserById(id);

    if (!user) {
      const err = new Error("Usuário não encontrado");
      err.status = 404;
      throw err;
    }

    const updatedUser = await db.updateUser(
      id,
      name,
      usercode,
      email,
      password,
      bio,
      birthdate,
    );

    res.status(200).json(updatedUser);
  } catch (e) {
    if (e.code === "23505") {
      let message = "Dado já cadastrado";

      if (e.constraint === "users_email_key") {
        message = "Este email já está cadastrado";
      } else if (e.constraint === "users_usercode_key") {
        message = "Este usercode já está em uso";
      }

      const err = new Error(message);
      err.status = 409;
      return next(err);
    }
    next(e);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.body;

    const user = await db.getUserById(id);

    if (!user) {
      const err = new Error("Usuário não encontrado");
      err.status = 404;
      throw err;
    }

    await db.deleteUser(id);

    res.status(200).json({ message: "Usuário excluído com sucesso" });
  } catch (e) {
    next(e);
  }
};

export const addSaved = async (req, res, next) => {
  try {
    const { user_id, type, tmdb_id } = req.body;

    if (!["movie", "tv"].includes(type)) {
      const err = new Error("Tipo inválido");
      err.status = 400;
      throw err;
    }

    await cacheMedia(type, tmdb_id); //adciona a midia na tabela de medias
    const saved = await db.saveMedia(user_id, type, tmdb_id); //adiciona a midia na tabela de medias saved

    if (!saved) {
      const err = new Error("Mídia já está salva");
      err.status = 409;
      throw err;
    }

    res.status(201).json({ message: "Mídia salva com sucesso!" });
  } catch (e) {
    next(e);
  }
};

export const removeSaved = async (req, res, next) => {
  try {
    const { user_id, type, tmdb_id } = req.body;

    if (!["movie", "tv"].includes(type)) {
      const err = new Error("Tipo inválido");
      err.status = 400;
      throw err;
    }

    const removed = await db.removeSavedMedia(user_id, type, tmdb_id);

    if (!removed) {
      const err = new Error("Mídia não encontrada na biblioteca de salvos");
      err.status = 404;
      throw err;
    }

    res.status(200).json({ message: "Mídia removida de salvo com sucesso!" });
  } catch (e) {
    next(e);
  }
};

export const getSavedMedias = async (req, res, next) => {
  try {
    const { user_id } = req.params;

    const user = await db.getUserById(user_id);

    if (!user) {
      const err = new Error("Usuário não encontrado");
      err.status = 404;
      throw err;
    }

    const savedMedias = await db.getSavedMediasByUser(user_id);

    res.status(200).json(savedMedias);
  } catch (e) {
    next(e);
  }
};
