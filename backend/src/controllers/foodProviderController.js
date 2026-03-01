const foodProviderService = require('../services/foodProviderService');

async function list(req, res, next) {
  try {
    const providers = await foodProviderService.listFoodProviders(req.query);
    res.json(providers);
  } catch (err) {
    next(err);
  }
}

async function getById(req, res, next) {
  try {
    const provider = await foodProviderService.getFoodProviderById(req.params.id);
    if (!provider) return res.status(404).json({ error: 'Food provider not found' });
    res.json(provider);
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const provider = await foodProviderService.createFoodProvider(
      req.user.id,
      req.body
    );
    res.status(201).json(provider);
  } catch (err) {
    if (err.message === 'User already registered as food provider') {
      return res.status(400).json({ error: err.message });
    }
    next(err);
  }
}

module.exports = { list, getById, create };
