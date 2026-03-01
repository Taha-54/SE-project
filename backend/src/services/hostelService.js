const { PrismaClient } = require('@prisma/client');
const { calculateRawScore, getSafetyLevel } = require('../utils/safetyScore');

const prisma = new PrismaClient();

async function listHostels(filters = {}) {
  const { city, area, minPrice, maxPrice, roomType, isVerified, safetyScore } = filters;
  const where = {};

  if (city) where.city = { contains: city, mode: 'insensitive' };
  if (area) where.area = { contains: area, mode: 'insensitive' };
  if (isVerified !== undefined) where.isVerified = isVerified;
  if (safetyScore) where.safetyScore = safetyScore;

  if (minPrice !== undefined || maxPrice !== undefined || roomType) {
    where.rooms = {
      some: {
        isAvailable: true,
        ...(minPrice !== undefined && { pricePerMonth: { gte: minPrice } }),
        ...(maxPrice !== undefined && { pricePerMonth: { lte: maxPrice } }),
        ...(roomType && { roomType }),
      },
    };
  }

  const hostels = await prisma.hostel.findMany({
    where,
    include: {
      owner: { select: { fullName: true, phone: true } },
      rooms: { where: { isAvailable: true } },
      safety: true,
      _count: { select: { reviews: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  return hostels.map((h) => ({
    ...h,
    averageRating: h.reviews?.length ? null : null,
  }));
}

async function getHostelById(id) {
  const hostel = await prisma.hostel.findUnique({
    where: { id },
    include: {
      owner: { select: { fullName: true, phone: true } },
      rooms: true,
      safety: true,
      reviews: {
        include: { user: { select: { fullName: true } } },
        orderBy: { createdAt: 'desc' },
      },
    },
  });
  if (!hostel) return null;
  const avgRating = hostel.reviews.length
    ? hostel.reviews.reduce((s, r) => s + r.rating, 0) / hostel.reviews.length
    : null;
  return { ...hostel, averageRating: avgRating ? Math.round(avgRating * 10) / 10 : null };
}

async function createHostel(ownerId, data) {
  const { name, address, city, area, latitude, longitude, description, contactWhatsApp, safety } = data;
  const hostel = await prisma.hostel.create({
    data: {
      ownerId,
      name,
      address,
      city,
      area,
      latitude,
      longitude,
      description,
      contactWhatsApp,
      safety: safety
        ? {
            create: {
              cctv: safety.cctv ?? false,
              biometric: safety.biometric ?? false,
              femaleOnlyFloors: safety.femaleOnlyFloors ?? false,
              securityGuard: safety.securityGuard ?? false,
              emergencyContact: safety.emergencyContact ?? false,
            },
          }
        : undefined,
    },
    include: { safety: true },
  });
  return updateHostelSafetyScore(hostel.id);
}

async function updateHostelSafetyScore(hostelId) {
  const hostel = await prisma.hostel.findUnique({
    where: { id: hostelId },
    include: { safety: true },
  });
  if (!hostel) return null;
  const rawScore = calculateRawScore(hostel.safety);
  const level = getSafetyLevel(rawScore);
  return prisma.hostel.update({
    where: { id: hostelId },
    data: { safetyScore: level },
    include: { safety: true, rooms: true },
  });
}

async function updateHostel(id, ownerId, data) {
  const existing = await prisma.hostel.findFirst({ where: { id, ownerId } });
  if (!existing) return null;
  const { safety, ...rest } = data;
  const updateData = { ...rest };
  if (safety) {
    updateData.safety = {
      upsert: {
        create: safety,
        update: safety,
      },
    };
  }
  await prisma.hostel.update({ where: { id }, data: updateData });
  return updateHostelSafetyScore(id);
}

async function deleteHostel(id, ownerId) {
  const existing = await prisma.hostel.findFirst({ where: { id, ownerId } });
  if (!existing) return null;
  await prisma.hostel.delete({ where: { id } });
  return { deleted: true };
}

module.exports = {
  listHostels,
  getHostelById,
  createHostel,
  updateHostel,
  deleteHostel,
  updateHostelSafetyScore,
};
