const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function listFoodProviders(filters = {}) {
  const { city, area } = filters;
  const where = {};
  if (city) where.city = { contains: city, mode: 'insensitive' };
  if (area) where.area = { contains: area, mode: 'insensitive' };

  return prisma.foodProvider.findMany({
    where,
    orderBy: [{ rating: 'desc' }, { hygieneScore: 'desc' }],
  });
}

async function createFoodProvider(userId, data) {
  const existing = await prisma.foodProvider.findUnique({ where: { userId } });
  if (existing) throw new Error('User already registered as food provider');
  return prisma.foodProvider.create({
    data: { userId, ...data },
  });
}

async function getFoodProviderById(id) {
  return prisma.foodProvider.findUnique({
    where: { id },
  });
}

module.exports = { listFoodProviders, createFoodProvider, getFoodProviderById };
