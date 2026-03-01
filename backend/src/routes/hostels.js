const express = require('express');
const hostelController = require('../controllers/hostelController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', hostelController.list);
router.get('/:id', hostelController.getById);
router.post('/', authenticate, authorize('OWNER', 'ADMIN'), hostelController.create);
router.put('/:id', authenticate, authorize('OWNER', 'ADMIN'), hostelController.update);
router.delete('/:id', authenticate, authorize('OWNER', 'ADMIN'), hostelController.remove);

module.exports = router;
