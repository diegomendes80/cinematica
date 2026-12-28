import "dotenv/config";
import express from "express";
import db  from "./db.js"; 

const port = process.env.PORT || 3000;

const app = express();
app.use(express.json());
db.connect();

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});

app.get("/", (req, res) => {
    res.send("Hello World!");
    
})
