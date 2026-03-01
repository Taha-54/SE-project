const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function addReview(userId, hostelId, rating, comment) {
  if (rating < 1 || rating > 5) throw new Error('Rating must be between 1 and 5');
  return prisma.review.upsert({
    where: {
      userId_hostelId: { userId, hostelId },
    },
    create: { userId, hostelId, rating, comment },
    update: { rating, comment },
    include: { user: { select: { fullName: true } } },
  });
}

async function getReviewsByHostel(hostelId) {
  return prisma.review.findMany({
    where: { hostelId },
    include: { user: { select: { fullName: true } } },
    orderBy: { createdAt: 'desc' },
  });
}

module.exports = { addReview, getReviewsByHostel };
