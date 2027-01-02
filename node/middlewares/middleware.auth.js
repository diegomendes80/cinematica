import jwt from "jsonwebtoken";
import "dotenv/config";

export const authToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader?.split(" ")[1];

  try {
    if (!token) {
      const err = new Error("Não autorizado - Faça Login para acessar este recurso");
      err.status = 401; 
      throw err;
    }

    const user = jwt.verify(token, process.env.JWT_SECRET);

    req.user = user;
    next();
  } catch (e) {
    e.status = 401;
    next(e);
  }
};
