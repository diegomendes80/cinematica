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



export default { connect };


