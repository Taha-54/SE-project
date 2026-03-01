const roomService = require('../services/roomService');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function getByHostel(req, res, next) {
  try {
    const rooms = await prisma.room.findMany({
      where: { hostelId: req.params.hostelId },
      orderBy: { pricePerMonth: 'asc' },
    });
    res.json(rooms);
  } catch (err) {
    next(err);
  }
}

async function add(req, res, next) {
  try {
    const { hostelId } = req.body;
    const room = await roomService.addRoom(req.user.id, hostelId, {
      roomType: req.body.roomType,
      capacity: req.body.capacity || 1,
      pricePerMonth: req.body.pricePerMonth,
    });
    res.status(201).json(room);
  } catch (err) {
    if (err.message === 'Hostel not found') {
      return res.status(404).json({ error: err.message });
    }
    next(err);
  }
}

module.exports = { getByHostel, add };
