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
      `SELECT id, name, usercode, bio, created_in
       FROM users
       WHERE id = $1 AND profile = 'comum'`, //esse $1 é um placeholder para o valor do id que será passado como parâmetro na query
      [id],
    );

    return res.rows[0]; //retorna o primeiro usuário encontrado com o id passado (embora pela regra só possa ter um mesmo com esse id único). //retorna um objeto
  } finally {
    client.release();
  }
}

async function getUserByEmailForAuth(email) {
  const client = await connect();

  try {
    const res = await client.query(
      `SELECT * FROM users WHERE email = $1 AND profile = 'comum'`,
      [email],
    );

    return res.rows[0];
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

async function updateUser(
  user_id,
  name,
  usercode,
  email,
  password,
  bio,
  birthdate,
) {
  const client = await connect();
  const newPassHash = password ? await bcrypt.hash(password, 10) : null;

  try {
    const res = await client.query(
      `UPDATE users
        SET
        name = COALESCE($1, name),
        usercode = COALESCE($2, usercode),
        email = COALESCE($3, email),
        p_hash = COALESCE($4, p_hash),
        bio = COALESCE($5, bio),
        birth_date = COALESCE($6, birth_date)
        WHERE id = $7
        RETURNING id, name, usercode, email, bio, birth_date;`,
      [name, usercode, email, newPassHash, bio, birthdate, user_id],
    );

    return res.rows[0];
  } finally {
    client.release();
  }
}

async function deleteUser(user_id) {
  const client = await connect();

  try {
    const res = await client.query(
      `DELETE FROM users WHERE id = $1 AND profile = 'comum`,
      [user_id],
    );

    return res.rows[0];
  } finally {
    client.release();
  }
}

async function getMediaById(type, id) {
  const client = await connect();

  try {
    const res = await client.query(
      `SELECT * FROM media WHERE type = $1 AND tmdb_id = $2`,
      [type, id],
    );

    return res.rows[0];
  } finally {
    client.release();
  }
}

async function upsertMedia(
  type,
  tmdb_id,
  title,
  release_year,
  poster_path,
  backdrop_path,
  popularity,
) {
  const client = await connect();

  try {
    const res = await client.query(
      `INSERT INTO media (type, tmdb_id, title, release_year, poster_path, backdrop_path, popularity)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (type, tmdb_id) DO UPDATE SET
         title = EXCLUDED.title,
         release_year = EXCLUDED.release_year,
         poster_path = EXCLUDED.poster_path,
         backdrop_path = EXCLUDED.backdrop_path,
         popularity = EXCLUDED.popularity
       RETURNING *`,
      [
        type,
        tmdb_id,
        title,
        release_year,
        poster_path,
        backdrop_path,
        popularity,
      ],
    );

    return res.rows[0];
  } finally {
    client.release();
  }
}

async function saveMedia(userId, type, tmdb_id) {
  const client = await connect();

  try {
    const res = await client.query(
      `INSERT INTO saved (user_id, type, tmdb_id) VALUES ($1, $2, $3)
       ON CONFLICT DO NOTHING
       RETURNING *`,
      [userId, type, tmdb_id],
    );

    return res.rows[0];
  } finally {
    client.release();
  }
}

async function removeSavedMedia(userId, type, tmdb_id) {
  const client = await connect();

  try {
    const res = await client.query(
      `DELETE FROM saved WHERE user_id = $1 AND type = $2 AND tmdb_id = $3
       RETURNING *`,
      [userId, type, tmdb_id],
    );

    return res.rows[0];
  } finally {
    client.release();
  }
}

async function getSavedMediasByUser(userId) {
  const client = await connect();

  try {
    const res = await client.query(`SELECT * FROM saved WHERE user_id = $1`, [
      userId,
    ]);

    return res.rows;
  } finally {
    client.release();
  }
}

async function linkMediaGenre(type, tmdb_id, genre_id) {
  const client = await connect();

  try {
    const res = await client.query(
      `INSERT INTO media_genre (type, tmdb_id, genre_id) VALUES ($1, $2, $3)
       ON CONFLICT DO NOTHING
      `,
      [type, tmdb_id, genre_id],
    );

    return res.rows[0];
  } finally {
    client.release();
  }
}

async function getReviewById(userId, type, tmdb_id) {
  const client = await connect();

  try {
    const res = await client.query(
      `SELECT * FROM review WHERE user_id = $1 AND type = $2 AND tmdb_id = $3`,
      [userId, type, tmdb_id],
    );

    return res.rows[0];
  } finally {
    client.release();
  }
}

async function getReviewsByMedia(type, tmdb_id) {
  const client = await connect();

  try {
    const res = await client.query(
      `SELECT * FROM review WHERE type = $1 AND tmdb_id = $2`,
      [type, tmdb_id],
    );
    return res.rows;
  } finally {
    client.release();
  }
}

async function getReviewsByUser(userId) {
  const client = await connect();

  try {
    const res = await client.query(`SELECT * FROM review WHERE user_id = $1`, [
      userId,
    ]);

    return res.rows;
  } finally {
    client.release();
  }
}

async function upsertReview(userId, type, tmdb_id, rate, text) {
  const client = await connect();

  try {
    const res = await client.query(
      ` INSERT INTO review (user_id, type, tmdb_id, rate, text)
        VALUES ($1, $2, $3, $4, $5)

        ON CONFLICT (user_id, type, tmdb_id)
        DO UPDATE SET
          rate = EXCLUDED.rate,
          text = EXCLUDED.text

        RETURNING *;`,
      [userId, type, tmdb_id, rate, text],
    );
    return res.rows[0];
  } finally {
    client.release();
  }
}

async function deleteReview(userId, type, tmdb_id) {
  const client = await connect();

  try {
    const res = await client.query(
      `DELETE FROM review WHERE user_id = $1 AND type = $2 AND tmdb_id = $3  RETURNING *`,
      [userId, type, tmdb_id],
    );
    return res.rows[0];
  } finally {
    client.release();
  }
}

export default {
  connect,
  getUserById,
  getUserByEmailForAuth,
  insertUser,
  updateUser,
  deleteUser,
  getMediaById,
  upsertMedia,
  saveMedia,
  removeSavedMedia,
  getSavedMediasByUser,
  linkMediaGenre,
  getReviewById,
  getReviewsByMedia,
  getReviewsByUser,
  upsertReview,
  deleteReview,
};
