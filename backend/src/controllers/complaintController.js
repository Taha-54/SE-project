const complaintService = require('../services/complaintService');

async function create(req, res, next) {
  try {
    const { hostelId, title, description } = req.body;
    const complaint = await complaintService.createComplaint(
      req.user.id,
      hostelId,
      title,
      description
    );
    res.status(201).json(complaint);
  } catch (err) {
    next(err);
  }
}

async function byHostel(req, res, next) {
  try {
    const complaints = await complaintService.getComplaintsByHostel(
      req.params.hostelId,
      req.user.id
    );
    res.json(complaints);
  } catch (err) {
    if (err.message === 'Hostel not found') {
      return res.status(404).json({ error: err.message });
    }
    next(err);
  }
}

async function respond(req, res, next) {
  try {
    const { ownerResponse } = req.body;
    const complaint = await complaintService.respondToComplaint(
      req.params.id,
      req.user.id,
      ownerResponse
    );
    res.json(complaint);
  } catch (err) {
    if (err.message === 'Complaint not found' || err.message === 'Not authorized') {
      return res.status(400).json({ error: err.message });
    }
    next(err);
  }
}

module.exports = { create, byHostel, respond };
