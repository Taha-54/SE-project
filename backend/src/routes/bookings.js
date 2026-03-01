const express = require('express');
const bookingController = require('../controllers/bookingController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

router.get('/my', bookingController.myBookings);
router.post('/', authorize('STUDENT', 'ADMIN'), bookingController.create);
router.post('/:id/confirm', authorize('OWNER', 'ADMIN'), bookingController.confirm);

module.exports = router;
