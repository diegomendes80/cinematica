import db from "../db.js";

export const getMediaByTMDBId = async (req, res, next) => {
  try {
    const { type, tmdb_id } = req.params;
    const media = await db.getMediaById(type, tmdb_id);

    if (!media) {
      const err = new Error("Mídia não encontrada");
      err.status = 404;
      throw err;
    }

    res.json(media);
  } catch (err) {
    next(err);
  }
};


