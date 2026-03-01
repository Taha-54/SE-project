const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const RESPONSE_DEADLINE_HOURS = 24;

async function createComplaint(userId, hostelId, title, description) {
  return prisma.complaint.create({
    data: {
      userId,
      hostelId,
      title,
      description,
      status: 'OPEN',
      responseTimerStartedAt: new Date(),
    },
    include: { hostel: { select: { name: true } } },
  });
}

async function getComplaintsByHostel(hostelId, ownerId) {
  const hostel = await prisma.hostel.findFirst({ where: { id: hostelId, ownerId } });
  if (!hostel) throw new Error('Hostel not found');
  return prisma.complaint.findMany({
    where: { hostelId },
    include: { user: { select: { fullName: true } } },
    orderBy: { createdAt: 'desc' },
  });
}

async function respondToComplaint(complaintId, ownerId, ownerResponse) {
  const complaint = await prisma.complaint.findUnique({
    where: { id: complaintId },
    include: { hostel: true },
  });
  if (!complaint) throw new Error('Complaint not found');
  if (complaint.hostel.ownerId !== ownerId) throw new Error('Not authorized');
  return prisma.complaint.update({
    where: { id: complaintId },
    data: {
      ownerResponse,
      respondedAt: new Date(),
      status: 'RESOLVED',
    },
  });
}

function getResponseDeadlineHours() {
  return RESPONSE_DEADLINE_HOURS;
}

module.exports = {
  createComplaint,
  getComplaintsByHostel,
  respondToComplaint,
  getResponseDeadlineHours,
};
