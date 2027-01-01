import db from "../db.js";
import "dotenv/config";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const authLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await db.getUserByEmailForAuth(email);

    if (!user) {
      const err = new Error("Usuário não encontrado");
      err.status = 404;
      throw err;
    }

    const isValidPass = await bcrypt.compare(password, user.p_hash);

    if (!isValidPass) {
      const err = new Error("Email ou senha incorreta");
      err.status = 401;
      throw err;
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(200).json({ message: "Login realizado", token });
  } catch (e) {
    next(e);
  }
};
