const express = require('express');
const complaintController = require('../controllers/complaintController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

router.post('/', authorize('STUDENT', 'ADMIN'), complaintController.create);
router.get('/hostel/:hostelId', authorize('OWNER', 'ADMIN'), complaintController.byHostel);
router.post('/:id/respond', authorize('OWNER', 'ADMIN'), complaintController.respond);

module.exports = router;
