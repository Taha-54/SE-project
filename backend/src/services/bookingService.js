const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function createBooking(userId, data) {
  const { roomId, startDate, endDate } = data;
  const room = await prisma.room.findUnique({
    where: { id: roomId },
    include: { hostel: true },
  });
  if (!room) throw new Error('Room not found');
  if (!room.isAvailable) throw new Error('Room is not available');
  const start = new Date(startDate);
  const end = new Date(endDate);
  const months = Math.max(1, Math.ceil((end - start) / (30 * 24 * 60 * 60 * 1000)));
  const totalAmount = room.pricePerMonth * months;

  return prisma.booking.create({
    data: {
      userId,
      roomId,
      hostelId: room.hostelId,
      startDate: start,
      endDate: end,
      totalAmount,
      status: 'PENDING',
    },
    include: {
      room: true,
      hostel: { select: { name: true, address: true, contactWhatsApp: true } },
    },
  });
}

async function getBookingsByUser(userId) {
  return prisma.booking.findMany({
    where: { userId },
    include: {
      room: true,
      hostel: { select: { name: true, address: true, city: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
}

async function confirmBooking(bookingId, ownerId) {
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: { hostel: true },
  });
  if (!booking) throw new Error('Booking not found');
  if (booking.hostel.ownerId !== ownerId) throw new Error('Not authorized');
  await prisma.$transaction([
    prisma.booking.update({ where: { id: bookingId }, data: { status: 'CONFIRMED' } }),
    prisma.room.update({ where: { id: booking.roomId }, data: { isAvailable: false } }),
  ]);
  return prisma.booking.findUnique({
    where: { id: bookingId },
    include: { room: true, hostel: true },
  });
}

module.exports = { createBooking, getBookingsByUser, confirmBooking };
