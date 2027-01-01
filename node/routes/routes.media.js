import express from "express";
import { getMediaByTMDBId } from "../controllers/controller.media.js";
import { authToken } from "../middlewares/middleware.auth.js";


const router = express.Router();


router.get('/:type/:tmdb_id', getMediaByTMDBId)

export default router