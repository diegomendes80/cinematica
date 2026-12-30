import "dotenv/config";
import pkg from "pg";
import bcrypt from "bcryptjs";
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

  try {
    const res = await client.query(
      "SELECT * FROM users WHERE id = $1", //esse $1 é um placeholder para o valor do id que será passado como parâmetro na query
      [id],
    );

    return res.rows[0]; //retorna o primeiro usuário encontrado com o id passado (embora pela regra só possa ter um mesmo com esse id único). //retorna um objeto
  } finally {
    client.release();
  }
}

async function insertUser(name, usercode, email, password, bio, birthdate) {
  const passHash = await bcrypt.hash(password, 10);
  const client = await connect();

  try {
    const res = await client.query(
      `INSERT INTO users (name, usercode, email, p_hash, profile, bio, birth_date)
       VALUES ($1, $2, $3, $4, 'comum', $5, $6)
       RETURNING id, name, usercode, email, profile, bio, birth_date, created_in`,
      [name, usercode, email, passHash, bio, birthdate],
    );

    return res.rows[0]; //retorna o usuário inserido
  } finally {
    client.release();
  }
}



async function getMediaById(type, id){
  
  const client = await connect();
  
  try{
    const res = await client.query(
      `SELECT * FROM media WHERE type = $1 AND tmdb_id = $2`,
      [type, id]
    )
    
    return res.rows[0];
  }finally{
    client.release();
  }
}

export default { connect, getUserById, insertUser, getMediaById };