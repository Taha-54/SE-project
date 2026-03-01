const express = require('express');
const foodProviderController = require('../controllers/foodProviderController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', foodProviderController.list);
router.get('/:id', foodProviderController.getById);
router.post('/', authenticate, authorize('COOK', 'ADMIN'), foodProviderController.create);

module.exports = router;
