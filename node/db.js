import "dotenv/config";
import pkg from "pg";
const { Pool } = pkg;

async function connect() {
  if (global.connection) return global.connection.connect();

  const pool = new Pool({
    connectionString: process.env.CONNECTION_STRING,
  });

  const client = await pool.connect();

  const res = await client.query("SELECT NOW()");
  console.log(
    "Hora atual do banco de dados:",
    res.rows[0].now.toLocaleString("pt-BR", { timeZone: "America/Fortaleza" }),
  );
  client.release();

  global.connection = pool;
  return pool.connect();
}



async function getUserById(id) {
  const client = await connect();
  const res = await client.query(
    "SELECT * FROM users WHERE id = $1", //esse $1 é um placeholder para o valor do id que será passado como parâmetro na query
    [id]
  )

  return res.rows[0]; //retorna o primeiro usuário encontrado com o id passado (embora pela regra só possa ter um mesmo com esse id único). //retorna um objeto
}

async function insertUser(name, usercode, email, password, profile, bio, birthdate) {
  const client = await connect();
  const res = await client.query(
    "INSERT INTO users (name, usercode, email, password, profile, bio, birthdate, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *",
    [name, usercode, email, password, profile, bio, birthdate]
  );

  return res.rows[0]; //retorna o usuário inserido
}


export default { connect, getUserById, insertUser };

