import express from "express";
import { authToken } from "../middlewares/middleware.auth.js";
import {insertReviewByUser, deleteReviewByUser} from "../controllers/controller.review.js";

const router = express.Router();

router.post('/insert', authToken, insertReviewByUser);
router.delete('/delete', authToken, deleteReviewByUser);

export default router