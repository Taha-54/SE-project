const express = require('express');
const { body, param, validationResult } = require('express-validator');
const reviewController = require('../controllers/reviewController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

router.get('/hostel/:hostelId', param('hostelId').notEmpty(), validate, reviewController.byHostel);
router.post(
  '/hostel/:hostelId',
  authenticate,
  param('hostelId').notEmpty(),
  body('rating').isInt({ min: 1, max: 5 }),
  body('comment').optional().trim(),
  validate,
  reviewController.add
);

module.exports = router;
