import express from "express";
import { getMediaByTMDBId, insertReviewByUser } from "../controllers/controller.media.js";
import { authToken } from "../middlewares/middleware.auth.js";


const router = express.Router();


router.get('/:type/:tmdb_id', getMediaByTMDBId)

router.post('/review', authToken, insertReviewByUser)

export default router