import db from "../db.js";
import { cacheMedia } from "../services/media.js";
import { getMediaRating } from "../services/reviews.js";

export const insertReviewByUser = async (req, res, next) => {
  try {
    const { type, tmdb_id, rate, text } = req.body;
    const userId = req.user.id;

    if (!["movie", "tv"].includes(type)) {
      const err = new Error("Tipo de mídia inválida");
      err.status = 400;
      throw err;
    }

    const media = await db.getMediaById(type, tmdb_id);

    if (rate < 0 || rate > 5) {
      const err = new Error("Avaliação inválida");
      err.status = 400;
      throw err;
    }

    if (!media) {
      await cacheMedia(type, tmdb_id);
    }

    const review = await db.upsertReview(userId, type, tmdb_id, rate, text);

    res
      .status(201)
      .json({ message: "Avaliação inserida com sucesso!", review });
  } catch (err) {
    next(err);
  }
};

export const updateReviewByUser = async (req, res, next) => {
  try {
    const { type, tmdb_id, rate, text } = req.body;
    const userId = req.user.id;

    if (!["movie", "tv"].includes(type)) {
      const err = new Error("Tipo de mídia inválida");
      err.status = 400;
      throw err;
    }

    const review = await db.getReviewById(userId, type, tmdb_id);

    if (!review) {
      const err = new Error("Avaliação não encontrada");
      err.status = 404;
      throw err;
    }

    if (rate < 0 || rate > 5) {
      const err = new Error("Avaliação inválida");
      err.status = 400;
      throw err;
    }

    const newReview = await db.upsertReview(userId, type, tmdb_id, rate, text);

    res
      .status(201)
      .json({ message: "Avaliação atualizada com sucesso!", review: newReview });
  } catch (err) {
    next(err);
  }
};

export const deleteReviewByUser = async (req, res, next) => {
  try {
    const { type, tmdb_id } = req.body;
    const userId = req.user.id;

    if (!["movie", "tv"].includes(type)) {
      const err = new Error("Tipo de mídia inválida");
      err.status = 400;
      throw err;
    }

    const review = await db.getReviewById(userId, type, tmdb_id);

    if (!review) {
      const err = new Error("Avaliação não encontrada");
      err.status = 404;
      throw err;
    }

    const deletedReview = await db.deleteReview(userId, type, tmdb_id);

    res
      .status(201)
      .json({
        message: "Avaliação removida com sucesso!",
        review: deletedReview,
      });
  } catch (err) {
    next(err);
  }
};


export const getReviewsByMedia = async (req, res, next) => {
  try{
    const {type, tmdb_id} = req.params;

     if (!["movie", "tv"].includes(type)) {
      const err = new Error("Tipo de mídia inválida");
      err.status = 400;
      throw err;
    }

    const reviews = await db.getReviewsByMedia(type, tmdb_id);

    res.status(200).json(reviews);
    
  } catch (err) {
    next(err);
  }
}

export const getReviewsByUser = async (req, res, next) => {
  try{
    const userId = req.user.id;

    const reviews = await db.getReviewsByUser(userId);

    res.status(200).json(reviews);
    
  } catch (err) {
    next(err);
  }
}

export const getMediaAverage = async (req, res, next) => {
  try{
    const {type, tmdb_id} = req.params;

    const rating = await getMediaRating(type, tmdb_id);

    res.status(200).json({ rating });
  } catch (err) {
    next(err);
  }
}
