import db from "../db.js";


export async function getMediaRating(type, tmdb_id) {
    const reviews = await db.getReviewsByMedia(type, tmdb_id);

    if (reviews.length === 0) {
        return null;
    }

    const totalRating = reviews.reduce((sum, review) => sum + Number(review.rate), 0);
    const averageRating = (totalRating / reviews.length).toFixed(1);

    return Number(averageRating);
}