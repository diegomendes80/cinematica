import express from "express";
import { authToken } from "../middlewares/middleware.auth.js";
import {
  insertReviewByUser,
  deleteReviewByUser,
  updateReviewByUser,
  getReviewsByMedia,
  getReviewsByUser,
  getMediaAverage
} from "../controllers/controller.review.js";

const router = express.Router();

router.get("/:type/:tmdb_id", getReviewsByMedia);
router.get("/rating/:type/:tmdb_id", getMediaAverage);
router.get("/my", authToken, getReviewsByUser);
router.post("/insert", authToken, insertReviewByUser);
router.delete("/delete", authToken, deleteReviewByUser);
router.put("/update", authToken, updateReviewByUser);

export default router;
