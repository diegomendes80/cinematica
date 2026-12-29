


import "dotenv/config";
import express from "express";
import db  from "./db.js"; 
import userRouter from "./routes/routes.user.js"

const port = process.env.PORT || 3000;
const app = express();
app.use(express.json());


app.use('/user', userRouter);

db.connect();

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});




