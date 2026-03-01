const express = require('express');
const roomController = require('../controllers/roomController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/hostel/:hostelId', roomController.getByHostel);
router.post('/', authenticate, authorize('OWNER', 'ADMIN'), roomController.add);

module.exports = router;
