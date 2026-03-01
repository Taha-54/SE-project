const reviewService = require('../services/reviewService');

async function add(req, res, next) {
  try {
    const { hostelId } = req.params;
    const { rating, comment } = req.body;
    const review = await reviewService.addReview(
      req.user.id,
      hostelId,
      rating,
      comment
    );
    res.status(201).json(review);
  } catch (err) {
    if (err.message?.includes('Rating')) {
      return res.status(400).json({ error: err.message });
    }
    next(err);
  }
}

async function byHostel(req, res, next) {
  try {
    const reviews = await reviewService.getReviewsByHostel(req.params.hostelId);
    res.json(reviews);
  } catch (err) {
    next(err);
  }
}

module.exports = { add, byHostel };
