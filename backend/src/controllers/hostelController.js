const hostelService = require('../services/hostelService');

async function list(req, res, next) {
  try {
    const hostels = await hostelService.listHostels(req.query);
    res.json(hostels);
  } catch (err) {
    next(err);
  }
}

async function getById(req, res, next) {
  try {
    const hostel = await hostelService.getHostelById(req.params.id);
    if (!hostel) return res.status(404).json({ error: 'Hostel not found' });
    res.json(hostel);
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const hostel = await hostelService.createHostel(req.user.id, req.body);
    res.status(201).json(hostel);
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const hostel = await hostelService.updateHostel(
      req.params.id,
      req.user.id,
      req.body
    );
    if (!hostel) return res.status(404).json({ error: 'Hostel not found' });
    res.json(hostel);
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    const result = await hostelService.deleteHostel(req.params.id, req.user.id);
    if (!result) return res.status(404).json({ error: 'Hostel not found' });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

module.exports = { list, getById, create, update, remove };
