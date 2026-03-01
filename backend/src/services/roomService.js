const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function addRoom(ownerId, hostelId, data) {
  const hostel = await prisma.hostel.findFirst({
    where: { id: hostelId, ownerId },
  });
  if (!hostel) throw new Error('Hostel not found');
  const room = await prisma.room.create({
    data: { hostelId, ...data },
  });
  await prisma.hostel.update({
    where: { id: hostelId },
    data: { totalRooms: { increment: 1 } },
  });
  return room;
}

module.exports = { addRoom };
