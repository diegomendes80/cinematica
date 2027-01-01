import "dotenv/config";
import express from "express";
import db from "./db.js";
import userRouter from "./routes/routes.user.js";
import mediaRouter from "./routes/routes.media.js"
import authRouter from "./routes/routes.auth.js";
import reviewRouter from "./routes/routes.review.js";
import { errorHandler } from "./middlewares/middleware.errorHandler.js";

const port = process.env.PORT || 3000;
const app = express();

app.use(express.json());

app.use("/user", userRouter);
app.use("/media", mediaRouter);
app.use("/auth", authRouter);
app.use("/review", reviewRouter);

app.use((req, res, next) => {
  const err = new Error("Rota não encontrada");
  err.status = 404;
  next(err);
})

app.use(errorHandler)

db.connect();
app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});

