import express from "express";
import { getMediaByTMDBId } from "../controllers/controller.media.js";

const router = express.Router();


router.get('/:type/:tmdb_id', getMediaByTMDBId)

export default router